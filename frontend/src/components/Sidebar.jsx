import Logo from "./logo";

function Sidebar() {
  return (
    <aside className="sidebar">
      <Logo />

      <nav className="sidebar-menu">
        <a href="#">Dashboard</a>
        <a href="#">Employees</a>
        <a href="#">Departments</a>
        <a href="#">Salaries</a>
      </nav>

      <div className="sidebar-bottom">
        <a href="#">Settings</a>
      </div>
    </aside>
  );
}

export default Sidebar;