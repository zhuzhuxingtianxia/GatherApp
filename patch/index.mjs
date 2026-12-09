
/**
 * @description 替换文件补丁脚本
*/
console.log('======Start Patch======');
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { modifyPackageJson, tscCommand } from './preinstall.mjs';
import { Patchs } from './patch.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// yarn 配置.yarnrc.yml 时使用

const plugin = {
  name: 'patch_replace_plugin',
  factory: (require) => {
    return {
      hooks: {
        // 建议改为 async 以正确处理异步文件操作
        afterAllInstalled: async (project) => {
          console.log('======afterAllInstalled======');
          
          // 1. 执行你的 package.json 修改逻辑
          if (typeof modifyPackageJson === 'function') {
            await modifyPackageJson();
          }

          // 2. 执行文件替换逻辑
          if (Patchs && typeof Patchs === 'object') {
            for (const key of Object.keys(Patchs)) {
              const file = Patchs[key];
              const sourcePath = path.join(__dirname, file.source);
              const targetPath = path.join(__dirname, file.target);
              
              console.log(`Copying File ${sourcePath} to ${targetPath}`);
              
              if (fs.existsSync(targetPath) && fs.existsSync(sourcePath)) {
                // 使用 Promise 包装异步操作，确保 Yarn 等待复制完成
                await new Promise((resolve, reject) => {
                  fs.copyFile(sourcePath, targetPath, (err) => {
                    if (err) { 
                      console.error('Copy Failed:', err);
                      reject(err); 
                    } else {
                      console.log('Copy Success');
                      resolve();
                    }
                  });
                });
              } else {
                console.warn(`⚠️ Path Not Exist: ${sourcePath} or ${targetPath}`);
              }
            }
          }

          //
          if (typeof tscCommand === 'function') {
              tscCommand()
          }
          

        },
      },
    };
  },
};

// ✅ 同时提供默认导出和命名导出，确保 Yarn 能正确识别
export default plugin;
export const factory = plugin.factory;
export const name = plugin.name;


/*

// postinstall可自动执行时直接使用，无需构建插件
Object.keys(Patchs).forEach((key) => {
    const file = Patchs[key];
    const sourcePath = path.join(__dirname, file.source);
    const targetPath = path.join(__dirname, file.target);
    console.log(`Coping File ${sourcePath} to ${targetPath}`);
    if (fs.existsSync(targetPath) && fs.existsSync(sourcePath)) {
        fs.copyFile(sourcePath, targetPath, (err) => {
            if(err) {throw err;}
            console.log('Copy Success');
        });
    }else {
        console.log(`${sourcePath} or ${targetPath} Path Not Exist`);
    }
});

*/