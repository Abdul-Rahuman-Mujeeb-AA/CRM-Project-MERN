import { Link } from "react-router-dom";

const CustomerTable = ({ customers, onDelete }) => {
  return (
    <div className="overflow-x-auto bg-white shadow rounded-lg">
      <table className="min-w-full border-collapse">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Email</th>
            <th className="p-3 border">Phone</th>
            <th className="p-3 border">Company</th>
            <th className="p-3 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {customers.length > 0 ? (
            customers.map((customer) => (
              <tr key={customer._id} className="text-center">
                <td className="border p-3">{customer.name}</td>
                <td className="border p-3">{customer.email}</td>
                <td className="border p-3">{customer.phone}</td>
                <td className="border p-3">{customer.company}</td>

                <td className="border p-3 space-x-2">
                  <Link
                    to={`/edit-customer/${customer._id}`}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => onDelete(customer._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center p-5">
                No Customers Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerTable;
