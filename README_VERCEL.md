# Vercel Deployment Guide for DreamStack

This project is optimized for deployment on Vercel while utilizing Firebase for its core data and intelligence nodes.

## Deployment Steps

1. **Connect Repository**: Import this project into your Vercel account.
2. **Framework Detection**: Vercel will automatically detect **Next.js**.
3. **Environment Variables**: Ensure you have the following keys configured in the Vercel Dashboard if you choose to move them from the hardcoded config:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`

## Technical Notes

- The build command is `npm run build`.
- The output directory is standard `.next`.
- Firebase Authentication and Firestore will continue to operate via the Firebase SDK using the configuration in `src/firebase/config.ts`.

Established by the DreamStack Architect Engine.