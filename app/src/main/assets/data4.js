/* CyberPath study tools content (additions only; lessons, quizzes and labs are unchanged).
   SKETCH[level][lesson] = one hand-drawn-style takeaway per lesson, same order as LV[level].lessons.
   COMICS[level] = a short comic strip. Speakers: r Rohan (learner), c Cyra (mentor), h Hex (villain), k Client, f CFO, a Alert. */
window.SKETCH = [
["Keep it secret 🤫, keep it right ✔️, keep it running ⚡","Risk = chance × damage 🎲 × 💥","IP = house 🏠, port = door 🚪, DNS = phonebook 📒","One key = fast 🏎️ · two keys = safe sharing 📮","Hash = fingerprint 🫆, one-way, no going back","Long passphrase + MFA = double lock 🔒🔒","Urgent + odd sender + 'send OTP' = 🚩🚩🚩","Admins, services, registry: where attackers hide 🕳️","No permission = no hacking ✋📝"],
["Tier 1 triage → Tier 2 dig → Tier 3 hunt 🔦","4625 = failed login · many = brute force 🔨","grep is your magnifying glass 🔍","Own AD = own the company 🏰 guard Domain Admins","Regular beeps outbound = beaconing 📡","CA signs → browser trusts → padlock 🔐","SPF who sends · DKIM signs · DMARC decides 📬","Prepare → Detect → Contain → Learn 🔁","Fix exposed + exploited first 🎯","RAM first, hash everything, log custody 🧾","Look (static) 👀 then watch (sandbox) 📦","Hunt behaviours, not just IPs 🏹","Automate the boring 🤖 never hard-code keys"],
["Scope → Recon → Scan → Exploit → Report 🗺️","Passive first, quiet wins 🤫","Broken access control is #1 🚪","Never mix data with code 🧪 ≠ 💻","The proxy sees every request 👁️ client checks lie","Change the ID, see others' data? = BOLA 🔢","Spray, stuff, crack: MFA stops most 🛑","Exploit delivers 📬 payload runs 🚀","User → admin ladder: remove the rungs 🪜","WPA3, no WPS, beware evil twins 👯","APKs can be opened: no secrets inside 📦","Non-root, scanned, fenced pods 🚧","Practise legally: THM, HTB, PortSwigger 🏁"],
["Signed scope before a single scan ✍️","Govern · Identify · Protect · Detect · Respond · Recover 🧭","Compliance ≠ security ⚖️","Draw it ✏️, STRIDE it, fix it","ALE = SLE × ARO 💰","Your vendor's breach is your breach 🤝","BIA → RTO/RPO → test 🔁","Grow the report rate 📣","Designed well? Worked over time? ✅✅","Attack 🟥, defend 🟦, team up 🟪","CEO summary first, tech detail after 📊"],
["Layers like an onion 🧅","Never trust, always verify 🚫🤝","Identity is the new perimeter 🪪","Zones + firewalls contain the blast 💥","Classify → encrypt → minimise 🗄️","Keys live in KMS/HSM, not in code 🔏","You own your config ☁️","Security moves to the cloud edge 🛰️","Shift left: scan in the pipeline ⚙️","SSO + least-privilege roles + SoD 🏢","Don't trust what the model reads 🤖","3-2-1 backups, test the restore ♻️"]];

window.CAST = {r:["🧑‍💻","Rohan"],c:["🦸‍♀️","Cyra"],h:["🦹","Hex"],k:["👔","Client"],f:["👩‍💼","CFO"],a:["🚨","Alert"]};

window.COMICS = [
{t:"The OTP Trap",e:"📱",p:[
{s:"🏠",bg:"#ffe8cc",cap:"Evening. Rohan just got home.",l:[["r","Finally home! Time for some online shopping 🛒"]]},
{s:"📞",bg:"#ffd6d6",cap:"A call from 'the bank'…",l:[["h","Hello sir, bank here! Your account is BLOCKED. Share the OTP to unblock it 😈"]]},
{s:"😰",bg:"#fff3b0",l:[["r","Blocked?! Oh no… the OTP is 4… 7…"],["c","STOP! ✋"]]},
{s:"🚩",bg:"#d9f2ff",l:[["c","Banks NEVER ask for OTPs. Urgency + secrets = social engineering!"]]},
{s:"💡",bg:"#e3f5ea",l:[["r","So I hang up and call the number on my card?"],["c","Exactly. And turn on MFA everywhere 🔐"]]},
{s:"🏆",bg:"#efe4ff",cap:"Lesson: verify, don't trust.",l:[["h","Foiled again! 😤"],["r","Confidentiality: protected ✅"]]}]},
{t:"Midnight at the SOC",e:"🌙",p:[
{s:"🏢",bg:"#dde6ff",cap:"2 a.m. in the Security Operations Centre.",l:[["r","Quiet night… just me and my chai ☕"]]},
{s:"🚨",bg:"#ffd6d6",l:[["a","500 failed logins on web01!"],["r","Is that bad?"]]},
{s:"🔍",bg:"#fff3b0",l:[["c","Check auth.log. One IP, hundreds of failures = brute force 🔨"]]},
{s:"🌑",bg:"#e0e0e0",cap:"Meanwhile, somewhere far away…",l:[["h","Just one more password… 😈"]]},
{s:"🛡️",bg:"#e3f5ea",l:[["r","Blocking 203.0.113.45 and resetting the account!"],["c","Contain first, then investigate 👍"]]},
{s:"📚",bg:"#efe4ff",cap:"Lesson: Prepare → Detect → Contain → Learn.",l:[["c","Now lessons learned: add MFA and rate limits."],["r","Incident closed ✅"]]}]},
{t:"The Ethical Break-in",e:"🕵️",p:[
{s:"✍️",bg:"#ffe8cc",cap:"Every ethical hack starts with paperwork.",l:[["k","Can you test our shop app? Here's the signed scope."],["r","Perfect, scope agreed ✅"]]},
{s:"🕵️",bg:"#dde6ff",l:[["r","Recon first: crt.sh shows old-shop.example.com 👀"]]},
{s:"😱",bg:"#ffd6d6",l:[["r","If I change order id=1001 to 1002… I see someone else's order!"]]},
{s:"🚪",bg:"#fff3b0",l:[["c","That's BOLA: broken access control, the #1 risk. Capture evidence 📸"]]},
{s:"⚖️",bg:"#e3f5ea",l:[["r","No downloading data, just proof and screenshots."],["c","That's what makes it ethical."]]},
{s:"📊",bg:"#efe4ff",cap:"Lesson: authorisation in, report out.",l:[["k","Thanks! We're fixing it today."],["r","Check ownership server-side on every request ✅"]]}]},
{t:"Speaking Boardroom",e:"🏛️",p:[
{s:"🏛️",bg:"#dde6ff",cap:"The quarterly board meeting.",l:[["f","Why should we spend ₹10 lakh on security?"]]},
{s:"😴",bg:"#e0e0e0",l:[["r","Because there's a CVSS 9.8 RCE in the…"],["f","Huh? 😴"]]},
{s:"🤫",bg:"#fff3b0",l:[["c","(whisper) Speak money, not jargon 💰"]]},
{s:"💰",bg:"#ffe8cc",l:[["r","A ransomware hit could cost us ₹2 crore a year. This control cuts that risk by 80%."]]},
{s:"✅",bg:"#e3f5ea",l:[["f","₹1.6 crore of risk reduced for ₹10 lakh? Approved!"]]},
{s:"📈",bg:"#efe4ff",cap:"Lesson: risk in rupees gets decisions made.",l:[["c","That's consulting 😉"],["r","ALE = SLE × ARO, noted!"]]}]},
{t:"Never Trust, Always Verify",e:"🏰",p:[
{s:"🏰",bg:"#e0e0e0",cap:"Hex has a plan.",l:[["h","Once I'm inside the VPN, everything is open! 😈"]]},
{s:"🚫",bg:"#dde6ff",l:[["r","Not any more. Welcome to Zero Trust, Hex."]]},
{s:"🔑",bg:"#ffd6d6",l:[["h","Ha! I stole a password!"],["a","MFA required · device not trusted ❌"]]},
{s:"🧱",bg:"#fff3b0",l:[["h","Fine, I'll jump to the database!"],["r","Micro-segmented. Your laptop can't even see it."]]},
{s:"♻️",bg:"#e3f5ea",l:[["h","Then I'll encrypt the backups!"],["c","Immutable 3-2-1 backups. Restored in 2 hours."]]},
{s:"🏆",bg:"#efe4ff",cap:"Lesson: defence in depth wins.",l:[["h","I give up! 🏳️"],["r","Layers like an onion 🧅"]]}]}];
