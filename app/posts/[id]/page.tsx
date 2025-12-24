import NavBar from "@/componants/NavBar";
import { ArrowBackIos } from "@mui/icons-material";
import Link from "next/link";
import FavoriteButton from "@/componants/FavoriteButton";
type Params = {
    params: {
        id: string
    }
}

const Home = async ({ params }: Params) => {
    const { id } = await params;
    const fetchPost = async () => {
        try {
            const response = await fetch(`https://dummyjson.com/posts/${id}`, { next: { revalidate: 300 } });
            const data = await response.json();
            return data;
        } catch (e) {
            console.log(e)
            return null;
        }
    }
    const post = await fetchPost();
    return (
        <div className="post-page">
            <NavBar />
            <div className="selected-post">
                <Link href="/posts" className="back-button"><ArrowBackIos fontSize="small" /> Back to posts</Link>
                <div className="post-number">
                    <p className="post-number-text">Post #{id}</p>
                </div>
                <div className="selected-post-header">
                    <h1>{post.title}</h1>
                    <FavoriteButton post={post} />
                </div>
                <div className="post-card">
                    <div className="post-content">
                        <p>{post.body}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home;