import React from "react";

export default function UserTableHeader() {
  return (
    <thead className="table-dark text-uppercase small">
      <tr>
        <th>User</th>
        <th>User Role</th>
        <th>Status</th>
        <th>Social</th>
        <th>Promote</th>
        <th>Rating</th>
        <th>Last Login</th>
      </tr>
    </thead>
  );
}
