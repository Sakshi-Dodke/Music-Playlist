import React, { useState, useEffect } from "react";
import AddSongForm from "./components/AddSongForm";
import Playlist from "./components/Playlist";
import "./App.css";

// Your deployed API URL
const API_URL = "https://ajkepzzoje.execute-api.us-east-1.amazonaws.com/dev/songs";

function App() {
  const [songs, setSongs] = useState([]);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [loading, setLoading] = useState(true);

  // Initial fetch from DynamoDB
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();

        if (Array.isArray(data)) setSongs(data);
        else if (data.Items && Array.isArray(data.Items)) setSongs(data.Items);
        else setSongs([]);
      } catch (err) {
        console.error("Error fetching songs:", err);
        setSongs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  // Add song → save to DynamoDB
  const addSong = async (song) => {
    const newSong = { ...song, favorite: false, id: Date.now().toString() };

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSong),
      });

      if (!res.ok) console.error("POST failed:", await res.text());
      setSongs((prev) => [...prev, newSong]);
    } catch (err) {
      console.error("Error adding song:", err);
      setSongs((prev) => [...prev, newSong]);
    }
  };

  // Remove song locally
  const removeSong = (id) => {
    setSongs((prev) => prev.filter((song) => song.id !== id));
  };

  // Toggle favorite locally
  const toggleFavorite = (id) => {
    setSongs((prev) =>
      prev.map((song) =>
        song.id === id ? { ...song, favorite: !song.favorite } : song
      )
    );
  };

  const sortedSongs = [...songs].sort((a, b) => b.favorite - a.favorite);

  const reorderSongs = (startIndex, endIndex) => {
    const newSongs = Array.from(songs);
    const [removed] = newSongs.splice(startIndex, 1);
    newSongs.splice(endIndex, 0, removed);
    setSongs(newSongs);
  };

  if (loading)
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  return (
    <div className="app">
      <h1>🎶 Music Playlist Organizer</h1>

      <AddSongForm addSong={addSong} />

      <button
        className="playlist-btn"
        onClick={() => {
          setShowPlaylist(!showPlaylist);
          setShowFavorites(false);
        }}
      >
        {showPlaylist ? "Hide Playlist" : "My Playlist"}
      </button>

      <button
        className="playlist-btn"
        onClick={() => {
          setShowFavorites(!showFavorites);
          setShowPlaylist(false);
        }}
      >
        {showFavorites ? "Hide Favorites" : "My Favorites"}
      </button>

      {showPlaylist && (
        <Playlist
          title="My Playlist"
          songs={sortedSongs}
          deleteSong={removeSong}
          reorderSongs={reorderSongs}
          toggleFavorite={toggleFavorite}
          isFavorites={false}
        />
      )}

      {showFavorites && (
        <Playlist
          title="My Favorites"
          songs={sortedSongs.filter((s) => s.favorite)}
          deleteSong={removeSong}
          reorderSongs={reorderSongs}
          toggleFavorite={toggleFavorite}
          isFavorites={true}
        />
      )}
    </div>
  );
}

export default App;
