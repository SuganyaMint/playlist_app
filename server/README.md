Backend (Node.js + Express)

Install:
  cd backend
  npm install

Run:
  npm run dev   # requires nodemon, or
  npm start

API:
  GET  /songs?search=...
  GET  /playlists
  POST /playlists        { name }
  POST /playlists/:id/songs  { songId }
  DELETE /playlists/:id/songs/:songId
  DELETE /playlists/:id
