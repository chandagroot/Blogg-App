import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import "./Home.css";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [commentText, setCommentText] = useState({});

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ================= FETCH BLOGS =================
  const fetchBlogs = async () => {
    const userId = localStorage.getItem("userId");

    try {
      if (userId) {
        const res = await axios.get(
          `http://localhost:5289/api/blog/feed/${userId}`
        );
        setBlogs(res.data);
      } else {
        const res = await axios.get("http://localhost:5289/api/blog");
        setBlogs(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // ================= LIKE =================
  const handleLike = async (id) => {
    if (!token) {
      navigate("/login");
      return;
    }

    const userId = localStorage.getItem("userId");

    await axios.post(
      `http://localhost:5289/api/blog/${id}/like/${userId}`
    );

    fetchBlogs();
  };

  // ================= COMMENT =================
  const handleComment = async (id) => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (!commentText[id]?.trim()) {
      alert("Please write a comment");
      return;
    }

    await axios.post(`http://localhost:5289/api/blog/${id}/comment`, {
      text: commentText[id],
      userName: localStorage.getItem("userName"),
    });

    fetchBlogs();

    setCommentText((prev) => ({
      ...prev,
      [id]: "",
    }));
  };

  // ================= DELETE COMMENT =================
  const handleDeleteComment = async (commentId) => {
    await axios.delete(
      `http://localhost:5289/api/blog/comment/${commentId}`
    );

    fetchBlogs();
  };

  return (
    <div className="blog-container">

      {blogs.map((blog) => (
        <div
          key={blog.id}
          className="blog-card"
          onClick={() => navigate(`/blog/${blog.id}`)}
        >

          {/* IMAGE */}
          <img
            src={
              blog.imageUrl ||
              "https://images.unsplash.com/photo-1499750310107-5fef28a66643"
            }
            alt=""
            className="blog-img"
          />

          {/* CONTENT */}
          <div className="blog-content">
            <h2>{blog.title}</h2>
            <p>{blog.content.slice(0, 100)}...</p>

            {/* ================= LIKE BUTTON ================= */}
            <div className="action-bar">

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleLike(blog.id);
                }}
                className="like-btn-modern"
              >
                <FaHeart className="heart-icon" />
                <span>{blog.likes}</span>
              </button>

            </div>

            {/* ================= COMMENT INPUT ================= */}
            <div className="comment-box">
              <input
                type="text"
                placeholder="Write a comment..."
                value={commentText[blog.id] || ""}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) =>
                  setCommentText({
                    ...commentText,
                    [blog.id]: e.target.value,
                  })
                }
              />

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleComment(blog.id);
                }}
              >
                Post
              </button>
            </div>

            {/* ================= COMMENTS LIST ================= */}
            <div className="comments-section">
              {blog.comments?.map((c) => (
                <div key={c.id} className="comment-item">

                  <div>
                    <b>{c.userName}</b>{" "}
                    <span>{c.text}</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteComment(c.id);
                    }}
                  >
                    🗑
                  </button>

                </div>
              ))}
            </div>

          </div>
        </div>
      ))}

    </div>
  );
}

export default Home;