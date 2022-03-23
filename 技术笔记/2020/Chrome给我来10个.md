# Chrome给我来10个



> 难度：容易

#### 前言

当前Chrome浏览器几乎是人(机)手一个，但我们对它是人又爱又恨！爱的是它很高的市占率，恨的是它自动更新的霸道！说起自动更新，Google的做法简直有些流氓，根本不给用户任何选择的余地，只要你联网，打开Chrome，它就在偷偷下载，有一天当你重新打开它的时候，忽然发现版本更新到了最新版！真一个大大的Suprise！不过作为一个前端开发，怎么能被这一点小小的困难吓住呢！

本篇就来唠一唠如何在Mac OS上禁止Chrome自动更新以及安装多个版本的Chrome。

#### 禁止自动更新

首先关闭Chrome浏览器，进入目录`/Library/Google/GoogleSoftwareUpdate`

```shell
cd /Library/Google/GoogleSoftwareUpdate
cd ~/Library/Google/GoogleSoftwareUpdate  #这里也可能有
```

删除该目录下文件`GoogleSoftwareUpdate.bundle`

```shell
rm -rf GoogleSoftwareUpdate.bundle
```

重新打开Chrome浏览器，会看到浏览器提示`Chrome可能无法进行自动更新`，点击`不再询问`即可大功告成。

通过“`帮助/Help` -> `关于Google Chrome/About Google Chrome`”可以查看Chrome信息，提示更新失败！完美！

![image-20201114100647595](/Users/wgy/Documents/read-book/技术笔记/img/image-20201114100647595.png)

#### 安装多版本

下载chrome离线版版本到本地，找不到历史版本的同学可以使用本人提供的百度云共享

```shell
链接: https://pan.baidu.com/s/1QgU84LehXhSDj0fpnxGJDQ 提取码: 2v83
```

![image-20201114133429225](/Users/wgy/Documents/read-book/技术笔记/img/image-20201114133429225.png)

下载后，双击dmg文件，将Chrome拖进Applications中，如果本机已有安装版本，会出现如下提示：

![image-20201114113324378](/Users/wgy/Documents/read-book/技术笔记/img/image-20201114113324378.png)

选择`keep Both`，之后通过Finder打开Applications，找到`Google Chrome 2`, 将其重命名至对应的版本号，本文以`Google Chrome70`为例，将结果保存为`Google Chrome70`

![image-20201114113831782](/Users/wgy/Documents/read-book/技术笔记/img/image-20201114113831782.png)

接着添加启动脚本和制作LaunchPad快捷方式，注意此时如果你双击`Google Chrome70.app`, 系统将打开默认Chrome版本，这并不是我们想要的结果。

打开`脚本编辑器(Script Editor)`，选择`新建`，将以下脚本复制进去，并保存为`Chrome70.app`，注意不同版本的版本号不同，请写对指定的版本号，且将脚本文件格式保存为`Application`

```shell
do shell script "/Applications/Google\\ Chrome70.app/Contents/MacOS/Google\\ Chrome --user-data-dir=/Users/$USER/Library/Application\\ Support/Google/Chrome70 > /dev/null 2>&1 &"
```

![image-20201114115015997](/Users/wgy/Documents/read-book/技术笔记/img/image-20201114115015997.png)

最后，我们可以在LaunchPad上可以看到我们安装的多版本Chrome了，愉快的双击吧！看到这里的你，顺手给本文点个赞呗！👍

![image-20201114115345507](/Users/wgy/Documents/read-book/技术笔记/img/image-20201114115345507.png)

#### 更多

置于为何要安装多个版本的Chrome，当然不是闲得吃饱没事干，主要是做网站的兼容性测试和不同版本的性能测试，在Chrome全球市占率已经达到70%+情况下，作为一个前端开发，我们不得不重视它并用好它。



#### 参考

- https://www.chromedownloads.net/chrome64osx/
- https://www.cnblogs.com/slmk/p/10015976.html
- https://chenyufeng.blog.csdn.net/article/details/78568919