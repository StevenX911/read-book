# OSX 进程杀死不了如何解决


问题描述与解决
之前装了一个程序（GlobalProtect）, 这个程序的图标一直显示在状态栏（如下图）， 之后程序不需要使用就是就想把它该程序的进程kill调。

￼![](/Users/wgy/Documents/read-book/技术笔记/img/SOX-Kill-P.png)

于是执行以下命令。

￼![](/Users/wgy/Documents/read-book/技术笔记/img/grep Global.png)

结果表明杀死进程后，进程又被重启了。根据PPID=1，我们知道是PID=1的进程启动了GlobalProject。

然后用如下命令找到PID=1的进程的详细信息

![](/Users/wgy/Documents/read-book/技术笔记/img/image-20201021213847882.png)

查看文档 man launchd ,根据文档我们知道， launchd是在boot过程中，被Kernel调用的第一个进程。launchd 等价于 Linux里的 systemd  , launchctl 等价于 Linux的 systemctl。

于是根据文档操作了一波如下：

￼![](/Users/wgy/Documents/read-book/技术笔记/img/Global-OSX.png)

终于状态栏的图标没有了。然后把GlobalProject卸载，舒服。

大概解释下， launchctl stop *.plist 用于停止进程， unload用于卸载， load 用于加载。

#### 收获与总结
总结出以下知识：

(1) /Library/LaunchDaemons , 
(2) /Library/LaunchAgents ,
(3) ~/Library/LaunchAgents

这三个目录下*.plist 文件所引用的程序会按照某种规则（定义在.plist文件中）自动重启。

（1）下的程序boot完就会启动，

（2）下是登入系统才会启动，

（3）是特定用户登录才会启动。



举个例子如下图， 表示每周五18时10分，会启动Java Updater。所以一般都会在周五提示更新JDK.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>Label</key>
	<string>com.oracle.java.Java-Updater</string>
	<key>ProgramArguments</key>
	<array>
		<string>/Library/Internet Plug-Ins/JavaAppletPlugin.plugin/Contents/Resources/Java Updater.app/Contents/MacOS/Java Updater</string>
		<string>-bgcheck</string>
	</array>
	<key>StandardErrorPath</key>
	<string>/dev/null</string>
	<key>StandardOutPath</key>
	<string>/dev/null</string>
	<key>StartCalendarInterval</key>
	<dict>
		<key>Hour</key>
		<integer>18</integer>
		<key>Minute</key>
		<integer>10</integer>
		<key>Weekday</key>
		<integer>5</integer>
	</dict>
</dict>
</plist>
```
然而，给我GlobalProject设置的keepAlive。这也就是解释了，为什么杀死GlobalProject后会立马重启。