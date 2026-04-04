import React, { useEffect, useState } from "react";
import axios from "axios";
import { serverUrl } from "../../App";

const CreatorTable = () => {

  const [creators, setCreators] = useState([]);

  const fetchCreators = async () => {

    const { data } = await axios.get(`${serverUrl}/api/admin/creators`);

    if(data.success){
      setCreators(data.creators);
    }

  };

  const deleteCreator = async (id) => {

    await axios.delete(`${serverUrl}/api/admin/creator/${id}`);

    fetchCreators();
  };

  useEffect(()=>{
    fetchCreators();
  },[]);

  return (

    <div className="bg-white p-6 rounded-xl shadow">

      <table className="w-full">

        <thead>
          <tr className="border-b">
            <th className="text-left p-3">Username</th>
            <th className="text-left p-3">Email</th>
            <th className="text-left p-3">Posts</th>
            <th className="text-left p-3">Action</th>
          </tr>
        </thead>

        <tbody>

          {creators.map(creator => (

            <tr key={creator._id} className="border-b">

              <td className="p-3">{creator.username}</td>

              <td className="p-3">
                {creator.user?.email}
              </td>

              <td className="p-3">
                {creator.posts?.length}
              </td>

              <td className="p-3">

                <button
                  onClick={()=>deleteCreator(creator._id)}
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

export default CreatorTable;