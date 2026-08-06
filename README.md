# Fitbro

A personal workout tracker: 5-day split, set-by-set logging, a quick-glance
progress grid, and bodyweight tracking. Backed by MongoDB so your data
persists on a real server instead of the browser.

## 1. Get a free MongoDB database

1. Go to https://www.mongodb.com/cloud/atlas/register and create a free account.
2. Create a free "M0" cluster (no credit card needed).
3. Under **Database Access**, add a database user with a username and password.
4. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) so your
   hosting provider can connect.
5. Click **Connect > Drivers**, copy the connection string. It looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/`

## 2. Configure the project

1. Copy `.env.example` to `.env`.
2. Paste your connection string into `MONGODB_URI`, filling in your username
   and password. Add a database name before the `?`, e.g. `/fitbro?retryWrites...`.

## 3. Run it locally

```bash
npm install
npm start
```

Visit `http://localhost:3000` in your browser.

## 4. Deploy it for free

Any Node-friendly free host works. Render is the simplest:

1. Push this folder to a GitHub repo.
2. Go to https://render.com, sign up, click **New > Web Service**, connect your repo.
3. Build command: `npm install`. Start command: `npm start`.
4. Under **Environment**, add a variable `MONGODB_URI` with your connection string.
5. Deploy. Render gives you a free `https://your-app.onrender.com` URL.

(Railway, Cyclic, and Fly.io work the same way: set the `MONGODB_URI`
environment variable and point the start command at `npm start`.)

## 5. Use it on your iPhone

Open your deployed URL in Safari, tap the Share icon, then **Add to Home
Screen**. It'll behave like a native app and your data will sync to MongoDB
so it survives even if you clear your browser or switch phones.

## Notes

- This is a single-user app by design — there's no login. Everyone who has
  the URL sees the same data. If you want it private, the easiest option is
  to not share the URL, or add basic auth in front of it.
- All workout plan content lives in the `PLAN` object near the top of the
  `<script>` in `public/index.html` — edit it directly to change exercises,
  sets, or add new days.
