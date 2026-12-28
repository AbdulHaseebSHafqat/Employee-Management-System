import { Search, Bell, User } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">

      <div className="search-box">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search employees, departments..."
        />
      </div>

      <h2 className="navbar-title">Dashboard</h2>

      <div className="navbar-right">

        <div className="notification-wrapper">
          <Bell size={21} className="notification-icon" />
          <span className="notification-dot"></span>
        </div>

        <div className="admin-profile">
          <User size={20} />
          <span>Admin</span>
        </div>

      </div>

    </header>
  );
}

export default Navbar;