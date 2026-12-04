import { hapTasks } from '@ohos/hvigor-ohos-plugin';
import { createRNOHModulePlugin } from '@rnoh/hvigor-plugin/dist';

export default {
  system: hapTasks, /* Built-in plugin of Hvigor. It cannot be modified. */
  plugins: [
    createRNOHModulePlugin({
      // node_modules 文件夹相对于 harmony 工程的路径，默认为../node_modules
      nodeModulesPath: "../node_modules",
      codegen: null, // 不涉及 codegen，则配置成null
      autolinking: {
        ohPackagePath: "./oh-package.json5"
      }
    }),
  ]       /* Custom plugin to extend the functionality of Hvigor. */
}