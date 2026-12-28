
import Table from "../components/Table";

function Employees() {
  const columns = [
    {
      key: "name",
      label: "Employee",
      render: (row) => (
        <div className="employee-info">
          <strong>{row.name}</strong>
          <span>{row.email}</span>
        </div>
      ),
    },
    {
      key: "department",
      label: "Department",
    },
    {
      key: "position",
      label: "Position",
    },
    {
      key: "salary",
      label: "Salary",
    },
    {
  key: "status",
  label: "Status",
  render: (row) => (
    <span
      className={`status-badge ${
        row.status === "Active" ? "active" : "inactive"
      }`}
    >
      {row.status}
    </span>
  ),
},
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="employee-actions">
          <button className="edit-btn">Edit</button>
          <button className="delete-btn">Delete</button>
        </div>
      ),
    },
  ];

  const employees = [
    {
      id: 1,
      name: "Ali Ahmed",
      email: "ali@example.com",
      department: "Engineering",
      position: "Frontend Developer",
      salary: "Rs. 80,000",
      status: "Active",
    },
    {
      id: 2,
      name: "Sara Khan",
      email: "sara@example.com",
      department: "HR",
      position: "HR Manager",
      salary: "Rs. 95,000",
      status: "Active",
    },
    {
      id: 3,
      name: "Usman Malik",
      email: "usman@example.com",
      department: "Marketing",
      position: "Marketing Executive",
      salary: "Rs. 65,000",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Ahmed Raza",
      email: "ahmed@example.com",
      department: "Engineering",
      position: "Backend Developer",
      salary: "Rs. 90,000",
      status: "Active",
    },
    {
      id: 5,
      name: "Fatima Noor",
      email: "fatima@example.com",
      department: "Finance",
      position: "Accountant",
      salary: "Rs. 70,000",
      status: "Active",
    },
  ];

  return (
    <div className="employees-content">

      <div className="employees-heading">
        <div>
          <h1>Employees</h1>
          <p>Manage and organize your company employees.</p>
        </div>

        <button className="add-employee-btn">
          + Add Employee
        </button>
      </div>

      <div className="employees-toolbar">

        <div className="employee-search">
          <input
            type="text"
            placeholder="Search employees..."
          />
        </div>

        <div className="employee-filters">

          <select defaultValue="">
            <option value="">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="HR">HR</option>
            <option value="Marketing">Marketing</option>
            <option value="Finance">Finance</option>
          </select>

          <select defaultValue="">
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

        </div>

      </div>

      <Table
        title="All Employees"
        description="Manage your company employee records."
        columns={columns}
        data={employees}
      />

    </div>
  );
}

export default Employees;
