import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ArrowRightAltOutlined from '@mui/icons-material/ArrowRightAltOutlined';
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined';
import NavBar from "@/componants/NavBar";
import CodeIcon from '@mui/icons-material/Code';
import Link from "next/link";
const Home = ()=> {
    return (
      <div className="main-page">
          <NavBar />
          <div className="hero">
              <div className="hero-project">
                  <AutoAwesomeIcon/>
                  <p> Next.js Learning Project</p>
              </div>
              <h1 className="hero-title">Welcome to DevBlog</h1>
              <p className="hero-text">A complete Next.js 16 learning project featuring App Router, Typescript, server-<br/>
                  side data fetching, and modern react patterns</p>
              <button className="Explore-button"><Link href="/posts">Explore Posts</Link><ArrowRightAltOutlined fontSize="small"/> </button>
          </div>
          <div className="features">
              <h1>What You&#39;ll Learn</h1>
              <div className="cards">
                  <div className="card">
                      <div className="card-icon">
                          <CodeIcon color="primary"/>
                      </div>
                          <h3>App Router</h3>
                      <p>Learn Next.js 16 App Router with server components, loading states, and error handling </p>
                  </div>
                  <div className="card">
                      <div className="card-icon green">
                          <AutoStoriesOutlinedIcon sx={{ color: "#00B48D" }}/>
                      </div>
                      <h3>Data fetching</h3>
                      <p>Master server-side data fetching with dynamic routes and slug-based pages. </p>
                  </div>
                  <div className="card">
                      <div className="card-icon">
                          <AutoAwesomeIcon color="primary"/>
                      </div>
                      <h3>React Context</h3>
                      <p>Implement theme switching with React Context for global state management. </p>
                  </div>
              </div>
          </div>
      </div>
  );
}


export default Home;