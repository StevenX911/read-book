# VSCode没有代码提示解决办法



在使用VSCode时经常出现没有代码提示，网上有很多解决办法，但是一直没有解决我的问题，我是使用4中的方法解决提示问题的。

现在把网上的一些办法和我自己的解决办法记录一下：

###### 1、修改快速建议

文件--->首选项--->设置--->搜索prevent



![img](https:////upload-images.jianshu.io/upload_images/4174612-df0f7fbe0a7498ad.jpg?imageMogr2/auto-orient/strip|imageView2/2/w/602/format/webp)



取消此项的勾选。如果不行继续看下面的。

###### 2、修改类型自动检测

![img](https:////upload-images.jianshu.io/upload_images/4174612-76007c35f149f177.jpg?imageMogr2/auto-orient/strip|imageView2/2/w/516/format/webp)



点击右下角的文件类型，例如JavaScript，然后选择自动检测，如果自动检测的类型不对，就手动选择正确的类型，如下：



![img](https:////upload-images.jianshu.io/upload_images/4174612-f4f27bd71711a2d8.jpg?imageMogr2/auto-orient/strip|imageView2/2/w/713/format/webp)



此方法不行，继续看下面一个方法。

###### 3、启动Emmet缩写功能

![img](https:////upload-images.jianshu.io/upload_images/4174612-a5366fb3ee4e11b3.jpg?imageMogr2/auto-orient/strip|imageView2/2/w/768/format/webp)

打开设置，搜索emmet include languages，然后在settings.json中添加：



```bash
"explorer.confirmDelete":true,
"emmet.includeLanguages":{
    "javascript": "javascriptreact"
}
```

此方法不行，继续看下面一个方法。

###### 4、自动类型获取，提高IntelliSense能力

我的vscode使用上面三种方法，包括安装各种插件都没有解决问题，后来使用这个方法解决了问题：



![img](https:////upload-images.jianshu.io/upload_images/4174612-c42eb7cbd1974e93.jpg?imageMogr2/auto-orient/strip|imageView2/2/w/875/format/webp)



文件--->首选项--->联机服务设置，然后搜索@tag:usesOnlineServices，或是找到TypeScript: Disable Automatic Type Acquisition，将此项勾选上，这样就会有提示了。

------

**写在最后：**

- *如果文章中有错误或是表达不准确的地方，欢迎大家评论中指正，以便我完善。*
- *文章我也会根据所学到新的知识不断更新。*



作者：逝去丶浅秋
链接：https://www.jianshu.com/p/179f16d43026
来源：简书
著作权归作者所有。商业转载请联系作者获得授权，非商业转载请注明出处。