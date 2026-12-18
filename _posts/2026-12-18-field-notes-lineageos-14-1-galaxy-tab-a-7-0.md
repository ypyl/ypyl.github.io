---
layout: post
title: "LineageOS 14.1 on a Galaxy Tab A 7.0 (SM-T280): Field Notes"
date: 2026-12-18
categories: programming
tags: [lineageos, android, galaxy-tab, twrp, odin, adb, flashing]
---

# LineageOS 14.1 on a Galaxy Tab A 7.0 (SM-T280, `gtexswifi`)

I turned an old Galaxy Tab A6 (2016) into a video-only tablet. The aim was to keep hardware video playback while dropping Google apps and Samsung's TouchWiz software, without keeping the original Android install. This is a record of what I picked, what the tablet runs now, how to redo the flash, and the failures I hit along the way.

## Decision record

- **Why LineageOS 14.1:** I chose the unofficial LineageOS 14.1 build (Android 7.1.2) by `_mone`. It keeps hardware video decoding and drops Google apps and Samsung/TouchWiz bloat.
- **Why not Linux:** the tablet's Spreadtrum SC8830 (4x Cortex-A7 @ 1.3 GHz, Mali-400 MP, 1.5 GB RAM, 8 GB storage, 800x1280) has no hardware video decoding support in Linux. Software decoding is marginal at 720p H.264 and not viable for 1080p or VP9 streaming. The postmarketOS port is archived, and the Linux 6.18 LTS port has no ready image.{% include ref.html n="1" url="https://github.com/LeShite/linux-sc7730-samsung" text="Linux 6.18 LTS" source="GitHub, LeShite/linux-sc7730-samsung" %}
- **Stock firmware requirement:** `T280XXS0ARJ2` (Android 5.1.1). The tablet already had it, so no stock-firmware flash was needed.{% include ref.html n="2" url="https://xdaforums.com/t/rom-lineageos-14-1-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.4158061/" text="T280XXS0ARJ2" source="XDA Forums, LineageOS 14.1 ROM thread" %}
- **Known ROM bugs:** the camera and FM radio do not work.{% include ref.html n="3" url="https://xdaforums.com/t/rom-lineageos-14-1-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.4158061/" text="Known Bugs" source="XDA Forums, LineageOS 14.1 known bugs" %}

## Current setup

Here is what the tablet runs now:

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

## How to reflash or recover

You will need the TWRP 3.4.0-3 tar (for the AP slot){% include ref.html n="4" url="https://xdaforums.com/t/recovery-twrp-3-4-0-3-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.3579291/" text="TWRP-3.4.0-3" source="XDA Forums, TWRP 3.4.0-3 thread" %}, the LineageOS 14.1 zip, NewPipe v0.29.3 apk{% include ref.html n="5" url="https://github.com/TeamNewPipe/NewPipe/releases/tag/v0.29.3" text="v0.29.3" source="GitHub, NewPipe v0.29.3" %}, the VLC 3.7.2 armv7 apk, and Odin3 v3.13.1.

1. Put the tablet in Download mode: hold Volume Down + Home + Power until the warning appears, press Volume Up, wait for "Downloading... Do not turn off target", then connect USB. On Windows the device shows up as `VID_04E8&PID_685D`.
2. Start Odin3 v3.13.1 from the folder that contains `Odin3.ini`. Wait for `COMx` and `Added!!` in the log (the COM number varies). Put the TWRP tar in the **AP** slot, leave the reboot defaults, press **Start**, and wait for the green **PASS!**.
3. Hold **Volume Up + Home** through the automatic reboot to enter TWRP instead of Android.
4. In TWRP over adb (adb has root there), flash the ROM:

```bash
adb push lineage-14.1-20210209-UNOFFICIAL-gtexswifi.zip /sdcard/
adb shell mv /sdcard/lineage-14.1-20210209-UNOFFICIAL-gtexswifi.zip /tmp/
adb shell twrp wipe data
adb shell twrp wipe cache
adb shell twrp install /tmp/lineage-14.1-20210209-UNOFFICIAL-gtexswifi.zip
adb shell twrp wipe dalvik
adb reboot
```

Why `/tmp`: a direct `twrp install /sdcard/...zip` fails with `ERROR: 7` ("Can't install this package on top of incompatible data... run a factory reset") until the data partition is wiped, and `twrp wipe data` also wipes `/sdcard`. `/tmp` is tmpfs (~727 MB), which is enough for the 290 MB zip. The first boot takes about 3 minutes.

5. Skip the setup wizard with adb:

```bash
adb shell settings put secure user_setup_complete 1
adb shell settings put global device_provisioned 1
adb shell pm disable com.cyanogenmod.setupwizard
```

That alone did not remove the wizard. In TWRP, mount `/system`, rename the APK, unmount, then set Trebuchet as the home app:

```bash
adb shell mount /system
adb shell mv /system/priv-app/LineageSetupWizard/LineageSetupWizard.apk /system/priv-app/LineageSetupWizard/LineageSetupWizard.apk.bak
adb shell umount /system
adb shell cmd package set-home-activity com.cyanogenmod.trebuchet/com.android.launcher3.Launcher
```

6. Install the apps and grant VLC storage access:

```bash
adb install -r NewPipe_v0.29.3.apk
adb install -r vlc-3.7.2-armv7.apk
adb shell pm grant org.videolan.vlc android.permission.READ_EXTERNAL_STORAGE
adb shell pm grant org.videolan.vlc android.permission.WRITE_EXTERNAL_STORAGE
```

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `Updater process ended with ERROR: 7` / "incompatible data" | data was not wiped before install | move the zip to `/tmp`, run `twrp wipe data`, `twrp wipe cache`, `twrp install /tmp/...zip`, then `twrp wipe dalvik` |
| `adb devices` is empty and the screen is black | the screen timed out and the tablet is asleep | run `adb shell input keyevent KEYCODE_WAKEUP`; the tablet may just be asleep, not off |
| Odin window is hidden or unusable | it was launched without an explicit working directory or through a shell | launch it with `Start-Process -FilePath <exe> -WorkingDirectory <odin folder>`, or through a desktop automation tool that creates a normal window |
| Odin shows a Korean error about `Odin3.ini` | incompatible `Odin3.ini` in the downloaded bundle | use a working Odin 3.13.1 copy with a matching ini; the exe and ini must sit together |
| VLC installs but cannot run or crashes | the x86_64 apk from the default F-Droid link was installed | check it with `aapt dump badging <apk>` and use the `armeabi-v7a` build (`versionCode 13070205`) |
| Setup Wizard keeps returning | the wizard APK is still present | rename `/system/priv-app/LineageSetupWizard/LineageSetupWizard.apk` to `.apk.bak` in TWRP, mount `/system`, then set the home activity |
| `adb` is not found | it is not on PATH | use `%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe` |
| `adb screencap` images come out rotated 180 | `ro.sf.hwrotation=180` in `build.prop` matches the panel | this is expected; if the physical screen is upside down, set the value to `0` in TWRP and reboot |

## Things to know before changing anything

- The tablet now holds user data, so do not wipe, factory-reset, or re-flash it unless you mean to.
- Leave USB debugging on.
- Updates are manual: flash a newer zip in TWRP. There is no GApps or Play Store by design.
- Keep private data out of public notes and outputs: no account names, local user paths, serials, Wi-Fi keys, or media filenames.
- The flash kit (Odin, TWRP, ROM, APKs, and a README with SHA-256 checksums) is kept in a local folder on the Windows host, not in this repo.

[1] [LeShite/linux-sc7730-samsung](https://github.com/LeShite/linux-sc7730-samsung) · [2] [LineageOS 14.1 ROM thread](https://xdaforums.com/t/rom-lineageos-14-1-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.4158061/) · [3] [LineageOS 14.1 known bugs](https://xdaforums.com/t/rom-lineageos-14-1-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.4158061/) · [4] [TWRP 3.4.0-3 thread](https://xdaforums.com/t/recovery-twrp-3-4-0-3-samsung-galaxy-tab-a-7-0-sm-t280-gtexswifi.3579291/) · [5] [NewPipe v0.29.3](https://github.com/TeamNewPipe/NewPipe/releases/tag/v0.29.3)
