# Camzyu - PC Plugin
## Installation & Setup Guide

This guide walks you through installing and configuring the **Camzyu PC Plugin** on your PC and connecting it to your Android device running Camzyu over Wi-Fi or USB tethering.

---

## 1. System Requirements

### Windows PC
- **Operating System**: Windows 10 or Windows 11 (64-bit)
- **Supported Applications**: Zoom, Microsoft Teams, Google Meet, Discord, OBS Studio, Skype, or any DirectShow-compatible desktop application
- **Network Interfaces**: Local Wi-Fi (5 GHz strongly recommended) or USB connection (Android USB tethering)

### Linux preview
- Ubuntu Desktop 24.04 on x86-64 with V4L2 loopback and PipeWire.

### Android Device
- **Operating System**: Android 8.0 Oreo (API Level 26) or newer (Android 10+ recommended)
- **Hardware**: Camera with Camera2 API / HAL3 support
- **Application**: [Camzyu on Google Play Store](https://play.google.com/store/apps/details?id=com.briyoom.camzyu)

---

## 2. Installation Options

### Option A: Windows Setup Installer (Recommended)

1. **Download the Official Installer**:
   Download `Camzyu-Windows-v1.2.0-Setup.exe` from the official [Releases page](https://github.com/ybrdigital/camzyu/releases) or the [official website](https://ybrdigital.github.io/camzyu/).

2. **Run the Installer**:
   Double-click `Camzyu-Windows-v1.2.0-Setup.exe` and follow the prompts. The installer will:
   - Install `camzyu-app.exe` desktop companion into `C:\Program Files\Camzyu\`.
   - Register the DirectShow Virtual Camera driver (`camzyu-vcam.dll`) as **Camzyu**.
   - Copy high-performance FFmpeg decoders.
   - Place a desktop shortcut and register a clean uninstaller in Windows Settings.

3. **Launch Camzyu on Windows**:
   Launch Camzyu Connect from the Start menu or desktop shortcut.

---

### Option B — Ubuntu 24.04 preview

Download the [.deb package](https://github.com/ybrdigital/camzyu/releases/download/v1.2.0/Camzyu-Linux-v1.2.0-x86_64.deb). In the download directory run

```sh
sudo apt install linux-headers-$(uname -r) ./Camzyu-Linux-v1.2.0-x86_64.deb
sudo camzyu-camera-setup
```

The helper loads a camera at boot. If you already have a loopback configuration, add a device named Camzyu with `exclusive_caps=1` to it. Secure Boot may require DKMS module enrollment and a reboot.

Launch **Camzyu Connect** as your normal user. For audio, enable it on Android and select **Camzyu Microphone** in your meeting app after starting the stream. The tar.gz archive requires matching system libraries.

Before uninstalling, disable Start at login and run `sudo camzyu-camera-setup --remove` to remove the helper's boot configuration. Reboot to release the camera.

## 3. Connecting Your Android Phone

Pairing is automatic and the stream is unencrypted. Use a trusted private network or USB tethering.

### Option A: Wired USB Mode
1. Connect your Android phone to your PC via a USB cable.
2. On your phone, go to **Settings &rarr; Network & internet &rarr; Hotspot & tethering** and turn ON **USB tethering**.
3. Open the **Camzyu** app on your phone and tap **Start Streaming**.
4. The PC desktop app will immediately detect the phone over USB and connect.

### Option B: High-Speed Wi-Fi Mode
1. Ensure both your PC and Android phone are connected to the same Wi-Fi network (5 GHz strongly recommended).
2. Open the **Camzyu** app on your phone and tap **Start Streaming**.
3. The PC desktop app automatically discovers the phone via UDP beacon and begins streaming.

---

## 4. Selecting Camzyu in Video Software

Once connected, open any video app on your PC:
- **Zoom**: Go to *Settings &rarr; Video &rarr; Camera*, select **Camzyu**.
- **Google Meet**: Click the three dots *&rarr; Settings &rarr; Video*, select **Camzyu**.
- **Microsoft Teams**: Go to *Settings &rarr; Devices &rarr; Camera*, select **Camzyu**.
- **OBS Studio & Streamlabs**: Under *Sources*, click **+** &rarr; **Video Capture Device**, select **Camzyu**.
- **Discord & Skype**: Go to *Settings &rarr; Voice & Video*, select **Camzyu** under *Camera*.

---

## 5. Support & Legal Policies

- **Privacy Policy**: [https://ybrdigital.in/camzyu/privacy-policy](https://ybrdigital.in/camzyu/privacy-policy)
- **Terms of Service**: [https://ybrdigital.in/camzyu/terms-of-service](https://ybrdigital.in/camzyu/terms-of-service)
- **Technical Support**: [info@ybrdigital.in](mailto:info@ybrdigital.in)
