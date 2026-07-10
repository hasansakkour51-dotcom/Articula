import { Link, NavLink } from "react-router-dom";
import "../css/dashboard.css";

const Sidebar = () => {
  return (
    <div className="sidebar" data-aos="fade-in">
      <h3>Dashboard</h3>
      <ul>
        <li>
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/users"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
             Users List
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/dashboard/latestUsers"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Latest Users
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/dashboard/articles"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Latest Articles
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/faqs"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            FAQs
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard/statistics"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Statistics
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
