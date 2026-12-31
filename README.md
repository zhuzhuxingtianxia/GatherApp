# GatherApp

*react-native 0.86.3*
*react-native-navigation: 3.7.0*
 
## 创建项目
```
npx @react-native-community/cli@latest init GatherApp

```
指定react-native版本,*注意版本号必须精确到两个小数点*
```
npx @react-native-community/cli init GatherApp --version 0.86.3
```
## 编译并运行
从0.88版本开始，iOS模版添加[SceneDelegate](https://github.com/react-native-community/template/blob/main/template/ios/HelloWorld/SceneDelegate.swift)
```
// ios
yarn run ios
// harmony - 打bundle包
yarn harmony

```
## 运行pods时，Specs无法下载
切换下载源，在podfile顶部添加如下：
```
source 'https://mirrors.tuna.tsinghua.edu.cn/git/CocoaPods/Specs.git'
```

## ohos_react_native适配

要求SDK:26.0.0

[ReactNative鸿蒙可在这里查看文档](https://gitcode.com/CPF-RN/ohos_react_native)

[环境搭建](https://gitcode.com/CPF-RN/ohos_react_native/blob/main/docs/zh-cn/02-%E5%BC%80%E5%8F%91/01-%E7%8E%AF%E5%A2%83%E4%B8%8E%E5%B7%A5%E5%85%B7/%E7%8E%AF%E5%A2%83%E6%90%AD%E5%BB%BA.md)

```
yarn install @react-native-oh/react-native-harmony@0.86.1 @react-native-oh/react-native-harmony-cli@0.86.1
yarn add @react-native-ohos/react-native-code-push@9.1.0
yarn add @react-native-ohos/react-native-safe-area-context@5.6.5
```
查看对等依赖的ReactNative版本
```
npm view @react-native-oh/react-native-harmony@0.86.1 peerDependencies
```

打开DevEco Studio添加配置：
```
cd harmony/entry
ohpm i @rnoh/react-native-openharmony@0.82.30
```

## 添加React Navigation
```
yarn install @react-navigation/native

```

## RN如何与鸿蒙端交互


## 鸿蒙端问题 - 坑很多

[三方库对照表](https://gitcode.com/CPF-RN/usage-docs)

### react-native-code-push
@react-native-ohos/react-native-code-push 只能与微软的react-native-code-push兼容使用。其他fork的库无法兼容
暂不知道底层实现原理。修改@react-native-ohos/react-native-code-push/package.json文件下的harmony.alias与其他库名一致也无效。

### @react-native-ohos/react-native-gesture-handler
需2.31.0及以上版本。否则需改继承关系RNPackage -> RNOHPackage。
对等依赖`react-native-gesture-handler@2.33.1`

### @react-native-ohos/react-native-reanimated
"@react-native-ohos/react-native-reanimated": "4.1.0-beta.1",
"@react-native-ohos/react-native-worklets": "1.2.0"

若`node_modules/@react-native-ohos/react-native-worklets`下没有lib目录，则：
```
cd node_modules/@react-native-ohos/react-native-worklets
npx tsc
```
@react-native-ohos/react-native-reanimated/src/main/cpp/Common/cpp/reanimated/Compat/WorkletsApi.h
与
@react-native-ohos/react-native-worklets/harmony/worklets/src/main/cpp/Common/cpp/worklets/Compat/StableApi.h
变量版本需保持一致

### @react-native-ohos/react-native-webview
如果界面渲染显示：`React Native WebView does not support this platform.`
则需修改`node_modules/@react-native-ohos/react-native-webview/src/WebView.tsx`:
```
import {WebView} from 'react-native-webview';

export { WebView };
export default WebView;
```
改为：
```
import WebView from './WebView.harmony';

export { WebView };
export default WebView;
```

