# Love Link - Private Couple Space

Love Link is a premium, emotionally-intelligent mobile application designed exclusively for couples. It provides a private cloud-themed sanctuary for sharing messages, capturing memories, and maintaining emotional connection.

## Features

- **Cloud-Theme UI**: Ultra-premium aesthetic with glassmorphism, soft gradients, and buttery-smooth animations.
- **Realtime Chat**: Instant messaging with typing indicators, reactions, and image sharing.
- **Shared Memories**: A timeline of your relationship's most precious moments with cloud-style card layouts.
- **AI Relationship Assistant**: Real Gemini-powered AI that provides date ideas, emotional support, and sweet prompts.
- **Emotional Retention**: Daily check-ins, relationship streaks, and "Thinking of you" nudges.
- **Private Spaces**: Secure, invitation-only spaces for each couple.

## Tech Stack

- **Frontend**: React Native, Expo, TypeScript, Expo Router, Reanimated, Skia.
- **Backend**: Firebase Auth, Firestore, Firebase Storage, Cloud Messaging.
- **State Management**: Zustand.
- **AI**: Google Gemini API.

## Project Structure

```text
src/
├── app/              # Expo Router screens (Tabs, Auth, Onboarding)
├── components/       # Reusable premium UI components
├── services/         # Firebase, AI, and Notification services
├── store/            # Zustand state management
├── theme/            # Design system and constants
└── types/            # TypeScript definitions
```

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Firebase**:
   Update `src/services/firebase.ts` with your Firebase project credentials.

3. **Configure AI**:
   Update `src/services/aiService.ts` with your Gemini API Key.

4. **Run the App**:
   ```bash
   npx expo start
   ```

## Design Philosophy

Love Link is built on the principle of "Minimal but Magical." Every interaction is designed to feel soft, warm, and intimate, avoiding the clutter of traditional social apps to focus entirely on the relationship.
