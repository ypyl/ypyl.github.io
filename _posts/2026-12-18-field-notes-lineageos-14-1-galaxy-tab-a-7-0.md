---
layout: post
title: "Agent Handoff: Galaxy Tab A 7.0 (SM-T280) LineageOS 14.1"
date: 2026-12-18
categories: programming
tags: [lineageos, android, galaxy-tab, twrp, odin, adb, flashing]
---

# Agent handoff: Galaxy Tab A 7.0 (SM-T280, `gtexswifi`)

```yaml
audience: AI agents
date: 2026-12-18
status: complete; tablet boots LineageOS 14.1 to launcher
goal: convert an old Galaxy Tab A6 (2016) into a video-only tablet, no need to keep old Android
```

## Decision record

- Rejected Linux. No hardware video decoding for Spreadtrum SC8830 (4x Cortex-A7 @ 1.3 GHz, Mali-400 MP, 1.5 GB RAM, 8 GB storage, 800x1280): 720p H.264 software decode is marginal, 1080p and VP9 streaming are not viable. postmarketOS port is archived; the Linux 6.18 LTS port has no ready image.{% include ref.html n="1" url="https://github.com/LeShite/linux-sc7730-samsung" text="Linux 6.18 LTS" source="GitHub, LeShite/linux-sc7730-samsung" %}
- Chosen: unofficial LineageOS 14.1 (Android 7.1.2) by `_mone`. Keeps hardware video decode, drops Google apps and Samsung/TouchWiz bloat.
- Stock firmware requirement: `T280XXS0ARJ2` (Android 5.1.1). Tablet already had it, so no stock-firmware flash was needed.{% include ref.html n="2" url="https://xdaforums.com/t/rom-lineageos-14-1-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.4158061/" text="T280XXS0ARJ2" source="XDA Forums, LineageOS 14.1 ROM thread" %}
- Known ROM bugs: camera and FM radio.{% include ref.html n="3" url="https://xdaforums.com/t/rom-lineageos-14-1-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.4158061/" text="Known Bugs" source="XDA Forums, LineageOS 14.1 known bugs" %}

## Final device state

```yaml
model: SM-T280 (gtexswifi)
recovery: TWRP 3.4.0-3 (_mone), flashed in Odin AP slot
rom: lineage-14.1-20210209-UNOFFICIAL-gtexswifi.zip (latest build in thread, Feb 2021)
android: 7.1.2
display_id: lineage_gtexswifi-userdebug 7.1.2 NJH47F
setup_wizard: /system/priv-app/LineageSetupWizard/LineageSetupWizard.apk renamed to .apk.bak
home_activity: com.cyanogenmod.trebuchet/com.android.launcher3.Launcher
setup_flags: user_setup_complete=1, device_provisioned=1
usb_debugging: on; adb works as normal device
installed:
  - NewPipe 0.29.3 (org.schabi.newpipe)
  - VLC 3.7.2 armv7 (org.videolan.vlc, versionCode 13070205, READ/WRITE_EXTERNAL_STORAGE granted)
not_installed: [mpv, F-Droid, Google apps]
media: test video pushed to /sdcard/Movies/; 4.1 GB free after copy; MTP works
display_rotation: ro.sf.hwrotation=180 in /system/build.prop; adb screencap comes out rotated 180 (expected)
adb_path: "%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe" (not on PATH)
aapt_path: "%LOCALAPPDATA%\Android\Sdk\build-tools\34.0.0\aapt.exe"
```

## Flash procedure (redo or recover)

Inputs: TWRP 3.4.0-3 tar (AP slot){% include ref.html n="4" url="https://xdaforums.com/t/recovery-twrp-3-4-0-3-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.3579291/" text="TWRP-3.4.0-3" source="XDA Forums, TWRP 3.4.0-3 thread" %}, LineageOS 14.1 zip, NewPipe v0.29.3 apk{% include ref.html n="5" url="https://github.com/TeamNewPipe/NewPipe/releases/tag/v0.29.3" text="v0.29.3" source="GitHub, NewPipe v0.29.3" %}, VLC 3.7.2 armv7 apk, Odin3 v3.13.1.

1. Download mode (user does this physically): hold Volume Down + Home + Power until warning, press Volume Up, wait for "Downloading... Do not turn off target", connect USB. Windows device: `VID_04E8&PID_685D`.
2. Start Odin3 v3.13.1 with working directory set to the folder holding `Odin3.ini`. Wait for `COMx` + `Added!!` in log (the COM number varies). Put TWRP tar in **AP** slot, leave reboot defaults, press **Start**, wait for green **PASS!**.
3. Hold **Volume Up + Home** through the auto-reboot to enter TWRP instead of Android.
4. In TWRP over adb (adb is root there), flash ROM:

```bash
adb push lineage-14.1-20210209-UNOFFICIAL-gtexswifi.zip /sdcard/
adb shell mv /sdcard/lineage-14.1-20210209-UNOFFICIAL-gtexswifi.zip /tmp/
adb shell twrp wipe data
adb shell twrp wipe cache
adb shell twrp install /tmp/lineage-14.1-20210209-UNOFFICIAL-gtexswifi.zip
adb shell twrp wipe dalvik
adb reboot
```

Why `/tmp`: a direct `twrp install /sdcard/...zip` fails with `ERROR: 7` ("Can't install this package on top of incompatible data... run a factory reset") until data is wiped, and `twrp wipe data` also wipes `/sdcard`. `/tmp` is tmpfs (~727 MB), enough for the 290 MB zip. First boot takes ~3 minutes.

5. Bypass setup wizard over adb:

```bash
adb shell settings put secure user_setup_complete 1
adb shell settings put global device_provisioned 1
adb shell pm disable com.cyanogenmod.setupwizard
```

That alone did not remove the wizard. In TWRP, mount `/system`, rename the APK, unmount, then set Trebuchet home:

```bash
adb shell mount /system
adb shell mv /system/priv-app/LineageSetupWizard/LineageSetupWizard.apk /system/priv-app/LineageSetupWizard/LineageSetupWizard.apk.bak
adb shell umount /system
adb shell cmd package set-home-activity com.cyanogenmod.trebuchet/com.android.launcher3.Launcher
```

6. Install apps and grant VLC storage:

```bash
adb install -r NewPipe_v0.29.3.apk
adb install -r vlc-3.7.2-armv7.apk
adb shell pm grant org.videolan.vlc android.permission.READ_EXTERNAL_STORAGE
adb shell pm grant org.videolan.vlc android.permission.WRITE_EXTERNAL_STORAGE
```

## Failure signatures and fixes

| Symptom | Cause | Fix |
|---|---|---|
| `Updater process ended with ERROR: 7` / "incompatible data" | data not wiped before install | move zip to `/tmp`, `twrp wipe data`, `twrp wipe cache`, `twrp install /tmp/...zip`, `twrp wipe dalvik` |
| `adb devices` empty and screen black | screen timed out; tablet asleep | `adb shell input keyevent KEYCODE_WAKEUP`; do not assume off |
| Odin window hidden or unusable | launched without explicit cwd / via shell launch | `Start-Process -FilePath <exe> -WorkingDirectory <odin folder>` (or agent-desktop with proper window) |
| Odin shows Korean error about `Odin3.ini` | incompatible `Odin3.ini` in downloaded bundle | use a working Odin 3.13.1 copy with matching ini; exe and ini must sit together |
| VLC installs but cannot run / crashes | installed x86_64 apk from F-Droid default link | `aapt dump badging <apk>` and use `armeabi-v7a` build (`versionCode 13070205`) |
| Setup Wizard keeps returning | wizard APK still present | rename `/system/priv-app/LineageSetupWizard/LineageSetupWizard.apk` to `.apk.bak` in TWRP, mount `/system`, then set home activity |
| `adb` not found | not on PATH | use `%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe` |
| `adb screencap` image rotated 180 | `ro.sf.hwrotation=180` in build.prop matches panel | expected; if physical screen upside down set value to `0` in TWRP and reboot |

## Constraints for future agents

- Do not wipe, factory-reset, or re-flash unless user asks. The tablet now holds user data.
- USB debugging stays on. Do not turn it off.
- Updates are manual: reflash newer zip in TWRP. No GApps/Play Store by design.
- Keep private data out of outputs: no account names, local user paths, serials, Wi-Fi keys, or media filenames.
- Flash kit (Odin, TWRP, ROM, APKs, README with SHA-256 checksums) kept in a local folder on the Windows host; kit not stored in this repo.

[1] [LeShite/linux-sc7730-samsung](https://github.com/LeShite/linux-sc7730-samsung) · [2] [LineageOS 14.1 ROM thread](https://xdaforums.com/t/rom-lineageos-14-1-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.4158061/) · [3] [LineageOS 14.1 known bugs](https://xdaforums.com/t/rom-lineageos-14-1-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.4158061/) · [4] [TWRP 3.4.0-3 thread](https://xdaforums.com/t/recovery-twrp-3-4-0-3-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.3579291/) · [5] [NewPipe v0.29.3](https://github.com/TeamNewPipe/NewPipe/releases/tag/v0.29.3)
