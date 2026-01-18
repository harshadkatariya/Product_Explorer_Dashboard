"use client";

interface FavoritesFilterProps {
  showFavorites: boolean;
  onToggle: (show: boolean) => void;
  favoritesCount: number;
}

export function FavoritesFilter({
  showFavorites,
  onToggle,
  favoritesCount,
}: FavoritesFilterProps) {
  return (
    <button
      onClick={() => onToggle(!showFavorites)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
        showFavorites
          ? "bg-red-500 text-white"
          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
      }`}
      aria-label={showFavorites ? "Show all products" : "Show favorites only"}
    >
      <svg
        className={`w-5 h-5 ${showFavorites ? "fill-current" : ""}`}
        fill={showFavorites ? "currentColor" : "none"}
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
      <span>Favorites ({favoritesCount})</span>
    </button>
  );
}
