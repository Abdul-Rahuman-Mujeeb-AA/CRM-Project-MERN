import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  Outlet,
} from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import AddCustomer from "./pages/AddCustomer";
import EditCustomer from "./pages/EditCustomer";
import Profile from "./pages/Profile";

// Layout for Protected Pages
const ProtectedLayout = () => {
  return (
    <ProtectedRoute>
      <Outlet />
    </ProtectedRoute>
  );
};

// Layout for Admin Pages
const AdminLayout = () => {
  return (
    <ProtectedRoute adminOnly={true}>
      <Outlet />
    </ProtectedRoute>
  );
};

// Router Configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },

  {
    path: "/login",
    element: <Login />,
  },

  {
    path: "/register",
    element: <Register />,
  },

  // Protected Routes
  {
    element: <ProtectedLayout />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
    ],
  },

  // Admin Routes
  {
    element: <AdminLayout />,
    children: [
      {
        path: "/customers",
        element: <Customers />,
      },
      {
        path: "/add-customer",
        element: <AddCustomer />,
      },
      {
        path: "/edit-customer/:id",
        element: <EditCustomer />,
      },
    ],
  },

  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
