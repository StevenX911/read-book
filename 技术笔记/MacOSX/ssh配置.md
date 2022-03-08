To change the default port and/or the binding address without disabling [System Integrity Protection](https://mlog.club/redirect?url=https%3A%2F%2Fsupport.apple.com%2Fen-us%2FHT204899), you need to create a new LaunchDaemon in `/Library`.

Unfortunately the screen sharing agent will not work properly when assigned a different label. That means the daemon has to be "shadowing" the original using the same name. That causes it's own problems because on reboot, the system will load the original in `/System` and ignore the modified version in `/Library`.

The solution is to disable the LaunchDaemon and use a "launcher" daemon that will forcibly load the modified LaunchDaemon. However care must be taken to still activate Screen Sharing through the preferences orelse it will endup in [observe only mode](https://mlog.club/redirect?url=https%3A%2F%2Fscriptingosx.com%2F2018%2F09%2Fapple-remote-desktop-screen-sharing-and-mojave%2F).



1. Execute

   ```shell
   sudo launchctl unload -w /System/Library/LaunchDaemons/ssh.plist
   ```

2. Execute

   ```shell
   sudo cp /System/Library/LaunchDaemons/ssh.plist /Library/LaunchDaemons/ssh.plist
   ```

3. In `/Library/LaunchDaemons/ssh.plist`, edit the Sockets section to look how you want it to. For example listening on `localhost:5387`:

   ```xml
   <key>Listeners</key>
   <dict>
     <key>SockServiceName</key>
     <string>5387</string>
     <key>Bonjour</key>
     <array>
       <string>ssh</string>
       <string>5387</string>
       <string>sftp-ssh</string>
     </array>
   </dict>
   ```

   

4. Create `/Library/LaunchDaemons/ssh.launcher.plist` with the following content:

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <!DOCTYPE plist PUBLIC "-//Apple Computer//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
   <plist version="1.0">
   <dict>
     <key>Label</key>
     <string>ssh.launcher</string>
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
       <string>/Library/LaunchDaemons/ssh.plist</string>
     </array>
   </dict>
   </plist>
   ```

   

5. Execute

   ```shell
   sudo launchctl load -w /Library/LaunchDaemons/ssh.launcher.plist
   ```

   

