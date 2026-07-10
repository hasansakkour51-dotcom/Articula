import React, { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { getUserById } from "../data/currentProfileServices";
import { editUser, deleteUser } from "../data/usersServices";
import { uploadUserImage } from "../../register/data/registerServices";

import "./currentProfile.css";
import Header from "../../../../shared/ui/Header/Header";
import Swal from "sweetalert2";
import Footer from "../../../../shared/ui/Footer/Footer";

const ViewCurrentProfile = () => {
  const [user, setUser] = useState(null);
  const [profileImage, showProfileImage] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Edit Modal
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    field_name: "",
    field_surname: "",
    mail: "",
    field_mobile: "",
  });

  // Password Modal
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  // Load User

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const data = await getUserById();

        const normalizedUser = {
          uid: data.uid?.[0]?.value,
          firstName: data.field_name?.[0]?.value || "",
          lastName: data.field_surname?.[0]?.value || "",
          username: data.name?.[0]?.value || "",
          email: data.mail?.[0]?.value || "",
          mobile: data.field_mobile?.[0]?.value || "",
          gender: data.field_gender?.[0]?.target_id || "",
          howFoundUs:
            data.field_how_did_you_find_us?.map((t) => t.target_id) || [],
          lastLogin: data.login?.[0]?.value || "",
          imageUrl: data.user_picture?.[0]?.url
            ? `https://tamkeen-dev.com${data.user_picture[0].url}`
            : "/default-avatar.png",
        };

        setUser(normalizedUser);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // Edit Handlers

  const openEditModal = () => {
    setEditForm({
      field_name: user.firstName,
      field_surname: user.lastName,
      mail: user.email,
      field_mobile: user.mobile,
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();

    const updatedData = {
      field_name: [{ value: editForm.field_name }],
      field_surname: [{ value: editForm.field_surname }],
      mail: [{ value: editForm.mail }],
      field_mobile: [{ value: editForm.field_mobile }],
    };

    setLoading(true);
    const result = await editUser(user.uid, updatedData);
    setLoading(false);

    if (result.success) {
      Swal.fire("Success", "Profile updated successfully!", "success");

      setUser({
        ...user,
        firstName: editForm.field_name,
        lastName: editForm.field_surname,
        email: editForm.mail,
        mobile: editForm.field_mobile,
      });

      setShowEditModal(false);
    } else {
      Swal.fire("Error", "Failed to update profile", "error");
    }
  };

  // Delete Handler

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete your account?"))
      return;

    const result = await deleteUser(user.uid);

    if (result.success) {
      Swal.fire("Success", "Account deleted successfully!", "success");
      setUser(null);
    } else {
      Swal.fire("Error", "Failed to delete account", "error");
    }
  };

  const handleChangePassword = async () => {
    if (passwordForm.newPass !== passwordForm.confirm) {
      Swal.fire("Error", "Passwords do not match", "error");
      return;
    }

    try {
      const username = localStorage.getItem("name");
      const password = localStorage.getItem("password");
      const token = btoa(`${username}:${password}`);

      const csrfToken = await getCsrfToken();

      const response = await fetch(
        `https://tamkeen-dev.com/api/user/${user.uid}?_format=json`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "X-CSRF-Token": csrfToken,
            Authorization: "Basic " + token,
          },
          body: JSON.stringify({
            pass: [{ value: passwordForm.newPass }],
          }),
        }
      );

      if (!response.ok) throw new Error("Failed");

      Swal.fire("Success", "Password updated!", "success");
      setShowPasswordModal(false);
    } catch {
      Swal.fire("Error", "Failed to update password", "error");
    }
  };

  const setUserImage = async (file) => {
    try {
      setLoading(true);
      const result = await uploadUserImage(file);
      setLoading(false);

      if (result) {
        const newUrl = `https://tamkeen-dev.com${result.uri[0].url}`;
        showProfileImage(newUrl);
        localStorage.setItem("userImageUrl", newUrl);

        Swal.fire("Success", "Image uploaded successfully!", "success");
        setTimeout(() => window.location.reload(), 1500);
      }
    } catch {
      Swal.fire("Error", "Failed to upload image", "error");
    }
  };

  if (loading)
    return (
      <div className="profileWrapper">
        <div className="profileCard">
          <div className="skeleton skeleton-title"></div>

          <div className="skeleton skeleton-circle"></div>

          <div className="skeleton skeleton-title"></div>
          <div
            className="skeleton skeleton-text"
            style={{ width: "40%", margin: "auto" }}
          ></div>

          <div className="infoContainer">
            <div className="skeleton skeleton-row"></div>
            <div className="skeleton skeleton-row"></div>
            <div className="skeleton skeleton-row"></div>
            <div className="skeleton skeleton-row"></div>
            <div className="skeleton skeleton-row"></div>
          </div>
        </div>
      </div>
    );

  return (
    <>
      <Header profileImage={profileImage || user?.imageUrl} />

      <div className="profileWrapper">
        <div className="profileCard">
          <h2>My Profile</h2>

          {/* Profile Image */}
          <div className="profileImageWrapper">
            {localStorage.getItem("userImageUrl") || user.imageUrl ? (
              <img
                src={localStorage.getItem("userImageUrl") || user.imageUrl}
                className="profileImage"
                alt="Profile"
              />
            ) : (
              <div className="profilePlaceholder">
                <span className="placeholderIcon">👤</span>
              </div>
            )}

            <label className="uploadButton">
              +
              <Form.Control
                type="file"
                accept="image/*"
                onChange={(e) => setUserImage(e.target.files[0])}
              />
            </label>
          </div>

          {/* Name */}
          <h3 className="profileName">
            {user.firstName} {user.lastName}
          </h3>
          <p className="profileUsername">@{user.username}</p>

          {/* Info */}
          <div className="infoContainer">
            <div className="infoRow">
              <span className="infoLabel">Email</span>
              <span className="infoValue">{user.email}</span>
            </div>

            <div className="infoRow">
              <span className="infoLabel">Mobile</span>
              <span className="infoValue">{user.mobile}</span>
            </div>

            <div className="infoRow">
              <span className="infoLabel">Gender</span>
              <span className="infoValue">{user.gender}</span>
            </div>

            <div className="infoRow">
              <span className="infoLabel">How Found Us</span>
              <span className="infoValue">{user.howFoundUs.join(", ")}</span>
            </div>

            <div className="infoRow">
              <span className="infoLabel">Last Login</span>
              <span className="infoValue">{user.lastLogin}</span>
            </div>
          </div>

          <div className="userCardActions">
            <button onClick={openEditModal} className="btnEdit">
              Edit
            </button>
            <button onClick={handleDelete} className="btnDelete">
              Delete
            </button>
            <button
              onClick={() => setShowPasswordModal(true)}
              className="btnPassword"
            >
              Change Password
            </button>
          </div>
        </div>
      </div>

      {showEditModal && (
        <div className="modalOverlay">
          <div className="modalBox">
            <h3 className="EditProfileTitle">Edit Profile</h3>

            <input
              type="text"
              className="editInput"
              value={editForm.field_name}
              onChange={(e) =>
                setEditForm({ ...editForm, field_name: e.target.value })
              }
              placeholder="First Name"
            />

            <input
              type="text"
              className="editInput"
              value={editForm.field_surname}
              onChange={(e) =>
                setEditForm({ ...editForm, field_surname: e.target.value })
              }
              placeholder="Surname"
            />

            <input
              type="email"
              className="editInput"
              value={editForm.mail}
              onChange={(e) =>
                setEditForm({ ...editForm, mail: e.target.value })
              }
              placeholder="Email"
            />

            <input
              type="text"
              className="editInput"
              value={editForm.field_mobile}
              onChange={(e) =>
                setEditForm({ ...editForm, field_mobile: e.target.value })
              }
              placeholder="Mobile"
            />

            <div className="editButtons">
              <button className="btnEditSave" onClick={handleSaveEdit}>
                Save
              </button>
              <button
                className="btnEditCancel"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showPasswordModal && (
        <div className="modalOverlay">
          <div className="modalBox">
            <h3>Change Password</h3>

            <input
              type="password"
              className="editInput"
              placeholder="Current Password"
              value={passwordForm.current}
              onChange={(e) =>
                setPasswordForm({ ...passwordForm, current: e.target.value })
              }
            />

            <input
              type="password"
              className="editInput"
              placeholder="New Password"
              value={passwordForm.newPass}
              onChange={(e) =>
                setPasswordForm({ ...passwordForm, newPass: e.target.value })
              }
            />

            <input
              type="password"
              className="editInput"
              placeholder="Confirm Password"
              value={passwordForm.confirm}
              onChange={(e) =>
                setPasswordForm({ ...passwordForm, confirm: e.target.value })
              }
            />

            <div className="editButtons">
              <button className="btnEditSave" onClick={handleChangePassword}>
                Save
              </button>
              <button
                className="btnEditCancel"
                onClick={() => setShowPasswordModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ViewCurrentProfile;
