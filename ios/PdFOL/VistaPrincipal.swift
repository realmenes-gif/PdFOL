// PdFOL para iPhone: la vista web y el puente con la app (imita a PdfolAndroid de la app de Android).
import UIKit
import WebKit
import UniformTypeIdentifiers
import PDFKit

/// Un PDF abierto: su archivo (con permiso de acceso si vino de Archivos) y si se puede guardar encima.
final class DocAbierto {
    let id: String
    let url: URL
    let nombre: String
    let escribible: Bool
    let conPermiso: Bool
    // v1.9.2: el permiso de iOS para un archivo de afuera se abre al elegirlo y queda abierto mientras el
    // documento este abierto; los bytes se leen una sola vez (ahi mismo) y quedan en memoria
    private(set) var accediendo = false
    private var datos: Data?
    private let candado = NSLock()
    var motivo = ""  // por que no se pudo leer (para «Diagnóstico»)

    init(id: String, url: URL, nombre: String, escribible: Bool, conPermiso: Bool) {
        self.id = id
        self.url = url
        self.nombre = nombre
        self.escribible = escribible
        self.conPermiso = conPermiso
        if conPermiso { accediendo = url.startAccessingSecurityScopedResource() }
    }

    deinit { if accediendo { url.stopAccessingSecurityScopedResource() } }

    /// Los bytes del PDF (de memoria; la primera vez los lee del archivo). Desde cualquier hilo.
    func bytes() -> Data? {
        candado.lock(); defer { candado.unlock() }
        if let d = datos { return d }
        if conPermiso && !accediendo { accediendo = url.startAccessingSecurityScopedResource() }
        var leido: Data?
        var fallos: [String] = []
        // 1) directa (v1.9.6: primero; la coordinada se podia quedar esperando)
        do { leido = try Data(contentsOf: url) } catch { fallos.append("1: \(error.localizedDescription)") }
        // 2) lectura coordinada (archivos de iCloud u otra app)
        if leido == nil {
            var err: NSError?
            NSFileCoordinator().coordinate(readingItemAt: url, options: [.withoutChanges], error: &err) { u in
                do { leido = try Data(contentsOf: u) } catch { fallos.append("2: \(error.localizedDescription)") }
            }
            if let e = err { fallos.append("2c: \(e.localizedDescription)") }
        }
        // 3) una copia propia (como cuando llega por «Compartir»)
        if leido == nil {
            let tmp = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString + ".pdf")
            var err2: NSError?
            NSFileCoordinator().coordinate(readingItemAt: url, options: [.forUploading], error: &err2) { u in
                do { try FileManager.default.copyItem(at: u, to: tmp); leido = try Data(contentsOf: tmp) }
                catch { fallos.append("3: \(error.localizedDescription)") }
            }
            if let e = err2 { fallos.append("3c: \(e.localizedDescription)") }
            try? FileManager.default.removeItem(at: tmp)
        }
        if leido == nil {
            motivo = "No se pudo leer «\(nombre)» (permiso \(accediendo ? "sí" : "no")): " + fallos.joined(separator: " · ")
            NSLog("PdFOL abrir: %@", motivo)
        } else {
            NSLog("PdFOL abrir: «%@» leído (%d bytes, permiso %@)", nombre, leido!.count, accediendo ? "sí" : "no")
        }
        datos = leido
        return leido
    }

    /// Despues de guardar encima: los bytes nuevos.
    func reemplazar(_ d: Data) {
        candado.lock(); datos = d; candado.unlock()
    }
}

final class VistaPrincipal: UIViewController, WKUIDelegate, WKNavigationDelegate, UIDocumentPickerDelegate {
    private var web: WKWebView!
    private let esquema = Esquema()
    private var docs: [String: DocAbierto] = [:]
    private var pendientes: [[String: Any]] = []
    private var listo = false
    private var escrituras: [Int: Data] = [:]
    private var proximoToken = 1
    private var ultimoError = ""
    private var colorArriba = UIColor(red: 0.93, green: 0.95, blue: 0.97, alpha: 1)
    private var barraOscura = false
    private let relleno = UIView()  // debajo de la web (zona de la barra de inicio)
    // lo que espera el selector de archivos abierto
    private var selector: (modo: String, token: Int)?
    var jsDePrueba: String?  // solo para la prueba automatica en el simulador

    override var preferredStatusBarStyle: UIStatusBarStyle { barraOscura ? .lightContent : .darkContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = colorArriba
        let conf = WKWebViewConfiguration()
        esquema.vista = self
        conf.setURLSchemeHandler(esquema, forURLScheme: "pdfol")
        conf.preferences.javaScriptCanOpenWindowsAutomatically = false
        conf.defaultWebpagePreferences.allowsContentJavaScript = true
        conf.allowsInlineMediaPlayback = true
        let puente = """
        window.PDFOL_IOS = true;
        (function () {
          const llamar = (m, a) => {
            const r = prompt("pdfol-puente", JSON.stringify({ m: m, a: a }));
            if (r === null || r === undefined) return null;
            try { return JSON.parse(r); } catch (e) { return null; }
          };
          const o = {};
          ["modoOscuro", "colorBarras", "listo", "pendientes", "elegirArchivo", "nuevaEscritura", "escribirParte",
           "terminarEscritura", "reabrir", "copiar", "abrirUrl", "telefono", "ultimoError", "renderNativo"].forEach(function (m) {
            o[m] = function () { return llamar(m, Array.prototype.slice.call(arguments)); };
          });
          window.PdfolAndroid = o;
        })();
        """
        conf.userContentController.addUserScript(WKUserScript(source: puente, injectionTime: .atDocumentStart,
                                                              forMainFrameOnly: true))
        web = WKWebView(frame: .zero, configuration: conf)
        web.uiDelegate = self
        web.navigationDelegate = self
        web.isOpaque = false
        web.backgroundColor = .clear
        web.scrollView.bounces = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.allowsLinkPreview = false
        web.isInspectable = true
        web.translatesAutoresizingMaskIntoConstraints = false
        relleno.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(relleno)
        view.addSubview(web)
        let g = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            web.topAnchor.constraint(equalTo: g.topAnchor),
            web.bottomAnchor.constraint(equalTo: g.bottomAnchor),
            web.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            relleno.topAnchor.constraint(equalTo: g.bottomAnchor),
            relleno.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            relleno.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            relleno.trailingAnchor.constraint(equalTo: view.trailingAnchor),
        ])
        registerForTraitChanges([UITraitUserInterfaceStyle.self]) { (vc: VistaPrincipal, _) in
            vc.web.evaluateJavaScript("window.pdfolTemaSistema && window.pdfolTemaSistema()")
        }
        web.load(URLRequest(url: URL(string: "pdfol://localhost/index.html")!))
    }

    // MARK: - documentos

    func docDe(_ id: String) -> DocAbierto? { docs[id] }  // (hilo principal)

    func datosDoc(_ id: String) -> Data? {
        guard let d = docs[id] else { return nil }
        return VistaPrincipal.leer(d)
    }

    /// Lee el PDF (se puede llamar desde cualquier hilo).
    static func leer(_ d: DocAbierto) -> Data? { d.bytes() }

    @discardableResult
    private func registrar(_ url: URL, escribible: Bool, conPermiso: Bool) -> DocAbierto {
        let id = UUID().uuidString
        let d = DocAbierto(id: id, url: url, nombre: url.lastPathComponent, escribible: escribible, conPermiso: conPermiso)
        docs[id] = d
        return d
    }

    private func marcador(_ url: URL, conPermiso: Bool) -> String {
        if let b = try? url.bookmarkData(options: [], includingResourceValuesForKeys: nil, relativeTo: nil) {
            return "ios-marcador:" + b.base64EncodedString()
        }
        return url.absoluteString
    }

    private func encolar(_ d: DocAbierto) {
        pendientes.append(["nombre": d.nombre, "id": d.id, "uri": marcador(d.url, conPermiso: d.conPermiso),
                           "persistente": true, "escribible": d.escribible])
        if listo {
            web.evaluateJavaScript("window.pdfolNativo && window.pdfolNativo.nuevos()")
        }
    }

    /// Un PDF que llega de otra app: si se abre «en su sitio» se puede guardar encima; si es una copia (bandeja
    /// de entrada), al guardar se ofrece guardar una copia.
    func recibirArchivo(_ url: URL, enSitio: Bool) {
        guard enSitio else {  // llego como copia (Compartir): se abre directo
            abrirLeyendo(registrar(url, escribible: false, conPermiso: false))
            return
        }
        // v1.9.6: «Abrir con» desde Archivos: iOS presta el original con un permiso. PdFOL hace su propia copia
        // EN SEGUNDO PLANO y en forma directa (la lectura «coordinada» con Archivos se podia quedar esperando para
        // siempre: la app abria y no pasaba nada) y abre la copia, como con Compartir.
        let ok = url.startAccessingSecurityScopedResource()  // ya, mientras el permiso esta recien dado
        let nombre = url.lastPathComponent
        var termino = false
        DispatchQueue.main.asyncAfter(deadline: .now() + 10) {
            if !termino { self.avisar("iOS todavía no entrega «\(nombre)». Si está en iCloud, esperá a que se descargue en Archivos y probá de nuevo.") }
        }
        DispatchQueue.global(qos: .userInitiated).async {
            defer { if ok { url.stopAccessingSecurityScopedResource() } }
            let carpeta = FileManager.default.temporaryDirectory.appendingPathComponent("Recibidos-" + UUID().uuidString,
                                                                                     isDirectory: true)
            try? FileManager.default.createDirectory(at: carpeta, withIntermediateDirectories: true)
            let copia = carpeta.appendingPathComponent(nombre)
            var fallos: [String] = []
            let hay = { FileManager.default.fileExists(atPath: copia.path) }
            do { try FileManager.default.copyItem(at: url, to: copia) } catch { fallos.append("copia: \(error.localizedDescription)") }
            if !hay() {
                do { try Data(contentsOf: url).write(to: copia) } catch { fallos.append("lectura: \(error.localizedDescription)") }
            }
            if !hay() {  // ultimo intento: coordinada (puede tardar si Archivos tiene el archivo tomado)
                var err: NSError?
                NSFileCoordinator().coordinate(readingItemAt: url, options: [.withoutChanges], error: &err) { u in
                    do { try FileManager.default.copyItem(at: u, to: copia) } catch { fallos.append("coordinada: \(error.localizedDescription)") }
                }
                if let e = err { fallos.append(e.localizedDescription) }
            }
            DispatchQueue.main.async {
                termino = true
                if hay() {
                    NSLog("PdFOL abrir con: copia de «%@» lista", nombre)
                    self.abrirLeyendo(self.registrar(copia, escribible: false, conPermiso: false))
                } else {
                    let m = "No se pudo abrir «\(nombre)» (permiso \(ok ? "sí" : "no")): " + fallos.joined(separator: " · ")
                    self.ultimoError = m
                    NSLog("PdFOL abrir con: %@", m)
                    self.avisar(m)
                }
            }
        }
    }

    /// v1.9.3: el PDF se lee en segundo plano (no en medio del selector de archivos que se cierra, ni en el hilo
    /// principal) y, ya leido, se manda a la app. Si no se pudo, la app muestra el motivo.
    private func abrirLeyendo(_ d: DocAbierto) {
        var listoLeer = false
        DispatchQueue.main.asyncAfter(deadline: .now() + 12) {  // si iOS no entrega el archivo, se avisa
            if !listoLeer { self.avisar("iOS todavía no entrega «\(d.nombre)». Si está en iCloud, esperá a que se descargue en Archivos y probá de nuevo.") }
        }
        DispatchQueue.global(qos: .userInitiated).async {
            let ok = d.bytes() != nil
            DispatchQueue.main.async {
                listoLeer = true
                if ok {
                    self.encolar(d)
                } else {
                    self.ultimoError = d.motivo
                    self.docs.removeValue(forKey: d.id)
                    self.avisar(d.motivo)
                }
            }
        }
    }

    private func avisar(_ texto: String) {
        let js = "window._pdfol && window._pdfol.ev(\"aviso(\" + JSON.stringify(\(json(texto))) + \", 12000)\")"
        if listo { web.evaluateJavaScript(js) } else { DispatchQueue.main.asyncAfter(deadline: .now() + 3) { self.web.evaluateJavaScript(js) } }
    }

    // MARK: - puente (prompt sincronico)

    func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String, defaultText: String?,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
        guard prompt == "pdfol-puente", let t = defaultText, let dat = t.data(using: .utf8),
              let o = try? JSONSerialization.jsonObject(with: dat) as? [String: Any], let m = o["m"] as? String else {
            pedirTexto(prompt, defaultText, completionHandler)
            return
        }
        let a = o["a"] as? [Any] ?? []
        completionHandler(json(llamar(m, a)))
    }

    private func json(_ v: Any?) -> String {
        guard let v = v else { return "null" }
        if let d = try? JSONSerialization.data(withJSONObject: v, options: [.fragmentsAllowed]),
           let s = String(data: d, encoding: .utf8) { return s }
        return "null"
    }

    private func str(_ a: [Any], _ i: Int) -> String { i < a.count ? (a[i] as? String ?? "\(a[i])") : "" }

    private func llamar(_ m: String, _ a: [Any]) -> Any? {
        switch m {
        case "modoOscuro":
            return traitCollection.userInterfaceStyle == .dark
        case "colorBarras":
            let arriba = color(str(a, 0)) ?? colorArriba, abajo = color(str(a, 1)) ?? arriba
            DispatchQueue.main.async {
                self.colorArriba = arriba
                self.view.backgroundColor = arriba
                self.relleno.backgroundColor = abajo
                self.barraOscura = self.luminancia(arriba) < 0.5
                self.setNeedsStatusBarAppearanceUpdate()
            }
            return true
        case "listo":
            listo = true
            if let js = jsDePrueba {
                DispatchQueue.main.asyncAfter(deadline: .now() + 6) { self.web.evaluateJavaScript(js) }
            }
            return true
        case "pendientes":
            let s = json(pendientes)
            pendientes.removeAll()
            return s  // la app espera un texto JSON
        case "elegirArchivo":
            DispatchQueue.main.async { self.abrirSelector() }
            return true
        case "nuevaEscritura":
            let t = proximoToken
            proximoToken += 1
            escrituras[t] = Data()
            return t
        case "escribirParte":
            let t = Int(str(a, 0)) ?? -1
            guard escrituras[t] != nil, let d = Data(base64Encoded: str(a, 1)) else { return false }
            escrituras[t]!.append(d)
            return true
        case "terminarEscritura":
            let t = Int(str(a, 0)) ?? -1, modo = str(a, 1), id = str(a, 2), nombre = str(a, 3)
            let datos = escrituras.removeValue(forKey: t) ?? Data()
            DispatchQueue.main.async { self.terminarEscritura(t, modo, id, nombre, datos) }
            return true
        case "reabrir":
            return reabrir(str(a, 0))
        case "copiar":
            UIPasteboard.general.string = str(a, 0)
            return true
        case "abrirUrl":
            if let u = URL(string: str(a, 0)) { DispatchQueue.main.async { UIApplication.shared.open(u) } }
            return true
        case "telefono":
            return "\(UIDevice.current.model) · iOS \(UIDevice.current.systemVersion)"
        case "ultimoError":
            return ultimoError
        case "renderNativo":  // v1.9.1: las hojas las dibuja iOS (PDFKit), no pdf.js
            return true
        default:
            return nil
        }
    }

    private func reabrir(_ uri: String) -> String? {
        guard uri.hasPrefix("ios-marcador:"), let b = Data(base64Encoded: String(uri.dropFirst(13))) else { return nil }
        var viejo = false
        guard let url = try? URL(resolvingBookmarkData: b, options: [], relativeTo: nil, bookmarkDataIsStale: &viejo) else {
            return nil
        }
        let d = registrar(url, escribible: true, conPermiso: true)
        if d.bytes() == nil {  // ya no existe o no se puede leer
            docs.removeValue(forKey: d.id)
            return nil
        }
        return json(["nombre": d.nombre, "id": d.id, "escribible": true])
    }

    // MARK: - abrir

    private func abrirSelector() {
        // v1.9.4: iOS entrega una copia propia (como «Compartir», el camino que siempre funciona)
        let p = UIDocumentPickerViewController(forOpeningContentTypes: [UTType.pdf], asCopy: true)
        p.allowsMultipleSelection = true
        p.delegate = self
        selector = ("abrir", 0)
        present(p, animated: true)
    }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        guard let s = selector else { return }
        selector = nil
        if s.modo == "abrir" {
            for u in urls { abrirLeyendo(registrar(u, escribible: false, conPermiso: false)) }
        } else if let u = urls.first {  // guardar copia: el archivo nuevo queda abierto
            let d = registrar(u, escribible: true, conPermiso: true)
            escrito(s.token, true, "", ["id": d.id, "nombre": d.nombre, "uri": marcador(u, conPermiso: true),
                                         "persistente": true])
        }
    }

    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
        if let s = selector, s.modo == "copia" { escrito(s.token, false, "cancelado", nil) }
        selector = nil
    }

    // MARK: - guardar y compartir

    private func archivoTemporal(_ nombre: String, _ datos: Data) -> URL? {
        let carpeta = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try? FileManager.default.createDirectory(at: carpeta, withIntermediateDirectories: true)
        var n = nombre.replacingOccurrences(of: "/", with: "-")
        if n.isEmpty { n = "documento.pdf" }
        if !n.lowercased().hasSuffix(".pdf") { n += ".pdf" }
        let u = carpeta.appendingPathComponent(n)
        do { try datos.write(to: u); return u } catch { ultimoError = "\(error)"; return nil }
    }

    private func terminarEscritura(_ t: Int, _ modo: String, _ id: String, _ nombre: String, _ datos: Data) {
        switch modo {
        case "original":
            guard let d = docs[id], d.escribible else { escrito(t, false, "sinpermiso", nil); return }
            let ok = d.conPermiso ? d.url.startAccessingSecurityScopedResource() : false
            defer { if ok { d.url.stopAccessingSecurityScopedResource() } }
            var err: NSError?
            var fallo: Error?
            NSFileCoordinator().coordinate(writingItemAt: d.url, options: .forReplacing, error: &err) { u in
                do { try datos.write(to: u) } catch { fallo = error }
            }
            if err != nil || fallo != nil {
                ultimoError = "\(err ?? fallo! as NSError)"
                escrito(t, false, "sinpermiso", nil)
                return
            }
            d.reemplazar(datos)
            esquema.olvidar(d.id)
            escrito(t, true, "", ["id": d.id, "nombre": d.nombre])
        case "copia":
            guard let u = archivoTemporal(nombre, datos) else { escrito(t, false, "No se pudo guardar.", nil); return }
            let p = UIDocumentPickerViewController(forExporting: [u], asCopy: true)
            p.delegate = self
            selector = ("copia", t)
            present(p, animated: true)
        case "compartir":
            guard let u = archivoTemporal(nombre, datos) else { escrito(t, false, "No se pudo compartir.", nil); return }
            let av = UIActivityViewController(activityItems: [u], applicationActivities: nil)
            if let pop = av.popoverPresentationController {  // iPad
                pop.sourceView = view
                pop.sourceRect = CGRect(x: view.bounds.maxX - 60, y: view.safeAreaInsets.top + 10, width: 1, height: 1)
            }
            present(av, animated: true)
            escrito(t, true, "", nil)
        default:
            escrito(t, false, "No se pudo guardar.", nil)
        }
    }

    private func escrito(_ t: Int, _ ok: Bool, _ msg: String, _ extra: [String: Any]?) {
        let ex = extra.map { json(json($0)) } ?? "null"
        web.evaluateJavaScript("window.pdfolNativo && window.pdfolNativo.escrito(\(t), \(ok), \(json(msg)), \(ex))")
    }

    // MARK: - otros

    private func pedirTexto(_ p: String, _ def: String?, _ fin: @escaping (String?) -> Void) {
        let a = UIAlertController(title: nil, message: p, preferredStyle: .alert)
        a.addTextField { $0.text = def }
        a.addAction(UIAlertAction(title: "Cancelar", style: .cancel) { _ in fin(nil) })
        a.addAction(UIAlertAction(title: "Aceptar", style: .default) { _ in fin(a.textFields?.first?.text) })
        present(a, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "Aceptar", style: .default) { _ in completionHandler() })
        present(a, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "Cancelar", style: .cancel) { _ in completionHandler(false) })
        a.addAction(UIAlertAction(title: "Aceptar", style: .default) { _ in completionHandler(true) })
        present(a, animated: true)
    }

    // enlaces de afuera (GitHub, etc.): en Safari
    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if let u = navigationAction.request.url, let s = u.scheme, s == "http" || s == "https",
           navigationAction.targetFrame?.isMainFrame ?? true {
            UIApplication.shared.open(u)
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        listo = false
        webView.reload()
    }

    private func color(_ h: String) -> UIColor? {
        var s = h.trimmingCharacters(in: .whitespaces)
        if s.hasPrefix("#") { s.removeFirst() }
        guard s.count == 6, let v = UInt32(s, radix: 16) else { return nil }
        return UIColor(red: CGFloat((v >> 16) & 255) / 255, green: CGFloat((v >> 8) & 255) / 255,
                       blue: CGFloat(v & 255) / 255, alpha: 1)
    }

    private func luminancia(_ c: UIColor) -> CGFloat {
        var r: CGFloat = 0, g: CGFloat = 0, b: CGFloat = 0, a: CGFloat = 0
        c.getRed(&r, green: &g, blue: &b, alpha: &a)
        return 0.299 * r + 0.587 * g + 0.114 * b
    }
}

/// Sirve la app (carpeta www), los PDFs abiertos (/doc/<id>) y las hojas dibujadas por iOS
/// (/render/<id>/<pagina>?w=<ancho>[&x=&y=&cw=&ch=], lo mismo que el motor nativo de Android) en pdfol://localhost/...
final class Esquema: NSObject, WKURLSchemeHandler {
    weak var vista: VistaPrincipal?
    private var activas = Set<ObjectIdentifier>()  // tareas que la web todavia espera (solo en el hilo principal)
    private let archivos = DispatchQueue(label: "pdfol.archivos", qos: .userInitiated, attributes: .concurrent)
    private var motores: [String: Motor] = [:]

    /// Un documento abierto en PDFKit, con su propia cola (PDFKit no se usa desde dos hilos a la vez).
    final class Motor {
        var doc: PDFDocument?
        var fallo = false
        let cola: DispatchQueue
        init(_ id: String) { cola = DispatchQueue(label: "pdfol.motor.\(id)", qos: .userInitiated) }
    }
    private let candado = NSLock()

    static let tipos: [String: String] = [
        "html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "mjs": "text/javascript; charset=utf-8",
        "css": "text/css; charset=utf-8", "json": "application/json", "png": "image/png", "jpg": "image/jpeg",
        "svg": "image/svg+xml", "wasm": "application/wasm", "pdf": "application/pdf", "bcmap": "application/octet-stream",
        "pfb": "application/octet-stream", "ttf": "font/ttf", "otf": "font/otf", "icc": "application/octet-stream",
        "txt": "text/plain; charset=utf-8",
    ]

    func olvidar(_ id: String) {  // el archivo cambio (se guardo): el motor lo vuelve a abrir
        candado.lock(); motores.removeValue(forKey: id); candado.unlock()
    }

    private func motor(_ id: String) -> Motor {
        candado.lock(); defer { candado.unlock() }
        if let m = motores[id] { return m }
        let m = Motor(id)
        motores[id] = m
        return m
    }

    func webView(_ webView: WKWebView, start tarea: WKURLSchemeTask) {
        guard let url = tarea.request.url else { return }
        activas.insert(ObjectIdentifier(tarea))
        var ruta = url.path
        if ruta.isEmpty || ruta == "/" { ruta = "/index.html" }
        if ruta.hasPrefix("/render/") {
            dibujar(url, ruta, tarea)
            return
        }
        let doc = ruta.hasPrefix("/doc/") ? vista?.docDe(String(ruta.dropFirst(5)).removingPercentEncoding ?? "") : nil
        archivos.async {
            var datos: Data?
            var tipo = "application/octet-stream"
            if ruta.hasPrefix("/doc/") {
                datos = doc.flatMap { VistaPrincipal.leer($0) }
                tipo = "application/pdf"
            } else if !ruta.contains("..") {
                let base = Bundle.main.resourceURL!.appendingPathComponent("www", isDirectory: true)
                let f = base.appendingPathComponent(String(ruta.dropFirst()))
                datos = try? Data(contentsOf: f, options: .mappedIfSafe)
                tipo = Esquema.tipos[f.pathExtension.lowercased()] ?? tipo
            }
            self.responder(tarea, url, datos, tipo, cache: false)
        }
    }

    func webView(_ webView: WKWebView, stop tarea: WKURLSchemeTask) {
        activas.remove(ObjectIdentifier(tarea))
    }

    private func responder(_ tarea: WKURLSchemeTask, _ url: URL, _ datos: Data?, _ tipo: String, cache: Bool) {
        DispatchQueue.main.async {
            guard self.activas.remove(ObjectIdentifier(tarea)) != nil else { return }  // la web ya no la quiere
            var cab = ["Content-Type": tipo, "Content-Length": "\(datos?.count ?? 0)",
                       "Access-Control-Allow-Origin": "*"]
            cab["Cache-Control"] = cache ? "max-age=600" : "no-cache"
            let resp = HTTPURLResponse(url: url, statusCode: datos == nil ? 404 : 200, httpVersion: "HTTP/1.1",
                                       headerFields: cab)!
            tarea.didReceive(resp)
            tarea.didReceive(datos ?? Data())
            tarea.didFinish()
        }
    }

    private func dibujar(_ url: URL, _ ruta: String, _ tarea: WKURLSchemeTask) {
        let seg = ruta.split(separator: "/").map(String.init)  // ["render", id, pagina]
        guard seg.count >= 3, let pag = Int(seg[2]) else { responder(tarea, url, nil, "text/plain", cache: false); return }
        let id = seg[1].removingPercentEncoding ?? seg[1]
        var q: [String: Int] = [:]
        for it in URLComponents(url: url, resolvingAgainstBaseURL: false)?.queryItems ?? [] {
            if let v = it.value, let n = Int(v) { q[it.name] = n }
        }
        let m = motor(id)
        let d = vista?.docDe(id)
        m.cola.async {
            // si la web ya no la espera (la hoja se fue de la pantalla), no se dibuja
            let sigue = DispatchQueue.main.sync { self.activas.contains(ObjectIdentifier(tarea)) }
            if sigue && m.doc == nil && !m.fallo {
                if let d = d, let datos = VistaPrincipal.leer(d), let doc = PDFDocument(data: datos), !doc.isLocked {
                    m.doc = doc
                } else {
                    m.fallo = true  // con contraseña o roto: la web vuelve a pdf.js para este documento
                }
            }
            guard sigue, let pg = m.doc?.page(at: pag) else { self.responder(tarea, url, nil, "text/plain", cache: false); return }
            let t0 = Date()
            let jpg = autoreleasepool { Esquema.dibujarHoja(pg, w: q["w"] ?? 1000, x: q["x"] ?? 0, y: q["y"] ?? 0,
                                                            cw: q["cw"] ?? 0, ch: q["ch"] ?? 0) }
            NSLog("PdFOL motor: pag %d w=%d %@ en %.0f ms", pag + 1, q["w"] ?? 0, (q["cw"] ?? 0) > 0 ? "recorte" : "hoja",
                  Date().timeIntervalSince(t0) * 1000)
            self.responder(tarea, url, jpg, "image/jpeg", cache: true)
        }
    }

    /// La hoja (o un recorte de ella, para el zoom alto) a w pixeles de ancho, en JPEG.
    static func dibujarHoja(_ pg: PDFPage, w: Int, x: Int, y: Int, cw: Int, ch: Int) -> Data? {
        let caja = pg.bounds(for: .cropBox)
        let girada = (pg.rotation % 180) != 0
        let pw = girada ? caja.height : caja.width, ph = girada ? caja.width : caja.height
        guard pw > 0, ph > 0 else { return nil }
        // el recorte del zoom alto va a la escala que pide la app; la hoja entera se limita a 8192
        let ancho = CGFloat(max(1, min(cw > 0 && ch > 0 ? 200000 : 8192, w)))
        let k = ancho / pw
        let alto = max(1, (ph * k).rounded())
        let tam = cw > 0 && ch > 0 ? CGSize(width: min(cw, 4096), height: min(ch, 4096)) : CGSize(width: ancho, height: alto)
        let fmt = UIGraphicsImageRendererFormat()
        fmt.scale = 1
        fmt.opaque = true
        let img = UIGraphicsImageRenderer(size: tam, format: fmt).image { c in
            let cg = c.cgContext
            UIColor.white.setFill()
            cg.fill(CGRect(origin: .zero, size: tam))
            cg.interpolationQuality = .high
            cg.setShouldAntialias(true)
            // del recorte a la hoja, de puntos a pixeles y del PDF (origen abajo) a la pantalla (origen arriba)
            cg.translateBy(x: -CGFloat(x), y: -CGFloat(y))
            cg.scaleBy(x: k, y: k)
            cg.translateBy(x: 0, y: ph)
            cg.scaleBy(x: 1, y: -1)
            pg.draw(with: .cropBox, to: cg)
        }
        return img.jpegData(compressionQuality: 0.9)
    }
}
