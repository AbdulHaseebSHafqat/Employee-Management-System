
import Table from "./Table";

function RecentEmployees() {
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
  ];

  const employees = [
    {
      id: 1,
      name: "Ali Ahmed",
      email: "ali@example.com",
      department: "Engineering",
      position: "Frontend Developer",
      status: "Active",
    },
    {
      id: 2,
      name: "Sara Khan",
      email: "sara@example.com",
      department: "HR",
      position: "HR Manager",
      status: "Active",
    },
    {
      id: 3,
      name: "Usman Malik",
      email: "usman@example.com",
      department: "Marketing",
      position: "Marketing Executive",
      status: "Inactive",
    },
  ];

  return (
    <Table
      title="Recent Employees"
      description="Recently added employees to your company."
      columns={columns}
      data={employees}
    />
  );
}

export default RecentEmployees;
