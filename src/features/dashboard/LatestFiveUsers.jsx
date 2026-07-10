import React, { useEffect, useState } from "react";
import { getLatestFiveUsers } from "./data/getLatestFiveUsers";
import "./css/dashboard.css";
import { FaNewspaper } from "react-icons/fa";
const LatestFiveUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUsers = async () => {
      setLoading(true);
      const res = await getLatestFiveUsers();

      if (res.success) {
        setUsers(res.data);
      }

      setLoading(false);
    };

    loadUsers();
  }, []);

  return (
    <div className="articlesContainer">
      <h2 className="articlesTitle">
        <FaNewspaper style={{ marginRight: "8px" }} />
        Latest Registered Users 
      </h2>{" "}
      <ul className="dashboardGrid">
        {loading
          ? [...Array(5)].map((_, i) => (
              <li key={i} className="userCard">
                <div className="userCardHeader">
                  <div className="userAvatarPlaceholder">
                    <i className="fa fa-user"></i>
                  </div>

                  <div className="userMainInfo">
                    <div className="skeleton skeleton-line medium"></div>
                    <div className="skeleton skeleton-line short"></div>
                  </div>
                </div>

                <div className="userDetails">
                  <div className="detailRow">
                    <span className="detailLabel">Email</span>
                    <span className="skeleton skeleton-line short"></span>
                  </div>
                  <div className="detailRow">
                    <span className="detailLabel">Phone</span>
                    <span className="skeleton skeleton-line short"></span>
                  </div>
                </div>
              </li>
            ))
          : users.map((user) => (
              <li key={user.uid} className="userCard">
                <div className="userCardHeader">
                  {user.user_picture ? (
                    <img
                      src={user.user_picture}
                      alt="avatar"
                      className="userAvatar"
                    />
                  ) : (
                    <div className="userAvatarPlaceholder">
                      <i className="fa fa-user"></i>
                    </div>
                  )}

                  <div className="userMainInfo">
                    <h3>{user.name}</h3>
                    <span
                      className={`statusBadge ${
                        user.status === "1"
                          ? "statusBadgeActive"
                          : "statusBadgeInactive"
                      }`}
                    >
                      {user.status === "1" ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                <div className="userDetails">
                  <div className="detailRow">
                    <span className="detailLabel">Email</span>
                    <span className="detailValue">{user.mail}</span>
                  </div>

                  <div className="detailRow">
                    <span className="detailLabel">Phone</span>
                    <span className="detailValue">{user.field_mobile}</span>
                  </div>

                  <div className="detailRow">
                    <span className="detailLabel">Gender</span>
                    <span className="detailValue">{user.field_gender}</span>
                  </div>
                </div>
              </li>
            ))}
      </ul>
    </div>
  );
};

export default LatestFiveUsers;
