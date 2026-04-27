import { Outlet, useNavigate } from "react-router-dom";

function Layout() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  return (
    <div>
      {/* NAVBAR (centralized logic) */}
      <nav className="navbar">
        <h2 onClick={() => navigate("/")}>Blog App</h2>

        <div>
          {token ? (
            <>
              <button className="nav-btn" onClick={() => navigate("/create")}>
                Create Blog
              </button>

              <button className="nav-btn" onClick={() => navigate("/profile")}>
                Profile
              </button>
            
            </>
          ) : (
             <>
              <button className="nav-btn" onClick={() => navigate("/login")}>
                Login
              </button>

              <button className="nav-btn" onClick={() => navigate("/signup")}>
                Signup
              </button>
            </> 
          )}
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <Outlet />
    </div>
  );
}

export default Layout;