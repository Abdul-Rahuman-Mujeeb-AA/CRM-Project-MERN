import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/dashboard" className="text-2xl font-bold">
          CRM System
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="hover:text-gray-200">
            Dashboard
          </Link>

          {user?.role === "admin" && (
            <Link to="/customers" className="hover:text-gray-200">
              Customers
            </Link>
          )}

          <Link to="/profile" className="hover:text-gray-200">
            Profile
          </Link>

          <span className="hidden md:block font-medium">{user?.name}</span>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
