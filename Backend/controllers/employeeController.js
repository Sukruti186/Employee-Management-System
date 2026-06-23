const Employee = require("../models/Employee");

// Get Employees
exports.getEmployees = async (
  req,
  res
) => {
  const employees =
    await Employee.find();

  res.json(employees);
};

// Add Employee
exports.addEmployee = async (
  req,
  res
) => {
  const employee =
    await Employee.create(req.body);

  res.status(201).json(employee);
};

// Update Employee
exports.updateEmployee = async (
  req,
  res
) => {
  const employee =
    await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

  res.json(employee);
};

// Delete Employee
exports.deleteEmployee = async (
  req,
  res
) => {
  await Employee.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message:
      "Employee Deleted Successfully",
  });
};