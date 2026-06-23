import "../styles/employee.css";
function EmployeeTable({
  employees,
  onDelete,
  onEdit,
}) {
  return (
    <table className="employee-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Mobile</th>
          <th>Department</th>
          <th>Designation</th>
          <th>Joining Date</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>

        {employees.length === 0 ? (
          <tr>
            <td colSpan="7">
              No Employees Found
            </td>
          </tr>
        ) : (
          employees.map((employee) => (
            <tr key={employee._id}>
              <td>{employee.fullName}</td>
              <td>{employee.email}</td>
              <td>{employee.mobile}</td>
              <td>{employee.department}</td>
              <td>{employee.designation}</td>
              <td>
                {new Date(
                  employee.joiningDate
                ).toLocaleDateString()}
              </td>

              <td>
                <button className="edit-btn" onClick={() => onEdit(employee)}>
                        Update
               </button>

                <button
                    className="delete-btn"
                    onClick={() => onDelete(employee._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}

      </tbody>
    </table>
  );
}

export default EmployeeTable;