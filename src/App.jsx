import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import CreateCommunity from "./pages/CreateCommunity";
import Communities from "./pages/Communities";
import CreatePost from "./pages/CreatePost";
import Posts from "./pages/Posts";
import Comments from "./pages/Comments";

import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div>
      <Navbar />

      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup />} />

  <Route
    path="/create-community"
    element={<CreateCommunity />}
  />

  <Route
    path="/communities"
    element={<Communities />}
  />

  <Route
    path="/create-post"
    element={<CreatePost />}
  />

  <Route
    path="/posts"
    element={<Posts />}
  />
  <Route path="/comments/:postId" element={<Comments />} />
</Routes>
    </div>
  );
}