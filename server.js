const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.json({
    message: "Employee Management Application",
    status: "Running",
    project: "AWS DevOps Project"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "Healthy"
  });
});

const employees = [
  { id: 1, name: "Rahul", role: "Developer" },
  { id: 2, name: "Amit", role: "Tester" }
];

app.get("/employees", (req, res) => {
  res.json(employees);
});

app.post("/employees", (req, res) => {
  const employee = {
    id: employees.length + 1,
    name: req.body.name,
    role: req.body.role
  };

  employees.push(employee);
  res.status(201).json(employee);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
