import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <aside className="w-64 min-h-screen bg-gray-800 text-white">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-2xl font-bold">CRM System</h2>
      </div>

      {/* Navigation Menu */}
      <nav className="mt-6">
        {/* Dashboard */}
        <Link
          to="/dashboard"
          className={`block px-6 py-3 hover:bg-gray-700 ${
            location.pathname === "/dashboard" ? "bg-gray-700" : ""
          }`}
        >
          Dashboard
        </Link>

        {/* Customers (Admin Only) */}
        {user?.role === "admin" && (
          <Link
            to="/customers"
            className={`block px-6 py-3 hover:bg-gray-700 ${
              location.pathname === "/customers" ? "bg-gray-700" : ""
            }`}
          >
            Customers
          </Link>
        )}

        {/* Add Customer (Admin Only) */}
        {user?.role === "admin" && (
          <Link
            to="/add-customer"
            className={`block px-6 py-3 hover:bg-gray-700 ${
              location.pathname === "/add-customer" ? "bg-gray-700" : ""
            }`}
          >
            Add Customer
          </Link>
        )}

        {/* Profile */}
        <Link
          to="/profile"
          className={`block px-6 py-3 hover:bg-gray-700 ${
            location.pathname === "/profile" ? "bg-gray-700" : ""
          }`}
        >
          Profile
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
