# 🛡️ CyberPath – Cyber Security & Ethical Hacking Academy

An Android app that teaches cyber security and ethical hacking from scratch to advanced:

🎓 Student → 🔎 Analyst → 🛠️ Specialist → 💼 Consultant → 🏛️ Solution Architect

## Features (v2)

- **58 lessons**: cryptography, TLS, Windows/AD, email security, forensics, malware analysis, threat hunting, scripting, API/mobile/wireless/container security, risk quantification, BCP, audit, network and data architecture, key management, SASE, SaaS/ERP (Oracle EPM) security, AI/LLM security and more, with diagrams, key points and "Try it yourself" tasks
- **Quizzes from a 75-question bank**: 10 random questions per level with shuffled answers, an optional 30-second timer, and a review of your mistakes
- **🧭 Placement test** (15 questions) that unlocks the levels you already know
- **🏆 Final exam** (25 questions, 80% to pass) and a shareable completion certificate
- **🧪 4 hands-on labs**: phishing spotter, Linux terminal investigation, password strength, crypto playground (Caesar + SHA-256)
- **📊 Skill profile** across 8 domains, XP, 15 badges, 🔥 daily streak and goal, 🔔 daily reminder notification
- **🔍 Search**, 📖 glossary (55 terms), ⭐ bookmarks, 📝 notes per lesson, 🚀 career hub (roles, certifications, interview prep)
- Settings: theme, text size, goal, timer; **💾 backup & restore** code; works fully offline

## Get the APK

Every push to `main` builds the app with GitHub Actions. Open **Releases**, download `CyberPath.apk` from the latest release and install it.

### Signing (so updates install over the old app)

Add these four repository secrets under **Settings → Secrets and variables → Actions**:
`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
Without them the build still works but uses a temporary key, so each update needs an uninstall. Keep a private backup of the keystore: it can never be recovered from GitHub.

## Project layout

- `app/src/main/assets/` – the learning app: `index.html` (styles), `data1-3.js` (content), `app.js` (logic)
- `app/src/main/java/...` – WebView wrapper, share/copy bridge, daily reminder
- `.github/workflows/build-apk.yml` – builds, signs and publishes the APK

> Learn to defend. Only ever test systems you own or have written permission to test.
