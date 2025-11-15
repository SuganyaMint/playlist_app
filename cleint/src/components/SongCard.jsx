import React, { useState } from "react";

export default function SongCard({ song, playlists, onAddSelect }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="
  flex gap-4 items-center 
  bg-white dark:bg-darkCard 
  hover:bg-gray-100 dark:hover:bg-darkHover
  p-3 rounded transition-colors duration-200 
  relative w-full
">

      <img
        src={song.image}
        alt={song.title}
        className="w-16 h-16 rounded-md object-cover"
      />

      <div className="flex-1">
        <div className="font-semibold text-black dark:text-white">
          {song.title}
        </div>
        <div className="text-sm text-gray-400">
          {song.artist} • {song.album}
        </div>
      </div>

      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
      >
        Add ▼
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-14 bg-darkCard border border-darkBorder rounded shadow-lg w-44 z-50">
          {playlists.length === 0 ? (
            <div className="px-3 py-2 text-gray-400 text-sm">ไม่มี playlist</div>
          ) : (
            playlists.map((pl) => (
              <div
                key={pl.id}
                onClick={() => {
                  onAddSelect(song, pl.id);
                  setOpen(false);
                }}
                className="px-3 py-2 text-gray-200 hover:bg-darkHover cursor-pointer"
              >
                {pl.name}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
