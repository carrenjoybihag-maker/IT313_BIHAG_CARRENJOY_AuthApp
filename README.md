# IT313_Ontario_Francismie_AuthApp

A React Native Expo application for Laboratory 15: Campus Connect Accounts and Saved Events.

## Features

- Register and log in using Supabase Auth.
- Persistent login session using AsyncStorage.
- AuthContext with `getSession` and `onAuthStateChange`.
- Guarded navigation: Login/Register when signed out; Events/Saved/Profile tabs when signed in.
- Save and unsave events using Supabase.
- TanStack Query hooks with loading, error, empty states, and cache invalidation.
- Row Level Security (RLS) policies so each account can access only its own saved events.

## Requirements

- Node.js LTS and npm
- Expo Go on a phone, or an Android/iOS emulator
- A Supabase project

## 1. Install dependencies

Open this project folder in VS Code, then run:

```bash
npm install
```

## 2. Configure Supabase

1. Create or open your Supabase project.
2. Open **Project Settings → API**.
3. Copy the Project URL and the public/anon client key.
4. Copy `.env.example` and rename the copy to `.env`.
5. Put your own values in `.env`:

```env
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
EXPO_PUBLIC_SUPABASE_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

Do not add quotes around the values. Restart Expo after changing `.env`.

**Security:** Use only the public/anon client key in the mobile app. Never put the Supabase service-role/secret key in the app, `.env.example`, GitHub, or a recording. The real `.env` is ignored by Git.

## 3. Create the saved_events table and RLS policies

1. In Supabase, open **SQL Editor**.
2. Open `supabase/saved_events.sql` from this project.
3. Copy the SQL into the editor and run it.

The three policies use `auth.uid() = user_id`:
- SELECT: user can read only their own saved rows.
- INSERT: user can insert only rows belonging to their own user ID.
- DELETE: user can delete only their own saved rows.

RLS is enforced by the database, so a modified app or direct API request cannot read another user's saved events.

## 4. Run the app

```bash
npx expo start
```

Scan the QR code with Expo Go, or press `a` to open an Android emulator.

If you change `.env`, stop Expo and start it again. If the bundler has stale cache, run:

```bash
npx expo start -c
```

## 5. Test with two accounts

1. Register account A using a test email and password.
2. If email confirmation is enabled in Supabase, confirm the email before logging in.
3. Log in as account A and save one event.
4. Open the Saved tab and confirm the event appears.
5. Log out.
6. Register or log in as account B and save a different event.
7. Confirm account B sees only its own saved event.
8. Log out and log back in as account A. Confirm account A's saved list is unchanged.
9. Close and reopen the app to demonstrate session restoration.
10. Test an empty form and an incorrect password to show validation and error messages.

Use made-up test accounts. Do not show passwords, tokens, or API keys in your video.

## Project structure

```text
IT313_Ontario_Francismie_AuthApp/
├── App.tsx
├── app.json
├── package.json
├── .env.example
├── .gitignore
├── README.md
├── supabase/
│   └── saved_events.sql
└── src/
    ├── components/
    ├── context/
    ├── data/
    ├── hooks/
    ├── navigation/
    ├── screens/
    ├── services/
    └── types.ts
```

## Common problems

- **URL is undefined / Supabase not configured:** check that `.env` is in the project root and variable names start with `EXPO_PUBLIC_`; restart Expo.
- **Saved list is empty or a query returns an RLS error:** confirm the SQL ran and all three RLS policies exist.
- **Email confirmation is required:** confirm the test email, or adjust the confirmation setting in Supabase for your test project.
- **Wrong password:** use the correct test account credentials or reset the password.

## Notes

The event list is sample data stored in `src/data/events.ts`. Saved event IDs are stored in Supabase. The app uses a public client key only; database RLS protects each user's rows.
