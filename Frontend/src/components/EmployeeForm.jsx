import { useEffect, useState } from "react";
import "../styles/employee.css";

function EmployeeForm({
  onSubmit,
  selectedEmployee,
  isEdit,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    department: "",
    designation: "",
    joiningDate: "",
  });

  useEffect(() => {
    if (selectedEmployee) {
      setFormData({
        fullName: selectedEmployee.fullName || "",
        email: selectedEmployee.email || "",
        mobile: selectedEmployee.mobile || "",
        department: selectedEmployee.department || "",
        designation: selectedEmployee.designation || "",
        joiningDate:
          selectedEmployee.joiningDate?.split("T")[0] || "",
      });
    }
  }, [selectedEmployee]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);

    if (!isEdit) {
      setFormData({
        fullName: "",
        email: "",
        mobile: "",
        department: "",
        designation: "",
        joiningDate: "",
      });
    }
  };

  return (

    <form  className="employee-form" onSubmit={handleSubmit}>

      <h3>
        {isEdit ? "Update Employee" : "Add Employee"}
      </h3>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="mobile"
        placeholder="Mobile Number"
        value={formData.mobile}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="designation"
        placeholder="Designation"
        value={formData.designation}
        onChange={handleChange}
        required
      />

      <input
        type="date"
        name="joiningDate"
        value={formData.joiningDate}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {isEdit ? "Update" : "Add Employee"}
      </button>

    </form>
  );
}

export default EmployeeForm;