import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Customers = () => {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    let isMounted = true;

    const fetchCustomers = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/customers",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (isMounted) {
          setCustomers(response.data.customers);
        }
      } catch (error) {
        if (isMounted) {
          setMessage(
            error.response?.data?.message || "Failed to load customers.",
          );
        }
      }
    };

    fetchCustomers();

    return () => {
      isMounted = false;
    };
  }, [token]);

  const deleteCustomer = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?",
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/customers/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Customer deleted successfully.");

      setCustomers((prevCustomers) =>
        prevCustomers.filter((customer) => customer._id !== id),
      );
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed.");
    }
  };

  return (
    <>
      <Navbar />

      <div className="flex">
        <Sidebar />

        <div className="flex-1 p-8 bg-gray-100 min-h-screen">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Customers</h1>

            <button
              onClick={() => navigate("/add-customer")}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Add Customer
            </button>
          </div>

          {message && <p className="text-red-500 mb-4">{message}</p>}

          <div className="bg-white shadow rounded-lg overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Phone</th>
                  <th className="p-3 text-left">Company</th>
                  <th className="p-3 text-left">Address</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {customers.length > 0 ? (
                  customers.map((customer) => (
                    <tr key={customer._id} className="border-b">
                      <td className="p-3">{customer.name}</td>

                      <td className="p-3">{customer.email}</td>

                      <td className="p-3">{customer.phone}</td>

                      <td className="p-3">{customer.company}</td>

                      <td className="p-3">{customer.address}</td>

                      <td className="p-3 text-center">
                        <button
                          onClick={() =>
                            navigate(`/edit-customer/${customer._id}`)
                          }
                          className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteCustomer(customer._id)}
                          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center p-6">
                      No customers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Customers;
