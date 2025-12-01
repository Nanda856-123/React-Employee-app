import { useState } from "react";
import "./EmployeeForm.css";

function EmployeeForm() {
  const [form, setForm] = useState({
    name: "",
    designation: "",
    location: "",
    salary: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted (No backend required)");
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h2>Employee Form</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" onChange={handleChange} />
          <input type="text" name="designation" placeholder="Designation" onChange={handleChange} />
          <input type="text" name="location" placeholder="Location" onChange={handleChange} />
          <input type="number" name="salary" placeholder="Salary" onChange={handleChange} />
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;


