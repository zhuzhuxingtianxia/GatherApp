// Copyright (c) 2026 Huawei Device Co., Ltd. All rights reserved
// Use of this source code is governed by a MIT license that can be
// found in the LICENSE file.

import { UITurboModuleContext, TurboModulesFactory } from "@rnoh/react-native-openharmony/ts";
import type { UITurboModule } from "@rnoh/react-native-openharmony/ts";
import { WorkletsModule } from './WorkletsModule';
import { RNOHPackage } from '@rnoh/react-native-openharmony'

class WorkletsTurboModulesFactory extends TurboModulesFactory {
  createTurboModule(name: string): UITurboModule | null {
    if (name === WorkletsModule.NAME) {
      return new WorkletsModule(this.ctx);
    }
    return null;
  }

  hasTurboModule(name: string): boolean {
    return name === 'WorkletsModule';
  }
}

export class ReanimatedWorkletPackage extends RNOHPackage {
  createTurboModulesFactory(ctx: UITurboModuleContext): TurboModulesFactory {
    return new WorkletsTurboModulesFactory(ctx);
  }
}