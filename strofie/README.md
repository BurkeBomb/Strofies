
# Strofie — Afrikaanse PoemHunter‑styl MVP

Next.js + TypeScript + Tailwind + Firebase Auth + Firestore (submissions queue).

## Gebruik
```bash
npm i
npm run dev
# http://localhost:3000
```

### Omgewing
Maak `.env.local` (sien `.env.example`) en vul jou Firebase Web App sleutels.
Vir die server API gebruik `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` (met \n ingesluit).

### Firestore Rules (skets)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isSignedIn() { return request.auth != null; }
    function isModerator() { return request.auth.token.role == 'moderator'; }

    match /submissions/{id} {
      allow create: if isSignedIn();
      allow read: if isSignedIn() || isModerator();
      allow update, delete: if isModerator();
    }

    match /poems/{id} {
      allow read: if true;
      allow create, update, delete: if isModerator();
    }
  }
}
```

### Moderasie-vloei
1) Gebruiker dien in → `/api/submit` skryf na `submissions` met `status: 'pending'`  
2) Moderator keur en skuif na `poems` (v1 via Console; v2: /admin UI)

### Padkaart
- /admin paneel (approve/reject)
- Algolia/Meilisearch vir facet-soek
- Klank-oplaai (voordrag)
