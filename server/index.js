const express = require('express');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');
const bodyParser = require('body-parser');
const { nanoid } = require('nanoid');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

const DATA_DIR = path.join(__dirname);
const SONGS_FILE = path.join(DATA_DIR, 'songs.json');
const PLAYLISTS_FILE = path.join(DATA_DIR, 'playlists.json');

async function readJSON(file) {
  try {
    const str = await fs.readFile(file, 'utf8');
    return JSON.parse(str);
  } catch (err) {
    return [];
  }
}

async function writeJSON(file, data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2), 'utf8');
}

// GET /songs?search=...
app.get('/songs', async (req, res) => {
  const q = (req.query.search || '').toLowerCase().trim();
  const songs = await readJSON(SONGS_FILE);
  if (!q) return res.json(songs);
  const filtered = songs.filter(s =>
    s.title.toLowerCase().includes(q) ||
    s.artist.toLowerCase().includes(q) ||
    s.album.toLowerCase().includes(q)
  );
  res.json(filtered);
});

// GET /playlists
app.get('/playlists', async (req, res) => {
  const lists = await readJSON(PLAYLISTS_FILE);
  res.json(lists);
});

// POST /playlists { name }
app.post('/playlists', async (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ error: 'ชื่อ playlist ต้องไม่ว่าง' });
  const lists = await readJSON(PLAYLISTS_FILE);
  const newList = { id: nanoid(8), name: name.trim(), songs: [] };
  lists.push(newList);
  await writeJSON(PLAYLISTS_FILE, lists);
  res.json(newList);
});

// POST /playlists/:id/songs { songId }
app.post('/playlists/:id/songs', async (req, res) => {
  const { id } = req.params;
  const { songId } = req.body;
  const lists = await readJSON(PLAYLISTS_FILE);
  const songs = await readJSON(SONGS_FILE);
  const list = lists.find(l => l.id === id);
  if (!list) return res.status(404).json({ error: 'ไม่พบ playlist' });
  const song = songs.find(s => s.id === songId);
  if (!song) return res.status(404).json({ error: 'ไม่พบเพลง' });
  if (!list.songs.includes(songId)) {
    list.songs.push(songId);
    await writeJSON(PLAYLISTS_FILE, lists);
  }
  res.json(list);
});

// DELETE /playlists/:id/songs/:songId
app.delete('/playlists/:id/songs/:songId', async (req, res) => {
  const { id, songId } = req.params;
  const lists = await readJSON(PLAYLISTS_FILE);
  const list = lists.find(l => l.id === id);
  if (!list) return res.status(404).json({ error: 'ไม่พบ playlist' });
  list.songs = list.songs.filter(s => s !== songId);
  await writeJSON(PLAYLISTS_FILE, lists);
  res.json(list);
});

// DELETE /playlists/:id
app.delete('/playlists/:id', async (req, res) => {
  const { id } = req.params;
  let lists = await readJSON(PLAYLISTS_FILE);
  lists = lists.filter(l => l.id !== id);
  await writeJSON(PLAYLISTS_FILE, lists);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
