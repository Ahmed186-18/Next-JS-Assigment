'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface PostItem {
    id: number;
    title: string;
    body: string;
}

interface FavoritesContextType {
    favorites: PostItem[],
    toggleFavorites: (post: PostItem) => void,
}

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export const FavouritesProvider = ({ children }: { children: ReactNode }) => {
    const [favorites, setFavorites] = useState<PostItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem('posts');
        if (stored) {
            try {
                setFavorites(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse favorites", e);
            }
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('posts', JSON.stringify(favorites));
        }
    }, [favorites, isLoaded]);

    const toggleFavorites = (post: PostItem) => {
        setFavorites((prev) => {
            const exists = prev.some((p) => p.id === post.id);
            if (exists)
                return prev.filter((p) => p.id !== post.id);
            return [...prev, post];
        });
    }
    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorites }}>
            {children}
        </FavoritesContext.Provider>
    )
}

export const useFavorites = (): FavoritesContextType => {
    const context = useContext(FavoritesContext);
    if (!context) {
        throw new Error('useFavorites must be used within favorites');
    }
    return context;
}
