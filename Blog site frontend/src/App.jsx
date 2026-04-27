import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./pages/layout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CreateBlog from "./pages/CreateBlog";
import Profile from "./pages/Profile";
import BlogDetails from "./pages/BlogDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Layout wrapper only */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="create" element={<CreateBlog />} />
          <Route path="profile" element={<Profile />} />
          <Route path="blog/:id" element={<BlogDetails />} />
        </Route>

        {/* outside layout */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;