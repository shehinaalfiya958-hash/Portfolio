import React from "react";

function Showdata({ users }) {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-10">
        User Directory
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 border border-gray-100"
          >
            {/* Avatar + Name */}
            <div className="flex items-center gap-4 mb-4">
              

              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {user.title}
                </h2>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Showdata;