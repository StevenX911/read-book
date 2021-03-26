# OSX 更改VNC端口

https://www.macx.cn/thread-2092160-1-1.html 

![](/Users/wgy/Documents/read-book/技术笔记/img/OSXVNC.jpg)￼

#### 修改完成后重载配置
sudo launchctl unload /System/Library/LaunchDaemons/com.apple.screensharing.plist
sudo launchctl load /System/Library/LaunchDaemons/com.apple.screensharing.plist