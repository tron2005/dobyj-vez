# What’s new

Czech version with older releases: [CHANGELOG.md](CHANGELOG.md).

## 2.8.0 — 24 Dec 2026

- **Every attack now ends on its own.** When the fleet spends over a minute on one floor (over two minutes with a guard ship), the crews get tired and morale drops faster and faster. A countdown shows under morale for the last 20 seconds before that. Until now an attack could hang on one floor forever.
- **What stopped you.** The window after an attack says whether lost ships, tired crews or the guard ship stopped the fleet, and how much health the floor had left. Below that it suggests what to buy for crystals, and you can buy it right there. On phones the shop at the bottom folds down to its tabs so the window fits.
- **End attack** is now in the pause (the button at the top), not deep in Options. Confirm with a second tap.
- **Retuned difficulty.** All ten sectors can be conquered step by step. Each one starts just as easy and the tower only toughens faster, with the full difference on floor 25. Guard ships are weaker. New tower abilities arrive on floors 3, 6, 11, 14, 17, 22, 27 and 32, so they no longer meet a guard ship.
- The **Orbital strike** takes a percentage of the health the floor has left, not of its full health. Before, it could almost take the tower on its own.
- Weapons research and Tough alloys now multiply by 10% with every level, so they stay worthwhile in higher sectors. Command restores morale more slowly (+0.3 per second per level, was +0.5).
- When you open a new sector, the game sets it for your next attack. You can change that in the window after the attack or in Options.
- An attack in progress moves to the new rules, and the floor and the guard ship keep the same share of health. Records, crystals and upgrades don’t change.
- Small things: the top bar no longer wraps with large numbers, and the sector picker fits even with all ten sectors.

## 2.7.1 — 24 Dec 2026

- **The screen stays on during an attack.** You can turn this off in Options under Game, in the row Keep the screen on. While paused, with a window open and after the attack, the screen turns off as usual, so the battery isn’t drained for nothing.
- The option only shows in browsers that support it.

## 2.7.0 — 24 Dec 2026

- **Progress backups.** Options has a new Progress backups window in the Account section. It shows your progress now at the top and older versions below: the backup on this device and the backups in your account, each with when it was saved, your record and your crystals.
- Restore a backup with the Restore button and confirm with a second tap. Your current progress is kept as a backup, so you can go back to it. If you’re signed in, the restored progress is saved to your account too, so your other devices get it.
- The game backs up by itself: in your account about every 6 hours and always before your account progress is replaced, on this device whenever it loads progress from your account.
- Restoring a backup changes only your progress. Look, sound, vibration, controls and language stay as you have them now. You don’t get daily supplies or the reward for time away again. Empty backups and backups the same as your current progress aren’t shown.

## 2.6.1 — 24 Dec 2026

- Fix: after signing in from the opening guide, the “Sign in with Google” button stayed visible, so it looked as if sign-in had failed. Now it disappears and the guide says which account is connected. The battlefield briefly shows “Signed in”.
- The “Already playing on another device?” hint sits right above the guide’s buttons, so it shows without scrolling.
- If your account only holds empty progress (guide never closed, or at most floor 1 with nothing bought), a device with real progress replaces it without asking. The empty progress is kept as a backup.
- Hidden parts of the screen now always stay hidden, even when their style sets a different display.

## 2.6.0 — 24 Dec 2026

- **Progress in your Google account.** Options has a new Account section. Sign in with Google and your progress is saved to your account, so you can play on your phone and computer with the same progress. The account is optional; without it the game works as before.
- The game saves to your account as you play (about every 30 s) and when you close it. When it starts, it checks your account for newer progress from another device and takes it over.
- If you played on two devices separately (for example offline), the game asks which progress to keep. It shows the record and crystals of both and recommends the one with more progress. The other one is kept as a backup.
- On a new device, the opening guide already offers to sign in (“Already playing on another device?”).
- Without internet you keep playing; progress is saved to your account once you’re online.
- In Options you can sign out or delete your account together with its progress. The privacy policy link is there too.
- Fix: the reward for time the game was closed now also counts after the app was fully closed (before, only when returning from the background). It shows after What’s new.

## 2.5.0 — 24 Dec 2026

- The game now speaks **English**. Switch the language at the top of Options (the Language · Jazyk row) or right in the guide. The game remembers it.
- New players get the language of their phone: Czech (also for Slovak), otherwise English. Existing players stay in Czech.
- Numbers follow the language (1,234 and 12k in English).
- All game texts live in one dictionary per language, so more languages can be added without touching the game.
- Ship numbers at the Base wrap on narrow phones instead of overflowing.

## 2.4.0 — 24 Dec 2026

- Game speed is now earned. At the Base, under Upgrades, there’s **Time warp**: the first level for 25 crystals gives 2×, then 3×, 4× and 5×. Switch the speed with the button at the top right; the game remembers it.
- **Daily supplies:** every day you open the game, a supply ship brings crystals. The reward grows over seven days and day seven is the biggest. Missing a day costs nothing. The higher your record, the more crystals.
- In the Workshop you can buy one level, ten levels or as many as your credits allow (Max).
- The guard ship now says that the tower takes weaker hits while it flies.
- Small fixes: no away reward before a new player closes the guide, a shorter progress code, a steadier “Really?” button for ending an attack.
