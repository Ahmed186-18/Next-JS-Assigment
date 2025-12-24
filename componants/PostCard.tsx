'use client'
import Link from "next/link"
import { ArrowRightAltOutlined } from "@mui/icons-material";
import { Post } from "@/types/post";
import FavoriteButton from "./FavoriteButton";

const PostCard = ({ post }: Post) => {
    return (
        <div className="post-card">
            <div className="post-header">
                <div className="post-number">
                    <p className="post-number-text">Post #{post.id}</p>
                </div>
                <FavoriteButton post={post} />
            </div>
            <div className="post-content">
                <h2>{post.title}</h2>
                <p>{post.body.slice(0, 120)}...</p>
            </div>
            <div className="post-footer">
                <Link href={`/posts/${post.id}`}>Read more</Link><ArrowRightAltOutlined color="primary" />
            </div>
        </div>
    )
}

export default PostCard;
