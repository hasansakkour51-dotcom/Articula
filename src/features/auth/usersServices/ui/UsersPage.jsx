import React, { useState, useEffect } from "react";
import { getUsersList, deleteUser, editUser } from "../data/usersServices";
import UserCard from "./UserCard";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2";
import { FaUsers } from "react-icons/fa";
import Select from "react-select";

import "./UsersPage.css";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [pager, setPager] = useState(null);

  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
    field_name: "",
    field_surname: "",
    mail: "",
    field_mobile: "",
  });

  const [filters, setFilters] = useState({
    name: "",
    surname: "",
    gender: "",
  });

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      const result = await getUsersList(page, filters);
      if (result.success) {
        setLoading(false);
        setUsers(result.data);
        setPager(result.pager);
        window.scrollTo(0, 0);
      }
    };

    fetchUsers();
  }, [page, filters]);

  const handleDelete = (uid) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    deleteUser(uid).then((result) => {
      if (result.success) {
        Swal.fire("Success", "User deleted successfully!", "success");
        setUsers(users.filter((u) => u.uid !== uid));
      } else {
        Swal.fire("Error", "Failed to delete user", "error");
      }
    });
  };

  const handleEditClick = (user) => {
    setEditingUser(user.uid);
    setEditForm({
      field_name: user.field_name || "",
      field_surname: user.field_surname || "",
      mail: user.mail || "",
      field_mobile: user.field_mobile || "",
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    const updatedData = {
      field_name: [{ value: editForm.field_name }],
      field_surname: [{ value: editForm.field_surname }],
      mail: [{ value: editForm.mail }],
      field_mobile: [{ value: editForm.field_mobile }],
    };

    setLoading(true);
    editUser(editingUser, updatedData).then((result) => {
      setLoading(false);
      if (result.success) {
        Swal.fire("Success", "User updated successfully!", "success");

        setUsers(
          users.map((u) => (u.uid === editingUser ? { ...u, ...editForm } : u))
        );
        setEditingUser(null);
      } else {
        Swal.fire("Error", "Failed to update user", "error");
      }
    });
  };

  return (
    <>
      <div style={{ backgroundColor: "white" }}>
        <div className="container py-4">
          <h1 className="mb-4 UsersListHeading loaded">
            <FaUsers
              style={{
                marginRight: "8px",
                marginBlockEnd: "0.5rem",
                color: "#6341af",
              }}
            />
            Users List
          </h1>

          <div className="FiltersWrapper mb-4">
            <input
              type="text"
              placeholder="Filter by Name"
              value={filters.name}
              onChange={(e) => setFilters({ ...filters, name: e.target.value })}
              className="form-control"
            />
            <input
              type="text"
              placeholder="Filter by Surname"
              value={filters.surname}
              onChange={(e) =>
                setFilters({ ...filters, surname: e.target.value })
              }
              className="form-control"
            />
            <Select
              value={
                filters.gender
                  ? { value: filters.gender, label: filters.gender }
                  : { value: "", label: "All Genders" }
              }
              onChange={(option) =>
                setFilters({ ...filters, gender: option.value })
              }
              options={[
                { value: "", label: "All Genders" },
                { value: "Male", label: "Male" },
                { value: "Female", label: "Female" },
              ]}
              placeholder="Select Gender"
              className="choosePage me-2"
              styles={{
                control: (base) => ({
                  ...base,
                  minHeight: "32px",
                  font: "500 13px/140% 'Roboto', sans-serif ",
                  borderRadius: "6px",
                  borderColor: "#6a4bc3",
                  boxShadow: "none",
                  "&:hover": { borderColor: "#4c3387" },
                  color: "#FFFFFF",
                  backgroundColor: "#6a4bc3",
                }),
                option: (base, state) => ({
                  ...base,
                  backgroundColor: state.isSelected
                    ? "#6a4bc3"
                    : state.isFocused
                    ? "#6a4bc3"
                    : "#fff",
                  color: state.isSelected
                    ? "#fff"
                    : state.isFocused
                    ? "#fff"
                    : "#1d2026",
                  font: "500 13px/140% 'Roboto', sans-serif ",
                  padding: "6px 15px",
                  cursor: "pointer",
                }),
                placeholder: (base) => ({
                  ...base,
                  color: "#FFFFFF",
                  font: "500 13px/140% 'Roboto', sans-serif ",
                }),
                dropdownIndicator: (base) => ({
                  ...base,
                  color: "#fff",
                  padding: "4px",
                }),
                indicatorSeparator: (base) => ({
                  ...base,
                  backgroundColor: "transparent",
                }),
                menu: (base) => ({
                  ...base,
                  opacity: 0,
                  transform: "translateY(-5px)",
                  animation: "fadeInMenu 0.30s ease forwards",
                }),
                menuList: (base) => ({
                  ...base,
                  paddingTop: 0,
                  paddingBottom: 0,
                }),
                singleValue: (base) => ({
                  ...base,
                  color: "#FFFFFF",
                  font: "500 13px/140% 'Roboto', sans-serif ",
                }),
              }}
            />
          </div>

          {loading && (
            <ul
              className="d-grid gap-3"
              style={{
                gridTemplateColumns: "repeat(2, 1fr)",
                listStyle: "none",
                padding: 0,
              }}
            >
              {[...Array(6)].map((_, i) => (
                <li key={i} className="skeleton-card">
                  <div className="skeleton skeleton-avatar"></div>
                  <div className="skeleton skeleton-line medium"></div>
                  <div className="skeleton skeleton-line short"></div>
                  <div className="skeleton skeleton-line full"></div>
                  <div className="skeleton skeleton-line full"></div>
                  <div className="skeleton skeleton-line full"></div>
                </li>
              ))}
            </ul>
          )}

          <ul
            className="d-grid UserListGrid gap-3"
            style={{
              gridTemplateColumns: "repeat(2, 1fr)",
              listStyle: "none",
              padding: 0,
            }}
          >
            {users.map((user) => (
              <UserCard
                key={user.uid}
                user={user}
                editingUser={editingUser}
                editForm={editForm}
                setEditForm={setEditForm}
                onSave={handleSaveEdit}
                onCancel={() => setEditingUser(null)}
                onDelete={handleDelete}
                onEditClick={handleEditClick}
              />
            ))}
          </ul>
          {users.length === 0 && !loading && (
            <div className="loaderWrapper">
              <div className="spinner"></div>
              <p className="loaderText">Loading...</p>
            </div>
          )}
          {pager && (
            <div className="pagination">
              <button disabled={page === 0} onClick={() => setPage(page - 1)}>
                Prev
              </button>
              {[...Array(pager.total_pages)].map((_, i) => (
                <button
                  key={i}
                  className={i === page ? "active" : ""}
                  onClick={() => setPage(i)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                disabled={page === pager.total_pages - 1}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default UsersPage;
