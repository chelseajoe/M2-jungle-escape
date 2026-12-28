# Jungle Escape v2 (Unit 8 Part B)

A split-screen vocabulary race for up to 4 teams. Each team guides its explorer along its own jungle trail on the big screen: over the river on stepping stones, past the temple ruins, through the jungle night, and out of the EXIT gate. One phone per team: students read the question on the board and tap 1, 2, 3 or 4 on the phone, then pass the phone to the next teammate.

Words: memory, crazy, special, awful, pleasant, strange, dangerous, lucky, quick, go out, plus the time words (before, after, as soon as, since, whenever, while) and giving advice (could, should, have to).

## Files

| File | What it is |
|---|---|
| `index.html` | The game for the big screen |
| `phone.html` | The team phone page (students open it from the QR code) |
| `firebase-config.js` | Your Firebase settings (already filled in, same project as Everest Race) |
| `shared.js`, `art.js` | Game code and drawings |
| `database.rules.json` | Security rules for Firebase |

## 1. Firebase (one time, about 2 minutes)

The game uses the same Firebase project as Everest Race (**game-backend-987ae**), but its own folder, `jungleEscape`, so the two games never mix. `firebase-config.js` is already filled in: don’t change it.

1. Open the Firebase console → project **game-backend-987ae** → **Realtime Database** → **Rules** tab.
2. Add the `jungleEscape` block next to your `everestRace` block, then click **Publish**. Your rules should look like `database.rules.json`.
   - **Careful:** if your rules have blocks for other games too, keep them. Only add the `jungleEscape` part; don’t paste over everything.
3. **Authentication → Sign-in method:** Anonymous should already be **Enabled** (from Everest Race).
4. **Authentication → Settings → Authorized domains:** `chelseajoe.github.io` should already be there (from Everest Race). If not, add it.

### Where the data goes

Only inside `jungleEscape/games/<4-digit code>`. Each board gets a new code. When the board page closes, its game is deleted. Anything older than 6 hours is deleted the next time a game opens.

## 2. GitHub Pages

1. Open your repository **M2-jungle-escape** and upload **all** the files from this zip to the top of the repository (the files, not a folder). If old files are there, replace them.
2. Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
3. Wait 1–2 minutes, then open **https://chelseajoe.github.io/M2-jungle-escape/** and press Ctrl+F5 (or Cmd+Shift+R) to load the new version.

### Check it works

The main menu’s **Team phones** panel should show a QR code and a 4-number code. Scan it with one phone: the phone should join a team, and the board should show it in the list.

If the panel says **Phones can’t connect**:
- The `jungleEscape` rules block is missing or not published (step 1.2). This is the most common reason.
- Anonymous sign-in is off (step 1.3), or the domain is not authorized (step 1.4).
- Open the board, press F12 → Console, and look for a red Firebase message: “permission denied” means rules, “auth/…” means sign-in or domain.

## 3. In class

1. Open the game on the board. The main menu shows a **QR code**, a **4-number code**, and the **Team phones** panel.
2. One student per team scans the QR code. Phones get a team colour automatically, first come first served (Parrot red, Butterfly blue, Frog green, Tiger orange).
3. Choose the number of teams and steps, then press **Start the race!**
4. **End game** (top right) stops the race any time. The ending screen has **Play next round** and **Main menu**.

### Items (open the ? chests on the trail)

| Item | What it does |
|---|---|
| Vines | Cover another team’s question for 6 seconds |
| Quicksand | Another team’s buttons get stuck for 5 seconds |
| Crocodile | Another team goes back 1 step |
| Lucky clover | Blocks the next attack on your team |
| Vine swing | Your team swings forward 1 step |
| Monkey (v2) | Steals another team’s item for your team |

### Testing

**Test with computer teams** works with no phones. **Debug test with my phone** turns on when one phone connects. **Phone preview** shows every phone screen without connecting anything.

## New in v2: five twists

Turn each one on or off on the main menu.

| Twist | What happens |
|---|---|
| Danger river | On the river stones, a wrong answer means splash! You wash back to the start of the river (a lucky clover saves you). |
| Choose your path | At the temple each team picks: Short path (jump 3 steps now, only hard questions, wrong = back 2) or Long path (easy questions, wrong = back 1). |
| Quick bonus | A right answer in time moves you 2 steps. Choose Off, 5, 8, 10, 15 or 20 seconds on the menu (10 is the default). A yellow bar shows the time. |
| Monkey thief | A new item: steal another team’s item for yourself. |
| Crocodile chase | A croc follows every team and gets faster as the race heats up. If it catches you, you go back 1 step. |
