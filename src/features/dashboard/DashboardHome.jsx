import React, { useEffect, useState } from "react";
import StatsCard from "./Components/StatsCard";
import { getUsersList } from "./data/totalUsers";
import { getArticlesList } from "./data/getTotalArticles";
import { fetchFaq } from "./data/getFaqsList";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaUsers,
  FaNewspaper,
  FaQuestionCircle,
  FaChartBar,
} from "react-icons/fa";
import "./css/dashboard.css";
const DashboardHome = () => {
  const [stats, setStats] = useState({
    usersCount: 0,
    articlesCount: 0,
    faqsCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);

        //Users
        const usersRes = await getUsersList(0);
        const usersCount = usersRes.success ? usersRes.totalUsers : 0;

        //Articles
        const articlesRes = await getArticlesList(0, 5);
        const articlesCount = articlesRes.success
          ? articlesRes.totalArticles
          : 0;

        //FAQs
        const faqsRes = await fetchFaq();

        let faqsCount = 0;

        if (Array.isArray(faqsRes)) {
          faqsCount = faqsRes.length;
        }

        setStats({
          usersCount,
          articlesCount,
          faqsCount,
        });
      } catch (err) {
        console.error("Error fetching stats", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="dashboardContainer">
      <h2 className="dashboardTitle mb-4">
        <FaChartBar style={{ marginRight: "8px", color: "#6a4bc3" }} />
        Dashboard Overview
      </h2>
      <div className="statsGrid">
        {loading ? (
          <ul
            className="d-grid gap-3"
            style={{
              gridTemplateColumns: "repeat(1, 1fr)",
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
        ) : (
          <>
            <StatsCard
              title="Total Users"
              value={stats.usersCount}
              icon={<FaUsers size={28} color="#1d2a6d" />}
            />
            <StatsCard
              title="Total Articles"
              value={stats.articlesCount}
              icon={<FaNewspaper size={28} color="#34495e" />}
            />
            <StatsCard
              title="Total FAQs"
              value={stats.faqsCount}
              icon={<FaQuestionCircle size={28} color="#e67e22" />}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default DashboardHome;
