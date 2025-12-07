import React, { useState } from 'react';

function App() {
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Alice Johnson', role: 'Software Engineer', department: 'Development' },
    { id: 2, name: 'Brian Lee', role: 'Product Manager', department: 'Product' },
    { id: 3, name: 'Carla Gomez', role: 'UX Designer', department: 'Design' },
  ]);

  const [newEmployee, setNewEmployee] = useState({
    name: '',
    role: '',
    department: '',
  });

  const handleChange = (e) => {
    setNewEmployee({ ...newEmployee, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const nextId = employees.length + 1;
    setEmployees([...employees, { id: nextId, ...newEmployee }]);
    setNewEmployee({ name: '', role: '', department: '' });
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Employee Manager</h1>

      <form onSubmit={handleAdd} style={{ marginBottom: '2rem' }}>
        <input
          name="name"
          placeholder="Name"
          value={newEmployee.name}
          onChange={handleChange}
          required
        />
        <input
          name="role"
          placeholder="Role"
          value={newEmployee.role}
          onChange={handleChange}
          required
        />
        <input
          name="department"
          placeholder="Department"
          value={newEmployee.department}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Employee</button>
      </form>

      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.role}</td>
              <td>{emp.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
