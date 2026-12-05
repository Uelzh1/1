import UIKit

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?

    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        let blue = UIColor(red: 67.0 / 255.0, green: 141.0 / 255.0, blue: 180.0 / 255.0, alpha: 1)
        let window = UIWindow(frame: UIScreen.main.bounds)
        window.backgroundColor = blue
        window.rootViewController = WebViewController()
        window.makeKeyAndVisible()
        self.window = window
        return true
    }
}
