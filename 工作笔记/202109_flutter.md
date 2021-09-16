## Flutter

- https://flutter.dev/
- https://dart.dev/
- https://flutterchina.club/

## mac 工具包
- https://storage.flutter-io.cn/flutter_infra_release/releases/stable/macos/flutter_macos_2.2.3-stable.zip

## 配置flutter开发环境

- 解压`Mac工具包`
- 配置环境变量
```shell
export PUB_HOSTED_URL=https://pub.flutter-io.cn
export FLUTTER_STORAGE_BASE_URL=https://storage.flutter-io.cn
export PATH=`pwd`/flutter/bin:$PATH
```
- 运行`flutter doctor`
```shell
# 可能遇到如下问题
Running "flutter pub get" in flutter_tools...                      27.8s
Doctor summary (to see all details, run flutter doctor -v):
[✓] Flutter (Channel stable, 2.2.3, on Mac OS X 10.14.5 18F132 darwin-x64, locale en-CN)
[✗] Android toolchain - develop for Android devices
    ✗ Unable to locate Android SDK.
      Install Android Studio from: https://developer.android.com/studio/index.html
      On first launch it will assist you in installing the Android SDK components.
      (or visit https://flutter.dev/docs/get-started/install/macos#android-setup for detailed instructions).
      If the Android SDK has been installed to a custom location, please use
      `flutter config --android-sdk` to update to that location.

[!] Xcode - develop for iOS and macOS
    ✗ Xcode 10.2.1 out of date (12.0.1 is recommended).
      Download the latest version or update via the Mac App Store.
    ✗ CocoaPods not installed.
        CocoaPods is used to retrieve the iOS and macOS platform side's plugin code that responds to your plugin usage on the Dart side.
        Without CocoaPods, plugins will not work on iOS or macOS.
        For more info, see https://flutter.dev/platform-plugins
      To install see https://guides.cocoapods.org/using/getting-started.html#installation for instructions.
[✓] Chrome - develop for the web
[!] Android Studio (not installed)
[✓] IntelliJ IDEA Community Edition (version 2021.2)
[✓] VS Code (version 1.59.0)
[✓] Connected device (1 available)

! Doctor found issues in 3 categories.

# 解决方法：升级Mac OSX至最新，更新Xcode至最新，安装CocoaPods
```
- 安装成功后
```shell
dst74695:~ wgy$ flutter doctor
Doctor summary (to see all details, run flutter doctor -v):
[✓] Flutter (Channel stable, 2.2.3, on macOS 11.5.2 20G95 darwin-x64, locale en-CN)
[✓] Android toolchain - develop for Android devices (Android SDK version 31.0.0)
[✓] Xcode - develop for iOS and macOS
[✓] Chrome - develop for the web
[✓] Android Studio (version 2020.3)
[✓] IntelliJ IDEA Community Edition (version 2021.2)
[✓] VS Code (version 1.59.1)
[✓] Connected device (1 available)

• No issues found!
```

## 配置编辑器
> 建议采用`Android Studio`

- `Android Studio`

启动`Android Studio`， 在`首选项`中添加插件`flutter`以及`dart`

- `Visual Studio Code`

启动`Visual Studio Code`， 安装`flutter`插件

## 创建demo
- `Android Studio`
启动`Android Studio`，选择`Create Flutter App`，点击`确定`

- `Visual Studio Code`
```shell
# 打开终端，运行命令
$ flutter create myflutterapp
$ cd myflutterapp
$ flutter run
```

## 切换flutter分支
```shell
# 强力建议使用 stable ， 可选有： master ｜ dev ｜ beta
flutter channel stable
flutter upgrade
```
> 切换channel后要重新下载packages，程序员的生命就是这么被浪费在等待中。。。

## Flutter vs Web

![flutter-vs-web](https://www.tripfe.cn/content/images/2021/09/flutter-vs-web.png)

## 参考
- [MXFlutter](https://github.com/Tencent/mxflutter)，目前仅支持1.x，无法测试
- [从命令行启动Android模拟器](https://developer.android.com/studio/run/emulator-commandline?hl=zh-cn)
- [命令行启动iOS模拟器](https://www.jianshu.com/p/d33c7b7fd4c0)
- [Flutter架构综述](https://jishuin.proginn.com/p/763bfbd2a443)
- [如何评价flutter-web](https://www.zhihu.com/question/323439136/answer/1272757814)