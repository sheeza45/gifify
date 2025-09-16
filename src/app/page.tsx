"use client";

import { useState } from "react";
import GifCard from "@/components/GifCard";

export default function Home() {
  const [query, setQuery] = useState("");
  const [gifs, setGifs] = useState<any[]>([]);

  const searchGifs = async () => {
    if (!query) return;
    const apiKey = "dc6zaTOxFJmzC"; // Public beta key from Giphy
    const res = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${query}&limit=12`
    );
    const data = await res.json();
    setGifs(data.data);
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">🎬 GIF Search App</h1>

      {/* Search Bar */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search GIFs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="px-4 py-2 w-72 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={searchGifs}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
        >
          Search
        </button>
      </div>

      {/* GIF Results */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {gifs.map((gif) => (
          <GifCard key={gif.id} url={gif.images.fixed_height.url} title={gif.title} />
        ))}
      </div>
    </div>
  );
}
