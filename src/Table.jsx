import { useState, useEffect } from "react";
import axios from "axios";

function Table() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [editId, setEditId] = useState(null);
  const [nextId, setNextId] = useState(11);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        const simplified = res.data.map((u) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          phone: u.phone,
        }));
        setUsers(simplified);
      })
      .catch(() => {
        // fallback sample data if API fails
        setUsers([
          { id: 1, name: "Alice", email: "alice@email.com", phone: "9876543210" },
          { id: 2, name: "Bob", email: "bob@email.com", phone: "9123456789" },
        ]);
      });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (!form.name.trim()) return alert("Name is required!");
    const newUser = { id: nextId, ...form };
    setUsers([...users, newUser]);
    setNextId(nextId + 1);
    setForm({ name: "", email: "", phone: "" });
  };

  const handleEdit = (user) => {
    setEditId(user.id);
    setForm({ name: user.name, email: user.email, phone: user.phone });
  };

  const handleUpdate = () => {
    if (!form.name.trim()) return alert("Name is required!");
    setUsers(users.map((u) => (u.id === editId ? { ...u, ...form } : u)));
    setEditId(null);
    setForm({ name: "", email: "", phone: "" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this user?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setForm({ name: "", email: "", phone: "" });
  };

  return (
    <div className="crud-container">
      <h2 className="crud-title">User Management</h2>
      <p className="crud-subtitle">Add, edit and remove users from the list below.</p>

      {/* Form */}
      <div className="crud-form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        {editId ? (
          <>
            <button className="btn-update" onClick={handleUpdate}>✏️ Update</button>
            <button className="btn-cancel" onClick={handleCancel}>✖ Cancel</button>
          </>
        ) : (
          <button className="btn-add" onClick={handleAdd}>➕ Add</button>
        )}
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="crud-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr className="empty-row">
                <td colSpan="5">No users found.</td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user.id} className={editId === user.id ? "row-editing" : ""}  style={{}}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td className="action-btns">
                    <button className="btn-edit" onClick={() => handleEdit(user)}>Edit</button>
                    <button className="btn-delete" onClick={() => handleDelete(user.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Table;
