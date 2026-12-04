#include "RNOH/PackageProvider.h"
#include "RNOHPackagesFactory.h"
//#include "SafeAreaViewPackage.h"
#include "RnohReactNativeHarmonyScreensPackage.h"

using namespace rnoh;

std::vector<std::shared_ptr<Package>> PackageProvider::getPackages(Package::Context ctx) {
    const std::vector<std::shared_ptr<Package>> ManualLinkingPackage = {
//        std::make_shared<SafeAreaViewPackage>(ctx),
        std::make_shared<rnoh::RnohReactNativeHarmonyScreensPackage>(ctx),
    }; 
    // autolinking
    auto packages = createRNOHPackages(ctx); 
    for (const auto& pkg : ManualLinkingPackage) {
        // 逐一添加手动link的package
        packages.push_back(pkg); 
    }
    return packages;
}
