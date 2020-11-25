# github平台如何回退代码到历史指定版本



> https://github.com
>
> 前提是 本地已经有了 git的origin master库 
>
> 或者克隆需要回退的代码到本地



#### 1 查询历史对应不同版本的ID ，用于回退使用

```shell
$ git log --pretty=oneline
```

使用`git log`命令查看所有的历史版本，获取你git的某个历史版本的id

假设查到历史版本的id是`fae6966548e3ae76cfa7f38a461c438cf75ba965`。

#### 2 恢复到历史版本

```shell
$ git reset --hard fae6966548e3ae76cfa7f38a461c438cf75ba965
```

#### 3 把修改推到远程服务器

```shell
$ git push -f -u origin master  
```

#### 4 推送完成后，重新Pull即可

```shell
$ git pull
```

实际操作日志如下：

```shell
LPT44175:ES-Specification-PDF wgy$ git log --pretty=oneline
# 注释：注意查看分支信息，一般是master，当前主分支名称为main
56eec6e2b3ae0cc469f719b31c78770578c3c479 (HEAD -> main, origin/main, origin/HEAD) upload-es-spec
9832f30da711f71ddc143ad58de13c295af9337e Initial commit
# 回滚到指定commit
LPT44175:ES-Specification-PDF wgy$ git reset --hard 9832f30da711f71ddc143ad58de13c295af9337e
HEAD is now at 9832f30 Initial commit
# 回滚版本后，重新push，注意写对分支名称
LPT44175:ES-Specification-PDF wgy$ git push -f -u origin main
Total 0 (delta 0), reused 0 (delta 0)
To https://github.com/StevenX911/ES-Specification-PDF.git
 + 56eec6e...9832f30 main -> main (forced update)
Branch 'main' set up to track remote branch 'main' from 'origin'.
# 回滚后重新拉取分支，此时可以去github上查看commit信息，可以发现已经回滚成功
LPT44175:ES-Specification-PDF wgy$ git pull
Already up to date.
# 注意：在回滚操作执行前一定要备份代码！！！
```

