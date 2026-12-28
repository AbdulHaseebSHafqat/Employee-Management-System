
function Table({ title, description, columns, data }) {
  return (
    <div className="table-container">

      <div className="table-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

        <span>Showing {data.length} records</span>
      </div>

      <table className="employees-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render
                    ? column.render(row)
                    : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Table;
