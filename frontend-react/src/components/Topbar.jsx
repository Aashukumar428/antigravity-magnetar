import { getUser, logout } from "../utils/authStorage";

function Topbar() {

  const user = getUser();

  const handleLogout = () => {

    logout();

    window.location.reload();

  };

  return (
    <header className="topbar">

      <div className="topbar-left">

        <button
          className="menu-toggle"
        >
          ☰
        </button>

        <h2>
          Dashboard
        </h2>

      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px"
        }}
      >

        <div className="topbar-user">

          <div className="avatar">
            {user?.full_name?.charAt(0)}
          </div>

          <div>

            <strong>
              {user?.full_name}
            </strong>

            <p>
              {user?.role}
            </p>

          </div>

        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </header>
  );
}

export default Topbar;