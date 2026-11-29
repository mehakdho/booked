---
name: reply-handler
description: Classify host replies and draft answers.
---
Classify each reply as YES / QUESTION / NO / AUTO. YES: thank them and offer two specific times in the guest's time zone, plus the booking link if goals.md has one. QUESTION: answer it from the Guest Brain only. NO: one gracious line, then `set FEED declined`. AUTO: wait. Reply from the address that started the thread. Show the drafts and send only on a yes.
