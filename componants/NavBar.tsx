'use client'
import Link from "next/link";
import {IconButton , Badge} from "@mui/material";
import {FavoriteBorderOutlined} from "@mui/icons-material";
import {useFavorites} from "@/context/FavoritesContext";

const NavBar = () => {
    const {favorites} = useFavorites();
    return(
        <header>
            <nav>
                <div className="logo">
                    <button>D</button>
                    <h1>DevBlog</h1>
                </div>
                <div className="nav-buttons">
                    <ul>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/posts">Posts</Link></li>
                        <li>
                            <IconButton>
                                <Badge
                                    badgeContent={favorites.length ? favorites.length : 0}
                                    color="primary"
                                    overlap="circular"
                                >
                                    <FavoriteBorderOutlined color="primary" />
                                </Badge>
                            </IconButton>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    )
}

export default NavBar;