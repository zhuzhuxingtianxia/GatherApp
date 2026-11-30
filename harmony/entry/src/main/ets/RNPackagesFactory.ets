// RNPackagesFactory.ets

import { RNOHPackage } from "@rnoh/react-native-openharmony";
import {
  RNPackageContext,
} from "@rnoh/react-native-openharmony/ts";
import {SafeAreaViewPackage} from '@react-native-ohos/react-native-safe-area-context/ts';

export function createRNPackages(ctx: RNPackageContext): RNOHPackage[] {
  return [
    new SafeAreaViewPackage(ctx)
  ];
}
