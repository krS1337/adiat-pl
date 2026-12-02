[Setup]
AppId={{8A9D5F42-6C1E-4B9E-9F3A-2E7B1C8D4A10}
AppName=ADIAT
AppVersion=2.1.6
AppVerName=ADIAT 2.1.6 (PL - DronSztab)
AppPublisher=TEXSAR, Inc.
AppPublisherURL=https://www.texsar.org/
DefaultDirName={autopf}\ADIAT
DefaultGroupName=ADIAT
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
PrivilegesRequiredOverridesAllowed=dialog
OutputDir=C:\ADIAT
OutputBaseFilename=adiatSetup_2.1.6_PL
SetupIconFile=C:\ADIAT\automated-drone-image-analysis-tool\resources\icons\ADIAT.ico
UninstallDisplayIcon={app}\ADIAT.exe
UninstallDisplayName=ADIAT 2.1.6 (PL)
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
Compression=lzma2/fast
SolidCompression=no
LZMAUseSeparateProcess=yes
LZMANumBlockThreads=12
WizardStyle=modern

[Languages]
Name: "polish"; MessagesFile: "compiler:Languages\Polish.isl"
Name: "english"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"; Flags: unchecked

[Files]
Source: "C:\ADIAT\automated-drone-image-analysis-tool\dist\ADIAT\ADIAT.exe"; DestDir: "{app}"; Flags: ignoreversion
Source: "C:\ADIAT\automated-drone-image-analysis-tool\dist\ADIAT\_internal\*"; DestDir: "{app}\_internal"; Excludes: "*.debug.pak,*.pdb"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "C:\ADIAT\automated-drone-image-analysis-tool\LICENSE"; DestDir: "{app}"; Flags: ignoreversion

[Icons]
Name: "{autoprograms}\ADIAT"; Filename: "{app}\ADIAT.exe"; IconFilename: "{app}\_internal\ADIAT.ico"
Name: "{autodesktop}\ADIAT"; Filename: "{app}\ADIAT.exe"; IconFilename: "{app}\_internal\ADIAT.ico"; Tasks: desktopicon

[Run]
Filename: "{app}\ADIAT.exe"; Description: "{cm:LaunchProgram,ADIAT}"; Flags: nowait postinstall skipifsilent
