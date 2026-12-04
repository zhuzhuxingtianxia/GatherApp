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
pnpm run ios
// harmony - 打bundle包
pnpm run harmony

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
pnpm install @react-native-oh/react-native-harmony@0.86.1 @react-native-oh/react-native-harmony-cli@0.86.1
pnpm add @react-native-ohos/react-native-code-push@9.1.0
pnpm add @react-native-ohos/react-native-safe-area-context@5.6.5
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
pnpm install @react-navigation/native

```

