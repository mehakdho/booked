# 🎙️ Booked

**Your podcast booking department, with Claude inside.**

Booked is a Mac app that gets you invited onto podcasts. A Booking Guide interviews you once (17 questions) to learn what makes you worth booking. Booked then finds active shows that interview guests like you, researches each one's recent episodes, writes a pitch that names a real episode and leads with your biggest number, sends it from your own email once you approve it, follows up once, and drafts your answers when hosts reply.

Everything runs on your Mac, with your own Claude and your own inbox. Nothing is sent, submitted or signed up without your yes.

---

## Install

1. Install [Claude Code](https://claude.com/claude-code) and sign in once. In Terminal, run `claude` and type `/login`.
2. Download **Booked.dmg** from [Releases](../../releases), open it and drag Booked into Applications.
   - The first time, right-click Booked and choose **Open**: the app isn't notarised yet.
3. Open Booked and press **Set me up**.

To build from source instead:
```bash
cd app && npm install && npm start      # run
npm run dist                             # build Booked.dmg into app/dist
```

## The app

| Page | What it does |
|---|---|
| **Booking studio** | Chat with Booked and get a daily briefing: replies waiting, follow-ups due, pitches to approve |
| **Pipeline** | Every show by stage: found → pitch drafted → approved → sent → followed up → replied → booked → recorded → live |
| **Shows** | Active shows that interview guests, with their latest episode, guest ratio and fit score |
| **Pitches** | Edit, improve, approve and send each pitch; every send asks you to confirm |
| **Inbox** | Host replies, with a drafted answer for each and booked/declined buttons |
| **Platforms** | MatchMaker.fm, PodMatch, Podcast Guests, Qwoted, Connectively and MentionMatch, with your profile text ready to paste |
| **Guest Brain** | Everything Booked knows about you; every pitch is built only from it |
| **Results** | Booked, recorded and live episodes, plus prep sheets, promo kits and your reply rate |
| **Connections** | Your sending email (password kept in the macOS keychain), practice mode and daily cap |

## Inside: the workspace (`~/Documents/Booked`)

Booked installs a Claude Code workspace that you own and can open in any editor:

- `CLAUDE.md`: the department's rules and index.
- `guide/questions.json`: the Booking Guide's 17 questions in 6 steps (setup, who you are, proof, story, audience, goals, voice and boundaries). Each question has a purpose, follow-ups, and the file it feeds.
- `guest/`: your Guest Brain (profile, proof ranked into tiers, story, audience, topics, goals, voice, boundaries, approved pitches).
- `.claude/commands/`: `/start /continue /done /find-shows /pitch /send /follow-ups /replies /platforms /form /guest-page /prep /promo /review`.
- `.claude/skills/`: booking-guide, show-finder, show-researcher, pitch-writing, subject-lines, quality-gate, form-filler, platform-profiles, reply-handler, follow-up, guest-page, interview-prep, promo-kit, weekly-review.
- `.claude/agents/`: show-researcher and pitch-critic (an adversarial gate that returns SEND, FIX or REJECT).
- `memory/`: `/continue` and `/done` keep a handover note and a bank of what works, so Booked learns which subject lines get replies.
- `engine.py`: show discovery (Apple Podcasts plus RSS), scoring, sending and reply detection. Python standard library only.

## The pitch rules

1. Use only facts from your Guest Brain. Nothing is invented.
2. Every line carries one exact number. Never "hundreds" or "several".
3. Lead with gains, never with what you spent.
4. The subject line uses your biggest number for that show's audience.
5. Open on a real recent episode and bridge it to you.
6. Nothing leaves without your yes.

MIT licensed.
