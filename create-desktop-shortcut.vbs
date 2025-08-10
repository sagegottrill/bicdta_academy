Set WshShell = CreateObject("WScript.Shell")
Set shortcut = WshShell.CreateShortcut(WshShell.SpecialFolders("Desktop") & "\BICTDA Academy LMS.lnk")
shortcut.TargetPath = WshShell.CurrentDirectory & "\desktop-app.bat"
shortcut.WorkingDirectory = WshShell.CurrentDirectory
shortcut.IconLocation = WshShell.CurrentDirectory & "\public\logo.png"
shortcut.Description = "BICTDA Academy LMS Desktop Application"
shortcut.Save

WScript.Echo "Desktop shortcut created successfully!" 