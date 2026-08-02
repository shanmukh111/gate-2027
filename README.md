# GATE CS 2027 — Runway

A 27-week study plan and progress tracker for GATE Computer Science 2027, built to run
as a static site with Google sign-in. Tick a topic on your phone at 6 AM, see it ticked
on your laptop that night.

Static HTML, CSS and JavaScript. No build step, no framework, no server of your own.

---

## Run it right now, without Firebase

The site works before you set anything up — it just stores progress in the browser
you're using and shows a banner saying so.

```bash
cd gate-tracker
python3 -m http.server 8000
```

Open `http://localhost:8000`.

**Do not open `index.html` by double-clicking it.** The app uses ES modules, which
browsers refuse to load over `file://`. It has to be served over http, even locally.
That one gotcha accounts for most "it's blank and the console says CORS" reports.

---

## Turn on Google sign-in

About fifteen minutes, all free tier.

### 1. Create the Firebase project

1. Go to <https://console.firebase.google.com> and click **Add project**.
2. Name it anything (`gate-2027` works). Analytics is optional — skip it.
3. Once created, click the **web icon** (`</>`) to register a web app. Nickname it, and
   **don't** tick Firebase Hosting unless you want to host there.
4. You'll be shown a `firebaseConfig` object. Copy those values into
   `firebase-config.js`, replacing the placeholders.

Those keys are not secrets. Every Firebase web app ships them in plain sight; the
security rules are what protect your data. It's fine to commit the file.

### 2. Enable Google sign-in

**Authentication → Get started → Sign-in method → Google → Enable.** Pick a support
email, save.

### 3. Create the database

**Firestore Database → Create database.** Choose a region near you — `asia-south1`
(Mumbai) is the closest for India. Start in production mode; the rules come next.

### 4. Publish the rules

**Firestore Database → Rules.** Delete what's there, paste the contents of
`firestore.rules`, click **Publish**.

### 5. Allow your domain

**Authentication → Settings → Authorized domains.** `localhost` is already listed. Add
whatever domain you deploy to, e.g. `yourname.github.io`. Sign-in fails with
`auth/unauthorized-domain` until you do this — the app will tell you so on screen.

Reload, and the sign-in screen appears.

---

## Deploy

### GitHub Pages

```bash
git init
git add .
git commit -m "GATE 2027 tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gate-2027.git
git push -u origin main
```

Then **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**. Live at
`https://YOUR_USERNAME.github.io/gate-2027/` in a minute or two. Add that domain to
Firebase authorized domains (step 5 above).

### Vercel

`npx vercel` from this folder, accept the defaults. It detects a static site. Add the
`.vercel.app` domain to Firebase authorized domains.

Either way, add it to your phone's home screen — it opens like an app.

---

## Files

| File | What it is |
|---|---|
| `index.html` | Markup and all the styling |
| `app.js` | Auth, sync, rendering, event handling |
| `data.js` | The syllabus, the 27-week plan, the resource links |
| `firebase-config.js` | Your project keys — the only file you must edit |
| `firestore.rules` | Security rules to paste into the console |

## Changing the plan

Everything lives in `data.js` and the app re-reads it on load.

- **Move a topic to a different week** — cut its id out of one week's `topics` array and
  paste it into another. Ids are the short strings like `os2` or `alg6`.
- **Add or edit subtopics** — the `sub` array on each topic.
- **Add a resource** — push onto a section's `res` array:
  `{k:'Video', t:'label shown', u:'https://…'}`. The `k` value renders as the little tag;
  `PYQ` and `TUF+` get their own colour.
- **Change the study hours** — the `h` on each topic feeds the progress bars and the bar
  heights on the 27-week rail.
- **Shift the whole plan** — `W1` is the Monday the plan starts, `EXAM` is the date the
  countdown targets. If the CS paper turns out to be on 13 or 20 February, change `EXAM`
  and you gain the extra weeks.

Progress is keyed on those topic ids, so renaming a topic is safe; changing its **id**
will orphan whatever you'd already ticked for it.

## If something breaks

| Symptom | Cause |
|---|---|
| Blank page, CORS error in console | Opened over `file://`. Serve it over http. |
| `auth/unauthorized-domain` | Domain not added under Authentication → Settings. |
| `auth/operation-not-allowed` | Google provider not enabled. |
| Sign-in works, progress never loads | Firestore database not created, or rules not published. |
| Popup closes instantly | Browser blocking popups — allow them for this site. |

Export from the account bar writes a JSON file of everything you've ticked. Worth doing
once a month regardless of which mode you're in.
