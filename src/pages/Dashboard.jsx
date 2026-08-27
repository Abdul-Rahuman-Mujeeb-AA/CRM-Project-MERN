import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <Navbar />

      <div className="flex">
        <Sidebar />

        <div className="flex-1 p-8 bg-gray-100 min-h-screen">
          <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

          {/* Welcome Card */}

          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-2">
              Welcome, {user?.name}
            </h2>

            <p className="text-gray-600">Email : {user?.email}</p>

            <p className="text-gray-600">Role : {user?.role}</p>
          </div>

          {/* Dashboard Cards */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-500 text-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold">Dashboard</h3>

              <p className="mt-2">CRM Home Page</p>
            </div>

            {user?.role === "admin" && (
              <div className="bg-green-500 text-white rounded-lg shadow p-6">
                <h3 className="text-xl font-bold">Customers</h3>

                <p className="mt-2">Manage Customer Records</p>
              </div>
            )}

            <div className="bg-purple-500 text-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold">Profile</h3>

              <p className="mt-2">View Your Profile</p>
            </div>
          </div>

          {/* Admin Information */}

          {user?.role === "admin" && (
            <div className="mt-8 bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>

              <ul className="list-disc ml-6 space-y-2">
                <li>Add Customer</li>

                <li>View All Customers</li>

                <li>Update Customer</li>

                <li>Delete Customer</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
