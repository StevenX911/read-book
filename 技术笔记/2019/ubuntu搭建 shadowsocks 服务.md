# ubuntu搭建 shadowsocks 服务

```shell
# 香港阿里云配置启动
/usr/local/bin/ss-server -v -c /etc/shadowsocks-libev/config.json -f /var/run/shadowsocks-libev.pid
```

MAC
http://16bing.com/2017/02/18/mac-shadowsocks/

Windows
https://github.com/shadowsocks/shadowsocks-windows/releases


安装shadowsocks-libev插件v2ray-plugin
https://medium.com/@caorun/%E5%AE%89%E8%A3%85shadowsocks-libev%E6%8F%92%E4%BB%B6v2ray-plugin-dfd10ecc0085

安装插件
https://github.com/shadowsocks/simple-obfs

https://github.com/shadowsocks/ShadowsocksX-NG/wiki/SIP003-Plugin

http://blog.yuccn.net/archives/104.html

最近常常更换vps，更换后一些必备的工具就不得不重新安装下，shadowsocks服务就是其中一个，重复做这样事情挺烦的。所以整理了一个脚本，用于方便在新机器下一键搭建shadowsocks。只需要把脚本拷贝到新的机器下，chmod +x 一下给上必要的属性，运行即可一键搭建shadowsocks 服务程序了。

上完整脚本前，先简单说明下shadowsocks的安装步骤（如果已经了解这部分内容，可以直接跳到“分割线”下面去拷贝代码使用）。

#### 1 安装PIP（一般先apt-get update 一下）
```shell
sudo apt-get update
sudo apt-get install python-pip
sudo apt-get install python-setuptools m2crypto
```
#### 2 安装 shadowsocks
```shell
pip install shadowsocks
```
上面两步运行如果没有错误，shadowsocks 服务程序就已经安装成功了的，剩下就是设置配置文件的事情了。

#### 3 编辑配置文件，新建 /etc/shadowsocks.json文件，加入如下内容：
```wiki
{
    "server":"server_ip",
    "server_port":8388,
    "local_address": "127.0.0.1",
    "local_port":1080,
    "password":"mypassword",
    "timeout":300,
    "method":"aes-256-cfb"
}
```

阿里云使用内网IP
```wiki
{
    "server":"172.16.99.17",     // 根据需要替换为自己的IP
    "server_port":7799,          // 根据需要替换为自己的端口
    "local_address": "127.0.0.1",
    "local_port”:1080,
    "password”: “1234abcd!!”,
    "timeout":300,
    "method":"aes-256-cfb"
}
```

上面的server 需要设置为正确的服务器ip；server_port 可以保留默认的8388，不过由于不可告人原因，改变下它好点；password 修改为你喜欢的就好；method为 加密方法，可选择 “bf-cfb”, “aes-256-cfb”, “des-cfb”, “rc4″等。

如果需要配置多个端口，则配置格式做少量的调整即可，如下：
```wiki
{
    "server":"172.31.120.70",
    "local_address": "127.0.0.1",
    "local_port":1080,
    "port_password":{
        "7799”:”!QAZ@WSX3edc”,
        "7800":"!QAZ@WSX3edc",
        "7801":"!QAZ@WSX3edc”,
				“7802”:”!QAZ@WSX3edc”,
				“7803”:”!QAZ@WSX3edc”
    },
    "method":"aes-256-cfb",
    "timeout":300
}
```
下面的配置没有server_port 和password段，多了一个port_password的数组，字面意思就可以理解左边数字是端口，右边是密码。本文的脚本使用的配置就是这个格式，方便配置多端口。
设置好了，就可以启动服务了，启动命令：
`ssserver -c /etc/shadowsocks.json -d start`
停止服务命令：
`ssserver -c /etc/shadowsocks.json -d stop`
顺便来个重启的命令（就是上面两个命令的组合）：
`ssserver -c /etc/shadowsocks.json -d start`
`ssserver -c /etc/shadowsocks.json -d stop`
为了方便操控shadowsocks，我习惯都把这几个命令增加快捷运行的sh文件 扔到 当前用户目录下。
本文的脚本会自动获取机器ip 填充到server内，server_port 是随机生产的，范围在10010-10050，密码（的其中3位）也是随机生成的，尽量做到全自动化。运行脚本后，如下这样的信息回显。脚本比较简单，就是几行sh 脚本，如果需要则可以修改为自己喜欢的配置。
运行脚本后，会这样回显这样的信息：
￼![MiL ion ca ante tro Aegintety mcdt dhn Vee NieomieL.ea](/Users/wgy/Documents/read-book/img/apidi.jpg)
里面显示了 shadowsocks 终端所需的信息了（ip、端口、密码和加密模式）。

===============================================================
上面提到脚本运行后会在当前账户目录生成sh 文件，也就是这几个文件：~/start_ss.sh、~/stop_ss.sh、~/restart_ss.sh。后续可以通过它们来快捷启动、关闭、重启shadowsocks服务，懒得输入。
著：该脚本在 ubuntu 16.04.3 * 64 机器下测试通过。

#=================== 全宇宙最华丽的分割线=====================#
完整脚本如下：
```shell
#!/bin/bash

#定义个随机生成数字函数
function rand()
{
    min=$1
    max=$(($2-$min+1))
    num=$(($RANDOM+1000000000))
    echo $(($num%$max+$min))
}
echo " .......setup begin....... "
echo " .......install necessary soft....... "
# 安装PIP
sudo apt-get update
sudo apt-get install python-pip
sudo apt-get install python-setuptools m2crypto

# 安装shadowsocks
pip install shadowsocks

echo " .......install soft finish ......."
echo " .......creating config ......."

# 随机端口和密码：
port="100"$(rand 10 50)
password="qaz"$(rand 100 999)"plm"

#获取本地ip
ip_string=`ifconfig -a|grep inet|grep -v 127.0.0.1|grep -v inet6|awk '{print $2}'|tr -d "addr:"`
shadowsocks_path="/etc/shadowsocks.json"

echo "{
    \"server\":\""$ip_string"\",
    \"local_address\": \"127.0.0.1\",
    \"local_port\":1080,
    \"timeout\":300,
    \"port_password\":{
        \""$port"\":\""$password"\"
    },
    \"method\":\"rc4-md5\",
    \"timeout\":300
}" > $shadowsocks_path



#创建 start_ss.sh，写入：
echo "ssserver -c "$shadowsocks_path" -d start" > ~/start_ss.sh

#创建 stop_ss.sh，写入：
echo "ssserver -c "$shadowsocks_path" -d stop" > ~/stop_ss.sh

#创建 restart_ss.sh，写入：
echo "ssserver -c "$shadowsocks_path" -d stop
      ssserver -c "$shadowsocks_path" -d start" > ~/restart_ss.sh

# 设置脚本权限
chmod +x ~/*_ss.sh

echo " .......setup begin ......."
~/restart_ss.sh
echo ""
echo ""
echo "shadowsocks server ip:"$ip_string", port:"$port", password:"$password", method:rc4-md5"
```
脚本压缩包：install_shadowsocks_in_ubuntu.sh

===============================================================

#### 安装shadowsocks服务报错问题

##### update到最新版本后

本文适用于解决openssl升级到1.1.0以上版本，导致shadowsocks2.8.2启动报undefined symbol: EVP_CIPHER_CTX_cleanup错误。
最近将kali升级到了最新版本，编译之后shadowsocks无法启动，报错如下：

```shell
INFO: loading config from ss.json   
2016-12-14 22:47:50 INFO loading libcrypto from libcrypto.so.1.1   
Traceback (most recent call last):   
File “/usr/local/bin/sslocal”, line 11, in   
sys.exit(main())   
File “/usr/local/lib/python2.7/dist-packages/shadowsocks/local.py”, line 39, in main   
config = shell.get_config(True)   
File “/usr/local/lib/python2.7/dist-packages/shadowsocks/shell.py”, line 262, in get_config   
check_config(config, is_local)   
File “/usr/local/lib/python2.7/dist-packages/shadowsocks/shell.py”, line 124, in check_config   
encrypt.try_cipher(config[‘password’], config[‘method’])   
File “/usr/local/lib/python2.7/dist-packages/shadowsocks/encrypt.py”, line 44, in try_cipher   
Encryptor(key, method)   
File “/usr/local/lib/python2.7/dist-packages/shadowsocks/encrypt.py”, line 83, in init   
random_string(self._method_info[1]))   
File “/usr/local/lib/python2.7/dist-packages/shadowsocks/encrypt.py”, line 109, in get_cipher   
return m[2](method, key, iv, op)   
File “/usr/local/lib/python2.7/dist-packages/shadowsocks/crypto/openssl.py”, line 76, in init   
load_openssl()   
File “/usr/local/lib/python2.7/dist-packages/shadowsocks/crypto/openssl.py”, line 52, in load_openssl   
libcrypto.EVP_CIPHER_CTX_cleanup.argtypes = (c_void_p,)   
File “/usr/lib/python2.7/ctypes/init.py”, line 375, in getattr   
func = self.getitem(name)   
File “/usr/lib/python2.7/ctypes/init.py”, line 380, in getitem   
func = self._FuncPtr((name_or_ordinal, self))   
AttributeError: /usr/lib/x86_64-Linux-gnu/libcrypto.so.1.1: undefined symbol: EVP_CIPHER_CTX_cleanup  
```

这个问题是由于在openssl1.1.0版本中，废弃了EVP_CIPHER_CTX_cleanup函数，如官网中所说：

```shell
1. EVP_CIPHER_CTX was made opaque in OpenSSL 1.1.0. As a result, EVP_CIPHER_CTX_reset() appeared and EVP_CIPHER_CTX_cleanup() disappeared. 
1. EVP_CIPHER_CTX_init() remains as an alias for EVP_CIPHER_CTX_reset(). 
```

修改方法：
* 用vim打开文件：vim /usr/local/lib/python2.7/dist-packages/shadowsocks/crypto/openssl.py (该路径请根据自己的系统情况自行修改，如果不知道该文件在哪里的话，可以使用find命令查找文件位置)
* 跳转到52行（shadowsocks2.8.2版本，其他版本搜索一下cleanup）
* 进入编辑模式
* 将第52行libcrypto.EVP_CIPHER_CTX_cleanup.argtypes = (c_void_p,) 改为libcrypto.EVP_CIPHER_CTX_reset.argtypes = (c_void_p,)
* 再次搜索cleanup（全文件共2处，此处位于111行），将libcrypto.EVP_CIPHER_CTX_cleanup(self._ctx) 改为libcrypto.EVP_CIPHER_CTX_reset(self._ctx)
* 保存并退出
* 启动shadowsocks服务：`service shadowsocks start` 或 `sslocal -c ss`配置文件目录
* 问题解决

===============================================================
https://elevendim.blogspot.com/2018/06/shadowsocksobfsban.html
2018年6月29日星期五
### shadowsocks搭建必须配置obfs，否则分分钟被墙ban掉

#### 什么是obfs
obfs是一种流量混淆技术，简单来说就是让墙不知道你在翻墙，目前的墙已经具备了这种能力，就是可以识别普通的shadowsocks流量。以前，我们可以使用shadowsocksR来伪装为普通的https流量，但现在一方面shadowsocksR已经停止更新，另一方面，墙已经越来越强大，可以识别SSR流量。obfs由于具有非常灵活的特性，可以伪装成不同种类的流量，所以目前还是可以正常使用，建议您在搭建shadowsocks时，务必配置好obfs。

#### obfs使用方法
obfs的官网在此：https://github.com/shadowsocks/simple-obfs

在此提供一个别人已经搭建好的脚本，由teddyson提供，链接在此。
简单来说这是一个脚本，其中使用shadowsocks-libev，可以自动配置好simple-obfs，非常好用，自用该工具，可以稳定运行。
#### 端口访问控制
端口就是指shadowsocks与obfs配置好之后，obfs在监听的端口，在运行脚本的过程中已经配置好了。但另一个必要手段，能够大大降低被墙发现的方法是，设置端口访问，就是屏蔽掉一些ip地址，让其无法访问你的端口。目前最简单的方法是使用ufw，请参考这篇帖子

搞定，至此，你的翻墙小工具应该是非常坚固咯，欢迎留言讨论。

2019年3月更新，以上方法以及不能够抵挡GFW的探测，请诸君各自寻找新的安全的过墙姿势吧。

https://www.wumingx.com/tools/shadowsocks_obfs.html

==========obfs配置=====

最近一段时间使用shadowsocksR经常IP被墙，不得已咨询了高人之后，才可以现在使用shadowsocksR会经常被封，可以使用shadowsocks-libev+simple-obfs流量混淆的方法来避免这个问题的出现。

####  服务端配置

需要下载三个软件：shadowsocks-libev 、simple-obfs、nginx。
shadowsocks-libev安装
这里简单一些teddysun大神写的一键安装的脚本，但由于各种原因，此大神已将ss相关的内容全部删除了，但脚本现在还可以在github上面下载到：

```shell
wget --no-check-certificate -O shadowsocks-all.sh https://raw.githubusercontent.com/teddysun/shadowsocks_install/master/shadowsocks-all.sh
chmod +x shadowsocks-all.sh
./shadowsocks-all.sh 2>&1 | tee shadowsocks-all.log
```
如果下载不了，本站也可以下载：shadowsocks-all.sh
开始安装后，请选择shadowsocks-libev进行安装，现在只有这个版本在更新维护。按y继续 ，并且加载simple-obfs插件，完成之后，其配置如下：

```shell
[root@instance-2 ~]# cat /etc/shadowsocks-libev/config.json
{
    "server":"0.0.0.0",
    "server_port":xxxxx,
    "password":"xxxxxx",
    "timeout":300,
    "user":"nobody",
    "method":"aes-256-cfb",
    "fast_open":false,
    "nameserver":"8.8.8.8",
    "mode":"tcp_and_udp",
    "plugin":"obfs-server",
    "plugin_opts":"obfs=http"
}
```

注意，plugin_opts选择http进行混淆。

#### nginx安装
访问 https://nginx.org/en/linux_packages.html#RHEL-CentOS 加repo之后，直接yum安装即可。为什么要安装nginx呢？这是因为ss-local通过simple-obfs伪装，ss-server 再拿掉这层伪装进行数据交换，这样可靠性就得到提升，我们的目的是让ss-local的流量更像正常的http流量。
```shell
vi /etc/nginx/conf.d/default.conf # /etc/nginx/sites-enabled/default #我的香港配置
server {
    listen       80;
    server_name  localhost;

    #charset koi8-r;
    #access_log  /var/log/nginx/host.access.log  main;
    
    location / {
        root   /usr/share/nginx/html;
        index  index.html index.htm;
        #以下是新添加的内容
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        if ($http_upgrade = "websocket") {
            proxy_pass http://127.0.0.1:xxxx; #shadowsocks-libev配置的port
        }
    }
```

其原理是将请求头的Upgrade里面的内容，传给变量http_upgrade，这个当http_upgrade的值为websocket时，就走我们配置好的代理。有关websocket的知识点，请参考：
https://abersheeran.com/articles/Fuck-GFW-WebSocket/ 
http://zhihan.me/network/2017/09/24/socks5-protocol/
http://nginx.org/en/docs/http/websocket.html
至此，服务端配置已完成。

### 客户端

shadowsocks-windows需要安装obfs-local插件，配置如下：
￼￼￼![ARGAD 80](/Users/wgy/Documents/read-book/img/ARGAD 80.png)
在ss的目录下，会生成gui-config.json这个文件，对应的配置如下：

```json
"configs": [
  {
    "server": "域名",
    "server_port": 80,
    "password": "密码",
    "method": "aes-256-cfb",
    "plugin": "D:\\Shadowsocks-4.1.7.1\\obfs-local.exe",
    "plugin_opts": "obfs=http;obfs-host=域名",
    "plugin_args": "",
    "remarks": "",
    "timeout": 5
  }
```

这里就可以看到serverport使用的是80端口，这是nginx，实际上他会自动反正代理到真正的SS-server的端口上。有关obfs插件的配置方法可以查看 [ss_windows_obfs教程](https://github.com/itrump/ssfree/blob/master/cn/ss_windows_obfs_%E6%95%99%E7%A8%8B.md)
这是第一种方法，主要参考了 https://www.elietio.xyz/2019/04/shadowsocks-simple-obfs.html 提供方法。

#### CloudFlare方案
如果是已经被 GFW 干掉的国外的IP，要怎么办？第一反应是直接换VPS的IP，但是有些VPS提供商换IP是需要钱钱的，比如说搬瓦工。为了不花钱，这又是一个另类的方法。
CloudFlare是一家CDN提供商，有提供了免费的CDN加速服务，而这个方案的思路是利用CloudFlare是国外的CDN厂家，将一个域名解析至CF，然后在CF控制后台将这个域名解析到真实的服务器上。这样就能提供服务了。
首先在 CloudFlare，注册账号，由于CF后台是英文，同时需要将域名转入或者域名ns接入，这边使用 http://cdn.bnxb.com/index.html 这个平台来接入CF的服务，支持CNAME接入，所以这边也需要注册。
其次，登陆之后，点击 域名接入—->添加域名，
￼![HE DEITTH, BENGRIHIT TE5LRENARJCNAME EBBI, 2Nd](/Users/wgy/Documents/read-book/img/ssfdsfsd.png)
在主域名处填写上你自己的域名即可。提交完成之后，再点击域名列表，就能看到刚刚添加的域名。点击域名，再点击 解析设置，
￼![CDNEZBI - #1 125(100)](/Users/wgy/Documents/read-book/img/CDNEZBI - #1 125(100).png)
添加一条A记录，在回源地址(您服务器)处填写你真实服务器的IP。
接下来登陆你原来这个域名管理平台，需要添加这个域名解析，在线路类型处，选国外，解析至CNAME，
￼![104.27.166.177](/Users/wgy/Documents/read-book/img/104.27.166.177.png)
再加一条记录解析至一个CF的IP上，这个是根据你自己本身的网络去连接的IP地址，尽量找时延比较低的IP使用。其流量走向大致是这样的，访问google—->ss-client—->cf的IP—->ss-server—->这才真正到google服务器。绕了一大圈，可想而知，速度不会快。
需要注意的是cloudflare 对 http 端口只支持如下几个，需要将 shadowsocks 的端口设置为其中一个80、8080、8880、2052、2082、2086、2095这几端口，所以ss-server开放的端口只能这么一些。

#### 参考链接：
https://imgki.com/archives/28.html
给你的 shadowsocks+obfs 套上一层 cloudflare



#### 香港配置

```json
// libev
{
    "server":"0.0.0.0",
    "server_port":8388,
    "password":"www.2bsite.com",
    "timeout":300,
    "user":"nobody",
    "method":"aes-256-cfb",
    "fast_open":true,
    "nameserver":"8.8.8.8",
    "mode":"tcp_and_udp",
    "plugin":"obfs-server",
    "plugin_opts":"obfs=http"
}

```

```shell
	# nginx
	location / {
		# First attempt to serve request as file, then
		# as directory, then fall back to displaying a 404.
		#try_files $uri $uri/ =404;
		root /var/www/html;
		index index.html index.htm index.nginx-debian.html;
		proxy_http_version 1.1;
        	proxy_set_header Upgrade $http_upgrade;
       		proxy_set_header Connection "upgrade";
        	if ($http_upgrade = "websocket") {
        		proxy_pass http://127.0.0.1:8388; #shadowsocks-libev配置的port
        	}
	}
```

```json
// ss-local-config.json
{
  "password" : "www.2bsite.com",
  "plugin" : "plugins/obfs-local",
  "method" : "aes-256-cfb",
  "local_address" : "127.0.0.1",
  "plugin_opts" : "obfs=http;obfs-host=www.2bsite.com",
  "timeout" : 60,
  "local_port" : 1086,
  "server_port" : 80,
  "server" : "www.2bsite.com"
}
```


## 其他参考
- https://shadowsockshelp.github.io/Shadowsocks/ios.html