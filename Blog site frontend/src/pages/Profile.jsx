import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(null);

  const [editMode, setEditMode] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const [editBlog, setEditBlog] = useState(null);

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    navigate("/");
    window.location.reload();
  };

  // ================= FETCH DATA =================
  useEffect(() => {
    const userId = localStorage.getItem("userId");

    if (!userId) return;

    axios
      .get(`http://localhost:5289/api/blog/user/${userId}`)
      .then((res) => setBlogs(res.data))
      .catch((err) => console.log(err));

    axios
      .get(`http://localhost:5289/api/auth/user/${userId}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  }, []);

  // ================= DELETE BLOG =================
  const handleDeleteBlog = async (id) => {
    try {
      await axios.delete(`http://localhost:5289/api/blog/${id}`);
      setBlogs(blogs.filter((b) => b.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  // ================= UPDATE PROFILE =================
  const handleUpdateProfile = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5289/api/auth/user/${user.id}`,
        editUser
      );

      setUser(res.data);
      setEditMode(false);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= BLOG EDIT =================
  const startEditBlog = (blog) => {
    setEditBlog(blog);
  };

  // ================= UPDATE BLOG =================
  const handleUpdateBlog = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5289/api/blog/${editBlog.id}`,
        editBlog
      );

      setBlogs(blogs.map((b) => (b.id === editBlog.id ? res.data : b)));
      setEditBlog(null);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="profile-container">

      {/* ================= PROFILE CARD ================= */}
      <div className="profile-card">

        <h1 className="profile-title">My Profile</h1>

        <button
          className="edit-btn top-edit-btn"
          onClick={() => {
            setEditUser({ ...user });
            setEditMode(true);
          }}
        >
          Edit Profile
        </button>

        {user && (
          <div className="profile-info">

            {/* PROFILE IMAGE */}
            <img
              src={
                editMode
                  ? editUser?.profileImage ||
                    "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  : user?.profileImage ||
                    "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              }
              className="profile-pic"
              alt="profile"
            />

            {/* EDIT MODE */}
            {editMode ? (
              <>
                {/* IMAGE UPLOAD */}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (!file) return;

                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setEditUser((prev) => ({
                        ...prev,
                        profileImage: reader.result,
                      }));
                    };
                    reader.readAsDataURL(file);
                  }}
                />

                <input
                  value={editUser?.name || ""}
                  onChange={(e) =>
                    setEditUser({ ...editUser, name: e.target.value })
                  }
                />

                <input
                  value={editUser?.email || ""}
                  onChange={(e) =>
                    setEditUser({ ...editUser, email: e.target.value })
                  }
                />

                <input
                  value={editUser?.age || ""}
                  onChange={(e) =>
                    setEditUser({ ...editUser, age: e.target.value })
                  }
                />

                <textarea
                  value={editUser?.bio || ""}
                  onChange={(e) =>
                    setEditUser({ ...editUser, bio: e.target.value })
                  }
                />

                <div className="btn-row">
                  <button onClick={handleUpdateProfile}>Save</button>
                  <button onClick={() => setEditMode(false)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <h2>{user.name}</h2>
                <p>{user.email}</p>
                <p>Age: {user.age}</p>
                <p>{user.bio}</p>
              </>
            )}
          </div>
          
        )}
        {/* ================= LOGOUT ================= */}
      <div className="logout-section">
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
      </div>

      {/* ================= BLOG SECTION ================= */}
      <h2 className="myblogs-heading">My Blogs</h2>

      <div className="blog-container">
        {blogs.map((blog) => (
          <div key={blog.id} className="blog-card">

            <img
              src={
                blog.imageUrl ||
                "https://images.unsplash.com/photo-1499750310107-5fef28a66643"
              }
              className="blog-img"
              alt=""
            />

            {/* BLOG EDIT MODE */}
            {editBlog?.id === blog.id ? (
              <>
                <input
                  value={editBlog.title}
                  onChange={(e) =>
                    setEditBlog({ ...editBlog, title: e.target.value })
                  }
                />

                <textarea
                  value={editBlog.content}
                  onChange={(e) =>
                    setEditBlog({ ...editBlog, content: e.target.value })
                  }
                />

                <input
                  value={editBlog.imageUrl}
                  onChange={(e) =>
                    setEditBlog({
                      ...editBlog,
                      imageUrl: e.target.value,
                    })
                  }
                />

                <button onClick={handleUpdateBlog}>Update</button>
                <button onClick={() => setEditBlog(null)}>Cancel</button>
              </>
            ) : (
              <>
                <h2>{blog.title}</h2>
                <p>{blog.content}</p>
              </>
            )}

            {/* ACTIONS */}
            <button
              className="edit-btn"
              onClick={() => startEditBlog(blog)}
            >
              Edit
            </button>

            <button
              className="delete-blog-btn"
              onClick={() => handleDeleteBlog(blog.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      

    </div>
  );
}

export default Profile;