# Campus Workspace

A private academic workspace built with React, Vite, Firebase Authentication and Cloud Firestore.

## Features
- Responsive Home, Login, Register, Dashboard and Notes pages
- Institutional email registration (`@ac.bd`, including subdomains)
- Email verification required before private workspace access
- Firebase auth session persistence
- Protected dashboard and notes routes
- Firestore CRUD for personal notes
- User ownership enforced by Firestore security rules
- Reusable ShadCN-style Button, Card and Input components

## Setup
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and fill in your Firebase Web App values.
5. In Firebase Console, enable Authentication > Email/Password.
6. Create Cloud Firestore database.
7. Publish the contents of `firestore.rules` in Firestore > Rules.
8. Run `npm run dev`.

## Environment variables
`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, and `VITE_FIREBASE_APP_ID`.

Never commit `.env`. It is excluded by `.gitignore`.

## Build
Run `npm run build`. The production output is generated in `dist`.

## Firestore data model
Exactly one collection is used: `notes`.

Each note has:
- `title`: string
- `content`: string
- `userId`: Firebase Authentication UID
- `createdAt`: Firestore Timestamp

## Important
The Firebase client configuration is not a password. Firestore security rules enforce verified institutional email and document ownership. Do not make the database publicly readable or writable.
