' pull-deck-backup-hidden.vbs - starts scripts/ops/pull-deck-backup.sh with NO window and waits for it.
' The weekly Task Scheduler job runs this (wscript.exe), so no terminal opens on the operator's screen: a run he closed
' was a run killed (22 and 29 Nov 2026). Arguments are passed on (--full, --dry-run, --dumps-only).
' Log: C:\Users\rkgen\lcs-backups\pull.log
Option Explicit
Dim fso, sh, here, script, args, i
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
here = fso.GetParentFolderName(WScript.ScriptFullName)
script = Replace(here & "\pull-deck-backup.sh", "\", "/")
args = ""
For i = 0 To WScript.Arguments.Count - 1
  args = args & " " & WScript.Arguments(i)
Next
' 0 = hidden window, True = wait, so the task's state shows the run
WScript.Quit sh.Run("""C:\Program Files\Git\bin\bash.exe"" -lc """ & script & args & """", 0, True)
