import { useEffect, useState } from "react";
import API from "../api/axios";

import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";
import SearchBar from "../components/SearchBar";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import "../styles/employee.css";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] =
    useState([]);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [selectedEmployee, setSelectedEmployee] =
    useState(null);

  const [isEdit, setIsEdit] = useState(false);

  const [loading, setLoading] =
    useState(false);

  // Get Employees
  const fetchEmployees = async () => {
    try {
      setLoading(true);

      const response = await API.get(
        "/employees"
      );

      setEmployees(response.data);
      setFilteredEmployees(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Search Employee
  useEffect(() => {
    const filtered = employees.filter(
      (employee) =>
        employee.fullName
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )
    );

    setFilteredEmployees(filtered);
  }, [searchTerm, employees]);

  // Add Employee
  const addEmployee = async (
    employeeData
  ) => {
    try {
      await API.post(
        "/employees",
        employeeData
      );

      fetchEmployees();

      alert(
        "Employee Added Successfully"
      );
    } catch (error) {
      alert("Failed to Add Employee");
    }
  };

  // Update Employee
  const updateEmployee = async (
    employeeData
  ) => {
    try {
      await API.put(
        `/employees/${selectedEmployee._id}`,
        employeeData
      );

      fetchEmployees();

      setSelectedEmployee(null);
      setIsEdit(false);

      alert(
        "Employee Updated Successfully"
      );
    } catch (error) {
      alert(
        "Failed to Update Employee"
      );
    }
  };

  // Delete Employee
  const deleteEmployee = async (id) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this employee?"
      );

    if (!confirmDelete) return;

    try {
      await API.delete(
        `/employees/${id}`
      );

      fetchEmployees();

      alert(
        "Employee Deleted Successfully"
      );
    } catch (error) {
      alert(
        "Failed to Delete Employee"
      );
    }
  };

  // Edit Employee
  const editEmployee = (employee) => {
    setSelectedEmployee(employee);
    setIsEdit(true);
  };

  return (
    <>
  <Navbar />

  <div className="employee-container">

    <div className="employee-card">
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
    </div>

    <div className="employee-card">
      <EmployeeForm
        onSubmit={
          isEdit
            ? updateEmployee
            : addEmployee
        }
        selectedEmployee={
          selectedEmployee
        }
        isEdit={isEdit}
      />
    </div>

    <div className="employee-card">
      {loading ? (
        <Loader />
      ) : (
        <EmployeeTable
          employees={
            filteredEmployees
          }
          onDelete={
            deleteEmployee
          }
          onEdit={
            editEmployee
          }
        />
      )}
    </div>

  </div>
</>
  );
}

export default Employees;