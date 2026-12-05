import UIKit
import WebKit

/// 全屏 WKWebView 容器：网页内容随 App 一起打包，完全离线。
/// 顶部状态栏区域由网页的蓝色标题栏直接铺满（原生 App 没有 Safari 的玻璃层）。
final class WebViewController: UIViewController {
    private var webView: WKWebView!

    override func viewDidLoad() {
        super.viewDidLoad()

        let blue = UIColor(red: 67.0 / 255.0, green: 141.0 / 255.0, blue: 180.0 / 255.0, alpha: 1)
        view.backgroundColor = blue

        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []

        let webView = WKWebView(frame: view.bounds, configuration: config)
        webView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.bounces = false
        webView.backgroundColor = blue
        webView.isOpaque = true
        webView.allowsBackForwardNavigationGestures = false
        view.addSubview(webView)
        self.webView = webView

        guard let resourceURL = Bundle.main.resourceURL else { return }
        let webDir = resourceURL.appendingPathComponent("web", isDirectory: true)
        let index = webDir.appendingPathComponent("index.html")
        webView.loadFileURL(index, allowingReadAccessTo: webDir)
    }

    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }
    override var prefersStatusBarHidden: Bool { false }
}
