import './App.css'
import logo from './assets/logo-white.png'
import { Routes, Route } from 'react-router-dom'
import Home from "./pages/home/home.jsx";
import Blogposts from "./pages/blogposts/blogposts.jsx";
import Newposts from "./pages/newposts/newposts.jsx";
import ErrorPage from "./pages/errorpage/errorpage.jsx";
import Navigation from "./components/navigation/navigation.jsx";

function App() {
    return (
        <>
            <div className="page-container">
                <img src={logo} alt="Company logo"/>
                <Navigation />
            </div>
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="blogposts" element={<Blogposts />}/>
                <Route path="newposts" element={<Newposts />}/>
                <Route path="*" element={<ErrorPage />}/>
            </Routes>
        </>
    )
}

export default App
