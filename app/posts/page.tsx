import NavBar from "@/componants/NavBar";
import PostCard from "@/componants/PostCard";

const Home = async () => {
    const fetchPosts = async () => {
        try {
            const response = await fetch("https://dummyjson.com/posts" , {next:{revalidate:1000}});
            const data = await response.json();
            return data.posts;
        } catch (error) {
            console.error(error);
            return null;
        }
    }
    const posts = await fetchPosts();
    return (
        <div className="posts-page">
            <NavBar />
            <div className="posts-header">
                <h1>All Posts</h1>
                <p>Explore our collection of 100 article </p>
            </div>
            <div className="posts-container">
                {posts.map((post: { id: number; title: string; body: string; }) =>
                    <PostCard key={post.id} post={post} />
                )}
            </div>
        </div>
    )
}

export default Home ;