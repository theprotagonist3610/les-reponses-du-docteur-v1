# Les Réponses du Docteur

Site interactif de storytelling pour un sandwich shop. Les utilisateurs découvrent des histoires (BD), répondent à des questions et consultent les réponses du Docteur.

## Stack technique

- **React 19** + **Vite**
- **Tailwind CSS v4** (CSS-first config, dark mode)
- **Framer Motion** (animations, transitions spring, layout)
- **Zustand** (state management)
- **Supabase** (backend, auth, base de données)
- **React Router** (routing SPA)
- **React Helmet Async** (SEO)
- **Lucide React** (icônes)

## Pages

| Route | Page |
|---|---|
| `/` | Feed — fil d'actualité avec contextes, questions & commentaires |
| `/themes` | Exploration des thématiques |
| `/poser-une-question` | Poser une question au Docteur |
| `/histoire/:slug` | Lecture d'une histoire |
| `/question/:slug` | Détail d'une question |
| `/reponse/:slug` | Résultats / réponse du Docteur |
| `/admin/*` | Back-office admin |

## Installation

```bash
npm install --legacy-peer-deps
npm run dev
```

## Variables d'environnement

Créer un fichier `.env` à la racine :

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```
