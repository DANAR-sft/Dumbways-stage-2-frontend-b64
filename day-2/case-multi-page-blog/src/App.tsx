import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import "./App.css";
import About from "./pages/About";
import Post from "./pages/Post";
import { PostDetail } from "./pages/PostDetail";

function App() {
  return (
    <BrowserRouter>
      <div className="border-b p-10 mb-10 text-center space-x-4">
        <Button asChild variant="outline">
          <Link to="/">Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/about">About</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/post">Post</Link>
        </Button>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="post" element={<Post />}>
          <Route path="post-detail/:id" element={<PostDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
