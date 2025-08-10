Set WshShell = CreateObject("WScript.Shell")
Set shortcut = WshShell.CreateShortcut(WshShell.SpecialFolders("Desktop") & "\BICTDA Academy LMS Standalone.lnk")
shortcut.TargetPath = WshShell.CurrentDirectory & "\standalone-app.bat"
shortcut.WorkingDirectory = WshShell.CurrentDirectory
shortcut.IconLocation = WshShell.CurrentDirectory & "\public\logo.png"
shortcut.Description = "BICTDA Academy LMS Standalone Desktop Application"
shortcut.Save

WScript.Echo "Standalone desktop shortcut created successfully!" 