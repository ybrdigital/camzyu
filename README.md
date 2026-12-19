# Camzyu Connect

Use your Android phone as a webcam over Wi-Fi or USB tethering. This repository hosts the [website](https://ybrdigital.github.io/camzyu/), documentation and desktop releases.

## [v1.2.0](https://github.com/ybrdigital/camzyu/releases/tag/v1.2.0)

| Platform | Download |
| --- | --- |
| Windows 10 and 11, x64 | [Setup.exe](https://github.com/ybrdigital/camzyu/releases/download/v1.2.0/Camzyu-Windows-v1.2.0-Setup.exe) (unsigned) |
| Ubuntu 24.04, x86-64 preview | [.deb](https://github.com/ybrdigital/camzyu/releases/download/v1.2.0/Camzyu-Linux-v1.2.0-x86_64.deb) or [tar.gz](https://github.com/ybrdigital/camzyu/releases/download/v1.2.0/Camzyu-Linux-v1.2.0-x86_64.tar.gz) |

[SHA-256 checksums](release/SHA256SUMS.txt) · [Installation](docs/installation.md) · [Troubleshooting](docs/troubleshooting.md) · [Changelog](CHANGELOG.md)

1. Install [Camzyu on Android 8 or newer](https://play.google.com/store/apps/details?id=com.briyoom.camzyu) and Camzyu Connect on your desktop. Ubuntu users should follow the [camera setup steps](docs/installation.md).
2. Open Connect, join the same trusted Wi-Fi network or enable USB tethering, then tap **Start Streaming** on your phone.
3. Select **Camzyu** in your video app. On Ubuntu, select **Camzyu Microphone** for optional audio.

Discovery uses UDP 7113. The desktop connects to the phone over TCP 7110 for control, 7111 for video and 7112 for optional audio. Pairing is automatic and traffic is unencrypted.

The Linux preview was tested with simulated streams and a virtualized loopback camera. Physical phone connections, desktop installation and meeting apps remain unverified.

## Licensing & Distribution Model

### Free PC Plugin (Freeware, Closed-Source)
The **Camzyu PC Plugin** executable, virtual camera driver, and installer are distributed as **free proprietary software (freeware)**. You are free to download, install, and use the Software free of charge for personal, creative, streaming, and commercial purposes. The source code is closed-source and owned exclusively by **YBR Digital**.

### Camzyu Android Mobile Application
The **Camzyu Android Mobile Application** distributed through the Google Play Store is a proprietary product of **YBR Digital**.

### Legal Policies
- **PC Plugin**:
  - [Privacy Policy](https://ybrdigital.in/camzyu/privacy-policy)
  - [Terms of Service](https://ybrdigital.in/camzyu/terms-of-service)
- **Android App**:
  - [App Privacy Policy](https://ybrdigital.in/camzyu/privacy-policy?app=1)
  - [App Terms of Service](https://ybrdigital.in/camzyu/terms-of-service?app=1)

---

## Support & Contact

- **Developer / Maintainer**: Yash Rayjada (YBR Digital)
- **Technical Support**: [info@ybrdigital.in](mailto:info@ybrdigital.in)
- **Official Website**: [https://ybrdigital.github.io/camzyu/](https://ybrdigital.github.io/camzyu/)
- **Publisher Portal**: [https://www.ybrdigital.in](https://www.ybrdigital.in)

---

## Third-Party Trademark Disclaimer

Windows, DirectShow, and Microsoft Teams are trademarks of Microsoft Corporation. OBS Studio is a trademark of Wizards of OBS LLC. Zoom is a trademark of Zoom Video Communications, Inc. Google Meet and Android are trademarks of Google LLC. Discord is a trademark of Discord Inc. Camzyu is an independent third-party software product and is not affiliated with, sponsored by, or endorsed by any of these entities.
