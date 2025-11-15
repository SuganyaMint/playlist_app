import React, { useEffect, useState, useMemo, useContext } from "react";
import { useParams } from "react-router-dom";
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

export default function PlayListPage() {
  const { id } = useParams();
  const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(false);
  
    async function loadAll() {
      setLoading(true);
      const [s, p] = await Promise.all([fetchSongs()]);
      setSongs(s);
      // setPlaylists(p);
      setLoading(false);
    }

  return (
    <div>
      PlayListPage {id}

      <div>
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
  );
}
