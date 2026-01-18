const FAVORITES_STORAGE_KEY = "product-favorites";

export function getFavorites(): number[] {
  if (typeof window === "undefined") return [];
  
  try {
    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error reading favorites:", error);
    return [];
  }
}

export function addFavorite(productId: number): void {
  if (typeof window === "undefined") return;
  
  const favorites = getFavorites();
  if (!favorites.includes(productId)) {
    favorites.push(productId);
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  }
}

export function removeFavorite(productId: number): void {
  if (typeof window === "undefined") return;
  
  const favorites = getFavorites();
  const updated = favorites.filter((id) => id !== productId);
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updated));
}

export function isFavorite(productId: number): boolean {
  const favorites = getFavorites();
  return favorites.includes(productId);
}

export function toggleFavorite(productId: number): void {
  if (isFavorite(productId)) {
    removeFavorite(productId);
  } else {
    addFavorite(productId);
  }
}
