import Home from "./pages/Home";
import Users from "./pages/users/GetUsers";
import User from "./pages/users/GetUser";
import Posts from "./pages/posts/Posts";
import Post from "./pages/posts/Post";
import Navbar from "./components/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:id" element={<User />} />
            <Route path="/posts" element={<Posts />} />
            <Route path="/posts/:id" element={<Post />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;


