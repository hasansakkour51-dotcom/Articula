// UserCard.jsx
import React from "react";
import EditForm from "./EditUserForm";
import "bootstrap/dist/css/bootstrap.min.css";
import "./UserCard.css";

function UserCard({
  user,
  editingUser,
  editForm,
  setEditForm,
  onSave,
  onCancel,
  onDelete,
  onEditClick,
}) {
  return (
    <li className="userCard">
      <div className="userCardHeader">
        {user.user_picture ? (
          <img
            src={`https://tamkeen-dev.com${
              user.user_picture.match(/src="([^"]+)"/)[1]
            }`}
            alt={user.name}
            className="userAvatar"
          />
        ) : (
          <div className="userAvatarPlaceholder">
            <i className="bi bi-person-fill"></i>
          </div>
        )}

        <div className="userMainInfo">
          <h3>{user.name}</h3>
          <span
            className={`statusBadge ${
              user.status === "1" ? "statusBadgeActive" : "statusBadgeInactive"
            }`}
          >
            {user.status === "1" ? "Active" : "Inactive"}
          </span>
        </div>
      </div>

      {editingUser === user.uid ? (
        <div className="editFormWrapper">
          <EditForm
            editForm={editForm}
            setEditForm={setEditForm}
            onSave={onSave}
            onCancel={onCancel}
          />
        </div>
      ) : (
        <>
          <div className="userDetails">
            <div className="detailRow">
              <span className="detailLabel">UID</span>
              <span className="detailValue">{user.uid}</span>
            </div>

            <div className="detailRow">
              <span className="detailLabel">First Name</span>
              <span className="detailValue">{user.field_name}</span>
            </div>

            <div className="detailRow">
              <span className="detailLabel">Surname</span>
              <span className="detailValue">{user.field_surname}</span>
            </div>

            <div className="detailRow">
              <span className="detailLabel">Email</span>
              <span className="detailValue">{user.mail}</span>
            </div>

            <div className="detailRow">
              <span className="detailLabel">Mobile</span>
              <span className="detailValue">{user.field_mobile}</span>
            </div>

            <div className="detailRow">
              <span className="detailLabel">Gender</span>
              <span className="detailValue">{user.field_gender}</span>
            </div>
          </div>

          <div className="userCardActions">
            <button onClick={() => onEditClick(user)} className="btnEdit">
              Edit
            </button>
            <button onClick={() => onDelete(user.uid)} className="btnDelete">
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default UserCard;
