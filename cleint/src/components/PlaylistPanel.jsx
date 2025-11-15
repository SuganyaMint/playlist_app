import React from 'react';
import { XMarkIcon , TrashIcon  } from "@heroicons/react/24/solid";
// import { Link } from 'react-router-dom';

export default function PlaylistPanel({ playlists, songsMap, onRemoveSong, onDeletePlaylist }) {
return (
  <div className="space-y-4">
    {playlists.map(pl => (
      <div
        key={pl.id}
        className="
          bg-white dark:bg-darkCard 
          border border-gray-200 dark:border-darkBorder
          p-3 rounded shadow-sm transition-colors
        "
      >
        <div className="flex justify-between items-center">
          <div className="font-semibold text-gray-800 dark:text-gray-100">
            {/* <Link to={`/playlist/${pl.id}`}> {pl.name}</Link> */}
          {pl.name}
          </div>
          <div className="flex gap-2 items-center">
            <button
              onClick={() => onDeletePlaylist(pl.id)}
              className="p-1 rounded-full hover:bg-red-100 dark:hover:bg-red-900 transition"
            >
              
                <TrashIcon className="w-5 h-5 text-red-600 dark:text-red-400" />
            </button>
          </div>
        </div>

        <div className="mt-3 space-y-2">
          {pl.songs.length === 0 && (
            <div className="text-sm text-gray-500 dark:text-gray-400">
              ยังไม่มีเพลง
            </div>
          )}

          {pl.songs.map(sid => {
            const song = songsMap[sid];
            if (!song) return null;

            return (
              <div
                key={sid}
                className="
                  flex items-center gap-3 
                  bg-gray-100 dark:bg-darkHover
                  p-2 rounded transition-colors
                "
              >
                <img
                  src={song.image}
                  alt={song.title}
                  className="w-12 h-12 rounded object-cover"
                />
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-800 dark:text-gray-100">
                    {song.title}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {song.artist}
                  </div>
                </div>
                <button
  onClick={() => onRemoveSong(pl.id, sid)}
  className="p-1 rounded-full hover:bg-red-100 dark:hover:bg-red-900 transition"
>
  <XMarkIcon className="w-5 h-5 text-red-600 dark:text-red-400" />
</button>
              </div>
            );
          })}
        </div>
      </div>
    ))}
  </div>
);

}
