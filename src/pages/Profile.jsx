import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (isMounted) {
          setUser(response.data.user);
        }
      } catch (error) {
        if (isMounted) {
          setMessage(
            error.response?.data?.message || "Failed to load profile.",
          );
        }
      }
    };

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <Navbar />

      <div className="flex">
        <Sidebar />

        <div className="flex-1 bg-gray-100 min-h-screen p-8">
          <h1 className="text-3xl font-bold mb-6">My Profile</h1>

          {message && <p className="text-red-500 mb-4">{message}</p>}

          {user && (
            <div className="max-w-xl bg-white shadow-lg rounded-lg p-8">
              <div className="mb-6 text-center">
                <div className="w-24 h-24 bg-blue-600 text-white rounded-full flex items-center justify-center text-4xl font-bold mx-auto">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="font-semibold">Name</label>

                  <p className="border rounded p-2 bg-gray-50">{user.name}</p>
                </div>

                <div>
                  <label className="font-semibold">Email</label>

                  <p className="border rounded p-2 bg-gray-50">{user.email}</p>
                </div>

                <div>
                  <label className="font-semibold">Role</label>

                  <p className="border rounded p-2 bg-gray-50 capitalize">
                    {user.role}
                  </p>
                </div>

                <div>
                  <label className="font-semibold">Account Created</label>

                  <p className="border rounded p-2 bg-gray-50">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Profile;
