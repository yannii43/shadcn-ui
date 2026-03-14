# Plan de développement - Application de gestion de présence

## Structure des fichiers à créer/modifier (8 fichiers max)

### 1. Configuration et types
- `src/types/index.ts` - Types TypeScript (User, Role, Session, etc.)
- `.env.example` - Variables d'environnement exemple

### 2. API et authentification  
- `src/lib/api.ts` - Client API avec axios et intercepteurs
- `src/contexts/AuthContext.tsx` - Context d'authentification

### 3. Composants de base
- `src/components/ProtectedRoute.tsx` - Guards de routes par rôle
- `src/components/Layout.tsx` - Layout principal avec navigation

### 4. Pages principales
- `src/pages/Login.tsx` - Page de connexion
- `src/App.tsx` - Routes et structure principale (modification)

## Fonctionnalités MVP
1. ✅ Authentification (login/register/logout)
2. ✅ Routes protégées par rôle
3. ✅ Dashboard basique pour chaque rôle
4. ✅ Flux QR + reconnaissance faciale étudiant
5. ✅ Interface mobile-first responsive

## Routes à implémenter
- `/login`, `/register` - Auth
- `/admin/*` - Dashboards admin
- `/prof/*` - Dashboards professeur  
- `/student/*` - Interface étudiant avec scan QR/face
- `/tablet` - Affichage salle
- `/dev/screens` - Liste des écrans (dev)