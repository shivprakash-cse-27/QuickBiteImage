import React, { useEffect, useState } from "react";
import axios from "axios";
import { serverUrl } from "../../App";

const ContactTable = () => {

  const [contacts, setContacts] = useState([]);

  // ✅ Fetch contacts
  const fetchContacts = async () => {
    try {
      const { data } = await axios.get(`${serverUrl}/api/admin/contacts`);

      if (data.success) {
        setContacts(data.contacts);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Delete contact
  const deleteContact = async (id) => {
    try {
      await axios.delete(`${serverUrl}/api/admin/contact/${id}`);
      fetchContacts();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <table className="w-full">

        <thead>
          <tr className="border-b">
            <th className="text-left p-3">Name</th>
            <th className="text-left p-3">Email</th>
            <th className="text-left p-3">Subject</th>
            <th className="text-left p-3">Message</th>
            <th className="text-left p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {contacts.map(contact => (
            <tr key={contact._id} className="border-b">

              <td className="p-3">{contact.name}</td>
              <td className="p-3">{contact.email}</td>
              <td className="p-3">{contact.subject}</td>
              <td className="p-3">{contact.message}</td>

              <td className="p-3">
                <button
                  onClick={() => deleteContact(contact._id)}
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

export default ContactTable;