# 🛡️ CyberPath – Cyber Security & Ethical Hacking Academy

An Android app that teaches cyber security and ethical hacking from scratch to advanced, across five levels:

🎓 Student → 🔎 Analyst → 🛠️ Specialist → 💼 Consultant → 🏛️ Solution Architect

- 31 bite-sized lessons with key points and hands-on "Try it yourself" tasks
- A 6-question quiz per level; score 70% to get certified and unlock the next level (or "Test out")
- Current knowledge level, overall progress %, XP and badges, saved on the device
- Works offline

## Get the APK

Every push to `main` builds the app with GitHub Actions. Open the **Releases** section of this repo, download `CyberPath.apk` from the latest release, and open it on your phone (allow "Install unknown apps" for your browser or file manager when asked).

## Project layout

- `app/src/main/assets/index.html` – the whole learning app (HTML/CSS/JS)
- `app/src/main/java/.../MainActivity.java` – WebView wrapper with back-button navigation
- `.github/workflows/build-apk.yml` – builds the APK and publishes a release

To change content, edit `index.html` and push; a new APK is built automatically.

> Learn to defend. Only ever test systems you own or have written permission to test.
