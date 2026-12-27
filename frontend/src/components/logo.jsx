import { Users } from "lucide-react";

function Logo() {
  return (
    <div className="logo">
      <div className="logo-icon">
        <Users size={24} color="black" />
      </div>

      <div className="logo-text">
        <h2>EMS</h2>
        <p>Employee Management</p>
      </div>
    </div>
  );
}

export default Logo;