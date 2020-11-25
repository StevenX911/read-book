# OSX 更改SSH端口

首先，关闭文件保护
https://apple.stackexchange.com/questions/335324/cannot-change-ssh-port-on-high-sierra


其次修改ssh
https://blog.bbzhh.com/index.php/archives/71.html
http://ju.outofmemory.cn/entry/145529

参考ServerFault.com的这个帖子
在/System/Library/LaunchDaemons/ssh.plist中修改
然后使用命令

```shell
sudo launchctl unload /System/Library/LaunchDaemons/ssh.plist
sudo launchctl load /System/Library/LaunchDaemons/ssh.plist
```

运行就可以了

