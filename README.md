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
react-native run-ios

```
## 运行pods时，Specs无法下载
切换下载源，在podfile顶部添加如下：
```
source 'https://mirrors.tuna.tsinghua.edu.cn/git/CocoaPods/Specs.git'
```

## 添加React Navigation
```
pnpm install @react-navigation/native

```

