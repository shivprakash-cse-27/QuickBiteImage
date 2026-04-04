import React, { useEffect, useState } from "react";
import axios from "axios";
import { serverUrl } from "../../App";

const UserTable = () => {

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {

    const { data } = await axios.get(`${serverUrl}/api/admin/users`);

    if(data.success){
      setUsers(data.users);
    }

  };

  const deleteUser = async (id) => {

    await axios.delete(`${serverUrl}/api/admin/user/${id}`);

    fetchUsers();
  };

  useEffect(()=>{
    fetchUsers();
  },[]);

  return (

    <div className="bg-white p-6 rounded-xl shadow">

      <table className="w-full">

        <thead>
          <tr className="border-b">
            <th className="text-left p-3">Name</th>
            <th className="text-left p-3">Email</th>
            <th className="text-left p-3">Mobile</th>
            <th className="text-left p-3">Action</th>
          </tr>
        </thead>

        <tbody>

          {users.map(user => (

            <tr key={user._id} className="border-b">

              <td className="p-3">{user.fullName}</td>
              <td className="p-3">{user.email}</td>
              <td className="p-3">{user.mobile}</td>

              <td className="p-3">

                <button
                  onClick={()=>deleteUser(user._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
};

export default UserTable;