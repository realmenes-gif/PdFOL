// PdFOL para iPhone · by Meneses999
// Cascara nativa: muestra la misma app web de PdFOL para Android (carpeta www) en un WKWebView y le da un
// puente con el mismo nombre (PdfolAndroid) para abrir, guardar y compartir PDFs.
import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        return true
    }

    func application(_ application: UIApplication, configurationForConnecting connectingSceneSession: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let c = UISceneConfiguration(name: "Default", sessionRole: connectingSceneSession.role)
        c.delegateClass = SceneDelegate.self
        return c
    }
}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    let vista = VistaPrincipal()

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let ws = scene as? UIWindowScene else { return }
        let w = UIWindow(windowScene: ws)
        w.rootViewController = vista
        w.makeKeyAndVisible()
        window = w
        recibir(connectionOptions.urlContexts)
    }

    // «Abrir con PdFOL» / compartir un PDF a PdFOL desde otra app o desde Archivos
    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        recibir(URLContexts)
    }

    private func recibir(_ ctx: Set<UIOpenURLContext>) {
        for c in ctx {
            vista.recibirArchivo(c.url, enSitio: c.options.openInPlace)
        }
    }
}
