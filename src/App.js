import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [customers, setCustomers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  /* Fetch Customers */
  const getCustomers = async () => {
    const res = await axios.get(
      "http://localhost:5000/customers"
    );

    setCustomers(res.data);
  };

  useEffect(() => {
    getCustomers();
  }, []);

  /* Handle Input */
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  /* Add Customer */
  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5000/customers",
      form
    );

    setForm({
      name: "",
      email: "",
      phone: "",
    });

    getCustomers();
  };

  /* Delete Customer */
  const deleteCustomer = async (id) => {
    await axios.delete(
      `http://localhost:5000/customers/${id}`
    );

    getCustomers();
  };

  return (
    <div className="container mt-5">

      <div className="card p-4 shadow">

        <h2 className="text-center mb-4">
          Customer Dashboard
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              className="form-control"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              name="phone"
              placeholder="Enter Phone"
              className="form-control"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Add Customer
          </button>

        </form>
      </div>

      <div className="card mt-4 p-4 shadow">

        <h3 className="mb-3">
          Customer List
        </h3>

        <table className="table table-bordered">

          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>

                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      deleteCustomer(customer.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}

export default App;