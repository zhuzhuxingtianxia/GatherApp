// preinstall.js

import path from 'path';
import fs from 'fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'url';
// Yarn3.x不会执行 package.json 的 preinstall 与 postinstall
console.log('======Start Preinstall Script====');
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 封装方法，读取node_modules/@react-native-ohos/react-native-code-push/package.json, 修改harmony.alias 的值
const modifyPackageJson = () => {
  console.log('======Run Preinstall Script====');
  const packageJsonPath = path.resolve(__dirname, '../node_modules/@react-native-ohos/react-native-code-push/package.json');
  if (fs.existsSync(packageJsonPath)) {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    packageJson.harmony.alias = '@revopush/react-native-code-push';
    packageJson.rnpm = {};
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2), 'utf-8');
  } else {
    console.warn(`${packageJsonPath} not found`);
  }
  console.log('=====End Preinstall Script=====');
}

modifyPackageJson();

// 检查 node_modules/@react-native-ohos/react-native-worklets 是否存在 下面如果没有lib目录 则执行 npx tsc 命令
const tscCommand = () => {
  const projectRoot = path.resolve(__dirname, '..');

  const workletsPath = path.join(
    projectRoot,
    'node_modules/@react-native-ohos/react-native-worklets'
  );
  const libPath = path.join(workletsPath, 'lib');
  const tsconfigPath = path.join(workletsPath, 'tsconfig.json');
  const tscPath = path.join(projectRoot, 'node_modules/.bin/tsc');
  // Worklets 目录是否存在
  if (fs.existsSync(workletsPath)) {
    // lib 已存在，跳过
    if (fs.existsSync(libPath)) {
      console.log('[Worklets] lib already exists, skip tsc.');
      return;
    }
    // 检查编译配置
    if (!fs.existsSync(tsconfigPath)) {
      throw new Error(`[Worklets] tsconfig.json not found: ${tsconfigPath}`);
    }

    if (!fs.existsSync(tscPath)) {
      throw new Error(`[Worklets] TypeScript compiler not found: ${tscPath}`);
    }
    try {
      execFileSync(
        tscPath,
        ['--project', tsconfigPath],
        {
          cwd: projectRoot,
          stdio: 'inherit',
        }
      );

      console.log('[Worklets] TypeScript compilation completed.');
    } catch (error) {
      console.error('[Worklets] TypeScript compilation failed.');
      throw error;
    }

  }
  
}


export {
  modifyPackageJson,
  tscCommand
}

