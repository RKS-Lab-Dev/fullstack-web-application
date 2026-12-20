# CyberLab Frontend

Interface web de la plateforme CyberLab, construite avec React, TypeScript, React Router et Tailwind CSS.

## Technologies

- React
- TypeScript
- React Router
- Vite
- Tailwind CSS

## Fonctionnalités actuelles

- Dashboard de cybersécurité
- Navigation entre les pages
- Interface SOC (démonstration)
- Espace Pentest (démonstration)
- Gestion des vulnérabilités (structure initiale)
- Espace Rapports (structure initiale)

> Les indicateurs et événements affichés sont fictifs. Aucun système réel de surveillance ou de test de sécurité n'est encore connecté.

## Installation

```powershell
npm install
```

## Développement

```powershell
npm run dev
```

Application disponible sur http://localhost:5173.

## Vérification TypeScript

```powershell
npm run typecheck
```

## Build de production

```powershell
npm run build
```

## Structure

```text
frontend/
├── app/
│   ├── routes/
│   ├── root.tsx
│   ├── routes.ts
│   └── app.css
├── public/
├── package.json
└── vite.config.ts
```

## Statut

Projet en développement.
Version initiale : 0.1.0.
