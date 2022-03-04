To change the default port and/or the binding address without disabling [System Integrity Protection](https://mlog.club/redirect?url=https%3A%2F%2Fsupport.apple.com%2Fen-us%2FHT204899), you need to create a new LaunchDaemon in `/Library`.

Unfortunately the screen sharing agent will not work properly when assigned a different label. That means the daemon has to be "shadowing" the original using the same name. That causes it's own problems because on reboot, the system will load the original in `/System` and ignore the modified version in `/Library`.

The solution is to disable the LaunchDaemon and use a "launcher" daemon that will forcibly load the modified LaunchDaemon. However care must be taken to still activate Screen Sharing through the preferences orelse it will endup in [observe only mode](https://mlog.club/redirect?url=https%3A%2F%2Fscriptingosx.com%2F2018%2F09%2Fapple-remote-desktop-screen-sharing-and-mojave%2F).

1. Activate Screen Sharing in the System Preferences

2. Execute

   ```shell
   sudo launchctl unload -w /System/Library/LaunchDaemons/com.apple.screensharing.plist
   ```

3. Execute

   ```shell
   sudo cp /System/Library/LaunchDaemons/com.apple.screensharing.plist /Library/LaunchDaemons/com.apple.screensharing.plist
   ```

4. In `/Library/LaunchDaemons/com.apple.screensharing.plist`, edit the Sockets section to look how you want it to. For example listening on `localhost:5390`:

   ```xml
   <key>Sockets</key>
     <dict>
       <key>Listener</key>
       <dict>
         <key>SockNodeName</key>
         <string>localhost</string>
         <key>SockServiceName</key>
         <string>5390</string>
       </dict>
   </dict>
   ```

   

5. Create `/Library/LaunchDaemons/com.apple.screensharing.launcher.plist` with the following content:

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <!DOCTYPE plist PUBLIC "-//Apple Computer//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
   <plist version="1.0">
   <dict>
     <key>Label</key>
     <string>com.apple.screensharing.launcher</string>
     <key>LaunchOnlyOnce</key>
     <true/>
     <key>RunAtLoad</key>
     <true/>
     <key>KeepAlive</key>
     <false/>
     <key>ProgramArguments</key>
     <array>
       <string>/bin/launchctl</string>
       <string>load</string>
       <string>-F</string>
       <string>/Library/LaunchDaemons/com.apple.screensharing.plist</string>
     </array>
   </dict>
   </plist>
   ```

   

6. Execute

   ```shell
   sudo launchctl load -w /Library/LaunchDaemons/com.apple.screensharing.launcher.plist

此后，将正确设置“屏幕共享”权限，默认守护程序将不会自动加载，我们的启动器将强制启动我们的自定义守护程序。