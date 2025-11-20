import React from "react";

export default function UserTableRow({ user, onEdit, onDelete }) {
  return (
    <tr className="align-middle">
      <td className="d-flex align-items-center gap-3">
        <img
          src={user.avatar}
          alt={user.name}
          className="rounded-circle border border-2 me-2"
          style={{ width: 48, height: 48 }}
        />
        <span className="fw-bold text-dark">{user.name}</span>
      </td>
      <td>
        <span className={`badge px-3 py-2 fw-semibold ${
          user.role === "Administrator"
            ? "bg-primary text-light"
            : user.role === "Moderator"
            ? "bg-secondary text-light"
            : "bg-light text-dark border"
        }`}>
          {user.role}
        </span>
      </td>
      <td>
        <span className={`d-flex align-items-center gap-2 fw-semibold ${
          user.status === "Active" ? "text-success" : "text-danger"
        }`}>
          <span
            className={`rounded-circle d-inline-block me-1 ${
              user.status === "Active" ? "bg-success" : "bg-danger"
            }`}
            style={{ width: 12, height: 12 }}
          ></span>
          {user.status}
        </span>
      </td>
      <td className="d-flex gap-2">
        {user.social.map((icon, index) => (
          <span
            key={index}
            className="bg-light border px-2 py-1 rounded fw-bold"
          >
            {icon[0].toUpperCase()}
          </span>
        ))}
      </td>
      <td>
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            defaultChecked={user.promote}
            readOnly
          />
        </div>
      </td>
      <td className="fw-bold d-flex align-items-center gap-2">
        <span className={user.ratingTrend === "up" ? "text-success" : "text-danger"}>
          {user.ratingTrend === "up" ? "▲" : "▼"}
        </span>
        {user.rating}
      </td>
      <td className="fw-semibold text-dark">
        {user.lastLogin}
        <button
          className="btn btn-sm btn-outline-secondary ms-2"
          title="Edit"
          onClick={() => onEdit(user)}
        >
          Edit
        </button>
        <button
          className="btn btn-sm btn-outline-danger ms-2"
          title="Delete"
          onClick={() => onDelete(user)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
