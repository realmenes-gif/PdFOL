// PdFOL para iPhone: la vista web y el puente con la app (imita a PdfolAndroid de la app de Android).
import UIKit
import WebKit
import UniformTypeIdentifiers

/// Un PDF abierto: su archivo (con permiso de acceso si vino de Archivos) y si se puede guardar encima.
final class DocAbierto {
    let id: String
    let url: URL
    let nombre: String
    let escribible: Bool
    let conPermiso: Bool

    init(id: String, url: URL, nombre: String, escribible: Bool, conPermiso: Bool) {
        self.id = id
        self.url = url
        self.nombre = nombre
        self.escribible = escribible
        self.conPermiso = conPermiso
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
           "terminarEscritura", "reabrir", "copiar", "abrirUrl", "telefono", "ultimoError"].forEach(function (m) {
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

    func datosDoc(_ id: String) -> Data? {
        guard let d = docs[id] else { return nil }
        let ok = d.conPermiso ? d.url.startAccessingSecurityScopedResource() : false
        defer { if ok { d.url.stopAccessingSecurityScopedResource() } }
        var datos: Data?
        var err: NSError?
        NSFileCoordinator().coordinate(readingItemAt: d.url, options: [], error: &err) { u in
            datos = try? Data(contentsOf: u)
        }
        if datos == nil { datos = try? Data(contentsOf: d.url) }
        return datos
    }

    @discardableResult
    private func registrar(_ url: URL, escribible: Bool, conPermiso: Bool) -> DocAbierto {
        let id = UUID().uuidString
        let d = DocAbierto(id: id, url: url, nombre: url.lastPathComponent, escribible: escribible, conPermiso: conPermiso)
        docs[id] = d
        return d
    }

    private func marcador(_ url: URL, conPermiso: Bool) -> String {
        let ok = conPermiso ? url.startAccessingSecurityScopedResource() : false
        defer { if ok { url.stopAccessingSecurityScopedResource() } }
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
        let d = registrar(url, escribible: enSitio, conPermiso: enSitio)
        if isViewLoaded { encolar(d) } else { DispatchQueue.main.async { self.encolar(d) } }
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
        let ok = url.startAccessingSecurityScopedResource()
        let existe = FileManager.default.fileExists(atPath: url.path)
        if ok { url.stopAccessingSecurityScopedResource() }
        if !existe { return nil }
        let d = registrar(url, escribible: true, conPermiso: true)
        return json(["nombre": d.nombre, "id": d.id, "escribible": true])
    }

    // MARK: - abrir

    private func abrirSelector() {
        let p = UIDocumentPickerViewController(forOpeningContentTypes: [UTType.pdf], asCopy: false)
        p.allowsMultipleSelection = true
        p.delegate = self
        selector = ("abrir", 0)
        present(p, animated: true)
    }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        guard let s = selector else { return }
        selector = nil
        if s.modo == "abrir" {
            for u in urls { encolar(registrar(u, escribible: true, conPermiso: true)) }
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

/// Sirve la app (carpeta www) y los PDFs abiertos (/doc/<id>) con la direccion pdfol://localhost/...
final class Esquema: NSObject, WKURLSchemeHandler {
    weak var vista: VistaPrincipal?

    static let tipos: [String: String] = [
        "html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "mjs": "text/javascript; charset=utf-8",
        "css": "text/css; charset=utf-8", "json": "application/json", "png": "image/png", "jpg": "image/jpeg",
        "svg": "image/svg+xml", "wasm": "application/wasm", "pdf": "application/pdf", "bcmap": "application/octet-stream",
        "pfb": "application/octet-stream", "ttf": "font/ttf", "otf": "font/otf", "icc": "application/octet-stream",
        "txt": "text/plain; charset=utf-8",
    ]

    func webView(_ webView: WKWebView, start tarea: WKURLSchemeTask) {
        guard let url = tarea.request.url else { return }
        var ruta = url.path
        if ruta.isEmpty || ruta == "/" { ruta = "/index.html" }
        var datos: Data?
        var tipo = "application/octet-stream"
        if ruta.hasPrefix("/doc/") {
            let id = String(ruta.dropFirst(5)).removingPercentEncoding ?? ""
            datos = vista?.datosDoc(id)
            tipo = "application/pdf"
        } else if !ruta.contains("..") {
            let base = Bundle.main.resourceURL!.appendingPathComponent("www", isDirectory: true)
            let f = base.appendingPathComponent(String(ruta.dropFirst()))
            datos = try? Data(contentsOf: f)
            tipo = Esquema.tipos[f.pathExtension.lowercased()] ?? tipo
        }
        let cab = ["Content-Type": tipo, "Content-Length": "\(datos?.count ?? 0)", "Access-Control-Allow-Origin": "*",
                   "Cache-Control": "no-cache"]
        let resp = HTTPURLResponse(url: url, statusCode: datos == nil ? 404 : 200, httpVersion: "HTTP/1.1",
                                   headerFields: cab)!
        tarea.didReceive(resp)
        tarea.didReceive(datos ?? Data())
        tarea.didFinish()
    }

    func webView(_ webView: WKWebView, stop tarea: WKURLSchemeTask) {}
}
