# watchlist-clean

## Descrizione del progetto

watchlist-clean è un progetto full-stack sviluppato come esercitazione didattica.
L’applicazione consente a un utente autenticato di gestire una watchlist personale
di film e serie TV.

Il progetto ha come obiettivo principale la realizzazione di un flusso completo
CRUD con autenticazione a sessione, mantenendo una chiara separazione tra frontend
e backend.

---

## Tecnologie utilizzate

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite
- express-session

### Frontend
- React
- TypeScript
- Vite
- Fetch API

---

## Funzionalità implementate

### Autenticazione
- Registrazione utente
- Login con sessione
- Logout
- Protezione delle rotte backend

### Watchlist
- Creazione di un item (film o serie)
- Visualizzazione della lista personale
- Aggiornamento di rating e note
- Eliminazione di un item

Ogni utente può accedere esclusivamente ai propri elementi.

---

## Struttura del progetto

watchlist-clean/
- backend/
  - prisma/
    - schema.prisma
    - migrations/
  - src/
    - app.ts
    - server.ts
    - prisma.ts
    - routes/
      - auth.routes.ts
      - user.routes.ts
      - watchlist.routes.ts
    - types/
      - session.d.ts
- frontend/
  - src/
    - App.tsx
    - api.ts
    - components/
      - WatchItemRow.tsx
    - types.ts
- README.md

---

## Avvio del progetto (locale)

### Backend

cd backend  
npm install  
npx prisma generate  
npx prisma migrate dev  
npm run dev  

Il backend è disponibile su:
http://localhost:3000

---

### Frontend

cd frontend  
npm install  
npm run dev  

Il frontend è disponibile su:
http://localhost:5173

---

## Note

- Il database SQLite è locale e non versionato
- Le sessioni sono gestite lato server
- Il frontend comunica con il backend tramite Fetch API
- Il progetto rappresenta una base stabile e coerente con la traccia didattica

---

## Stato del progetto

Il progetto è funzionante, strutturato e pronto per la valutazione didattica.
