const { withAppDelegate } = require("expo/config-plugins");

module.exports = function withNestedOrientationWrappers(config) {
  return withAppDelegate(config, (nextConfig) => {
    if (nextConfig.modResults.language !== "swift") {
      throw new Error("The nested orientation reproduction requires a Swift AppDelegate.");
    }

    let source = nextConfig.modResults.contents;
    const launchAnchor = "      launchOptions: launchOptions)\n#endif";
    const classAnchor = "\n}\n\nclass ReactNativeDelegate";

    if (!source.includes(launchAnchor) || !source.includes(classAnchor)) {
      throw new Error("Unable to install the nested orientation reproduction fixture.");
    }

    source = source.replace(
      launchAnchor,
      `      launchOptions: launchOptions)
    DispatchQueue.main.asyncAfter(deadline: .now() + 2) { [weak self] in
      self?.installOrientationReproductionWrappers()
    }
#endif`
    );

    source = source.replace(
      classAnchor,
      `
  private func installOrientationReproductionWrappers() {
    guard let root = window?.rootViewController,
          let reactController = root.children.last,
          reactController.viewIfLoaded?.accessibilityIdentifier != "orientation-repro-wrapper" else {
      return
    }

    let firstWrapper = UIViewController()
    let secondWrapper = UIViewController()
    firstWrapper.view.accessibilityIdentifier = "orientation-repro-wrapper"

    reactController.willMove(toParent: nil)
    reactController.view.removeFromSuperview()
    reactController.removeFromParent()

    root.addChild(firstWrapper)
    root.view.addSubview(firstWrapper.view)
    firstWrapper.view.frame = root.view.bounds
    firstWrapper.view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    firstWrapper.didMove(toParent: root)

    firstWrapper.addChild(secondWrapper)
    firstWrapper.view.addSubview(secondWrapper.view)
    secondWrapper.view.frame = firstWrapper.view.bounds
    secondWrapper.view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    secondWrapper.didMove(toParent: firstWrapper)

    secondWrapper.addChild(reactController)
    secondWrapper.view.addSubview(reactController.view)
    reactController.view.frame = secondWrapper.view.bounds
    reactController.view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    reactController.didMove(toParent: secondWrapper)
  }
}

class ReactNativeDelegate`
    );

    nextConfig.modResults.contents = source;
    return nextConfig;
  });
};
