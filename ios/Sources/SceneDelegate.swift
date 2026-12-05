import UIKit

/// iOS 26/27 强制要求 UIScene 生命周期，窗口在这里创建。
final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene,
               willConnectTo session: UISceneSession,
               options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        let blue = UIColor(red: 67.0 / 255.0, green: 141.0 / 255.0, blue: 180.0 / 255.0, alpha: 1)
        let window = UIWindow(windowScene: windowScene)
        window.backgroundColor = blue
        window.rootViewController = WebViewController()
        window.makeKeyAndVisible()
        self.window = window
    }
}
