import React, { useEffect, useState, useMemo, useContext } from "react";
import { ThemeContext } from "../ThemeContext";
import {
  fetchSongs,
  fetchPlaylists,
  createPlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
  deletePlaylist,
} from "../api";
import SongCard from "../components/SongCard";
import PlaylistPanel from "../components/PlaylistPanel";
import Swal from "sweetalert2";

export default function HomePage() {
 const [search, setSearch] = useState("");
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [loading, setLoading] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    setLoading(true);
    const [s, p] = await Promise.all([fetchSongs(), fetchPlaylists()]);
    setSongs(s);
    setPlaylists(p);
    setLoading(false);
  }

  async function handleSearch(e) {
    e.preventDefault();
    setLoading(true);
    const s = await fetchSongs(search);
    setSongs(s);
    setLoading(false);
  }

  async function handleCreatePlaylist(e) {
    if(!newPlaylistName.trim()) {
      Swal.fire({
        icon: "error",  
        title: "ผิดพลาด",
        text: "กรุณาใส่ชื่อ playlist",
      });
    } 
    e.preventDefault();
    if (!newPlaylistName.trim()) return;
    const pl = await createPlaylist(newPlaylistName.trim());
    setPlaylists((prev) => [...prev, pl]);
    setNewPlaylistName("");
  }


  async function handleAddToPlaylistSelect(song, playlistId) {
    await addSongToPlaylist(playlistId, song.id);
    const p = await fetchPlaylists();
    setPlaylists(p);
  }

  async function handleRemoveSong(playlistId, songId) {
    await removeSongFromPlaylist(playlistId, songId);
    const p = await fetchPlaylists();
    setPlaylists(p);
  }

  async function handleDeletePlaylist(id) {
    if (!confirm("ลบ playlist ใช่หรือไม่?")) return;
    await deletePlaylist(id);
    const p = await fetchPlaylists();
    setPlaylists(p);
  }

  const songsMap = useMemo(() => {
    const m = {};
    songs.forEach((s) => (m[s.id] = s));
    // include songs from all-songs for mapping (in case playlist has ids not in current songs)
    return m;
  }, [songs]);

  return (
    <div className="min-h-screen p-6 bg-gray-100 text-gray-800 dark:bg-darkBg dark:text-gray-200 transition-all">
      <div className="max-w-6xl mx-auto grid grid-cols-4 gap-6">
        <div className="col-span-3">
          {/* <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Music Playlist App</h1>

            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded bg-darkCard dark:bg-darkHover text-gray-200 border dark:border-darkBorder border-gray-400 hover:opacity-80"
            >
              {theme === "dark" ? "🌞 Light Mode" : "🌙 Dark Mode"}
            </button>
          </div> */}

          <form onSubmit={handleSearch} className="flex gap-2 mb-4">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาเพลง / ศิลปิน / อัลบั้ม..."
              className="flex-1 p-2 border rounded dark:text-gray-500"
            />
            <button className="bg-blue-600 hover:bg-indigo-700 text-white px-4 rounded">
              ค้นหา
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white px-4 rounded"
            onClick={(e) => setSearch('')}
            >
              Reset
            </button>
          </form>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-semibold">ผลลัพธ์เพลง</div>
              <div className="text-sm text-gray-500">
                {loading ? "Loading..." : `${songs.length} เพลง`}
              </div>
            </div>

            <div className="space-y-2">
              {songs.map((song) => (
                <div key={song.id} className="flex gap-2 items-center">
                  <SongCard
                    song={song}
                    playlists={playlists}
                    onAddSelect={(songObj, playlistId) =>
                      handleAddToPlaylistSelect(songObj, playlistId)
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-1">
          <div className="sticky top-6">
            {/* Create Playlist Box */}
            <div
              className="
        bg-white dark:bg-darkCard
        border border-gray-200 dark:border-darkBorder
        p-4 rounded shadow-sm mb-4 
        transition-colors
      "
            >
              <form onSubmit={handleCreatePlaylist} className="space-y-3">
                <div className="font-semibold text-gray-800 dark:text-gray-100">
                  สร้าง Playlist ใหม่
                </div>

                <input
                  value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)}
                  className="
            w-full p-2 rounded
            bg-white dark:bg-darkHover
            border border-gray-300 dark:border-darkBorder
            text-gray-800 dark:text-gray-200
            placeholder-gray-400 dark:placeholder-gray-500
            transition-colors
          "
                  placeholder="ชื่อ playlist"
                />

                <button
                  className="
            w-full bg-blue-600 hover:bg-indigo-700
            text-white p-2 rounded transition
          "
                >
                  สร้าง
                </button>
              </form>
            </div>

            {/* Playlist List Panel */}
            <div
              className="
        bg-white dark:bg-darkCard
        border border-gray-200 dark:border-darkBorder
        p-4 rounded shadow-sm 
        transition-colors
      "
            >
              <div className="font-semibold mb-3 text-gray-800 dark:text-gray-100">
                Playlists
              </div>

              <PlaylistPanel
                playlists={playlists}
                songsMap={songsMap}
                // onAddToPlaylist={(playlistId, songId) =>
                //   addSongToPlaylist(playlistId, songId)
                // }
                onRemoveSong={handleRemoveSong}
                onDeletePlaylist={handleDeletePlaylist}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
