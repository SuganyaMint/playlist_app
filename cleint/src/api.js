export const BASE_URL = 'http://localhost:4000';

export async function fetchSongs(search='') {
  const q = encodeURIComponent(search || '');
  const res = await fetch(`${BASE_URL}/songs?search=${q}`);
  return res.json();
}

export async function fetchPlaylists() {
  const res = await fetch(`${BASE_URL}/playlists`);
  return res.json();
}

export async function createPlaylist(name) {
  const res = await fetch(`${BASE_URL}/playlists`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });
  return res.json();
}

export async function addSongToPlaylist(playlistId, songId) {
  const res = await fetch(`${BASE_URL}/playlists/${playlistId}/songs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ songId })
  });
  return res.json();
}

export async function removeSongFromPlaylist(playlistId, songId) {
  const res = await fetch(`${BASE_URL}/playlists/${playlistId}/songs/${songId}`, {
    method: 'DELETE'
  });
  return res.json();
}

export async function deletePlaylist(playlistId) {
  const res = await fetch(`${BASE_URL}/playlists/${playlistId}`, {
    method: 'DELETE'
  });
  return res.json();
}
