'use client'
import { FavoriteBorderOutlined, FavoriteOutlined } from "@mui/icons-material";
import { Post } from "@/types/post";
import { useFavorites } from "@/context/FavoritesContext";

const FavoriteButton = ({ post }: Post) => {
    const { favorites, toggleFavorites } = useFavorites();
    const isFavorite = favorites.some((fav) => fav.id === post.id);

    return (
        <button
            className={isFavorite ? "active-favorite-button" : "favorite-button"}
            onClick={() => toggleFavorites(post)}
        >
            {isFavorite ? <FavoriteOutlined className="favorite-icon" fontSize="small" /> : <FavoriteBorderOutlined className="favorite-icon-outlined" fontSize="small" />}
        </button>
    )
}

export default FavoriteButton;
