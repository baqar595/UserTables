import React, { useState } from "react";
import { users as initialUsers } from "../data/users";
import UserTableHeader from "./UserTableHeader";
import UserTableRow from "./UserTableRow";

export default function UserTable() {
  const [userList, setUserList] = useState(initialUsers);

  const handleEdit = (user) => {
    alert(`Edit user: ${user.name}`);

  };
  const handleDelete = (user) => {
    if (window.confirm(`Delete user: ${user.name}?`)) {
      setUserList(userList.filter(u => u.id !== user.id));
    }
  };
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 fw-bold text-dark">All Users</h2>
        <button className="btn btn-primary">Add new user</button>
      </div>

      <div className="table-responsive bg-white rounded-3 shadow-sm border">
        <table className="table align-middle mb-0">
          <UserTableHeader />
          <tbody>
            {userList.map((user) => (
              <UserTableRow
                key={user.id}
                user={user}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
    

