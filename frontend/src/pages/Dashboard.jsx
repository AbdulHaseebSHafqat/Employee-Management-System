
import { Users, UserCheck, Building2, Wallet } from "lucide-react";
import StatCard from "../components/StatCard";
import RecentEmployees from "../components/RecentEmployees";

function Dashboard() {
  return (
    <div className="dashboard-content">

      <div className="dashboard-heading">
        <h1>Welcome Back, Admin!</h1>
        <p>Here's what's happening with your company today.</p>
      </div>

      <div className="stats-container">

        <StatCard
          title="Total Employees"
          value="120"
          description="All employees"
          icon={<Users size={23} />}
          color="blue"
        />

        <StatCard
          title="Active Employees"
          value="105"
          description="Currently active"
          icon={<UserCheck size={23} />}
          color="green"
        />

        <StatCard
          title="Departments"
          value="8"
          description="Total departments"
          icon={<Building2 size={23} />}
          color="purple"
        />

        <StatCard
          title="Monthly Salary"
          value="Rs. 2.5M"
          description="Monthly expenses"
          icon={<Wallet size={23} />}
          color="orange"
        />

      </div>
    <RecentEmployees />


    </div>
  );
}

export default Dashboard;
