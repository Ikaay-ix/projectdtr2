import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostDetailPage from "./pages/PostDetailPage";
import AdminLayout from "./admin/pages/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import ManagePosts from "./admin/pages/ManagePosts";
import AddPostPage from "./admin/pages/AddPostPage";
import EditPostPage from "./admin/pages/EditPostPage";
import Register from "./pages/Register"
import Login from "./pages/Login";
// import Ai from './pages/Ai';
// import Docs from './pages/Docs';
// import SwaggerDocs from './pages/swagger';

function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Register />} />
          <Route path="/post/:id" element={<PostDetailPage />} />
          <Route path="/requirement" element={ <h3>This is reg page</h3> } />
          {/* <Route path="/ai" element={<Ai />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/swagger" element={<SwaggerDocs />} /> */}
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="manage-posts" element={<ManagePosts />} />
            <Route path="add-post" element={<AddPostPage />} />
            <Route path="edit-post/:id" element={<EditPostPage />} />
          </Route>
        </Routes>
      </div>
    </div>
  );
}

export default App;
