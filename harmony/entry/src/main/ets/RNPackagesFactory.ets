// RNPackagesFactory.ets

import { RNOHPackage } from "@rnoh/react-native-openharmony";
import {
  RNPackageContext,
} from "@rnoh/react-native-openharmony/ts";
import { createRNOHPackages as createRNOHPackagesAutolinking } from "./RNOHPackagesFactory"
// import {SafeAreaViewPackage} from '@react-native-ohos/react-native-safe-area-context/ts';
import RnohReactNativeHarmonyScreensPackage from '@react-native-ohos/react-native-screens';

export function createRNPackages(ctx: RNPackageContext): RNOHPackage[] {
  return [
    ...createRNOHPackagesAutolinking(ctx),
    // new SafeAreaViewPackage(ctx),
    new RnohReactNativeHarmonyScreensPackage(ctx),
  ];
}
