import React, { useState } from "react";

function SongItem({ song, songId, deleteSong, toggleFavorite, isFavorites }) {
  const [loadingFav, setLoadingFav] = useState(false);
  const [loadingRemove, setLoadingRemove] = useState(false);

  const handleFavorite = async () => {
    setLoadingFav(true);
    await toggleFavorite(songId);
    setLoadingFav(false);
  };

  const handleRemove = async () => {
    setLoadingRemove(true);
    if (isFavorites) {
      await toggleFavorite(songId); // Remove from favorites
    } else {
      await deleteSong(songId); // Remove completely
    }
    setLoadingRemove(false);
  };

  return (
    <div className="song-item">
      <div>
        <strong>{song.title}</strong> – {song.artist}
        {song.favorite && (
          <span style={{ color: "#ffc107", marginLeft: "8px" }}>⭐</span>
        )}
        {song.link && (
          <a
            href={song.link}
            target="_blank"
            rel="noreferrer"
            style={{ marginLeft: "10px" }}
          >
            ▶ Play
          </a>
        )}
      </div>

      <div>
        <button
          onClick={handleFavorite}
          disabled={loadingFav || loadingRemove}
          style={{
            marginRight: "10px",
            background: song.favorite ? "#ffc107" : "#e0e0e0",
            color: "#000",
            cursor: loadingFav ? "not-allowed" : "pointer",
          }}
        >
          {loadingFav ? "..." : song.favorite ? "Unfavorite" : "Favorite"}
        </button>

        <button
          onClick={handleRemove}
          disabled={loadingFav || loadingRemove}
          style={{
            cursor: loadingRemove ? "not-allowed" : "pointer",
          }}
        >
          {loadingRemove
            ? "..."
            : isFavorites
            ? "Remove from Favorites"
            : "Remove"}
        </button>
      </div>
    </div>
  );
}

export default SongItem;
