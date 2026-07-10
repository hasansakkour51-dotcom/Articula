const API_BASE = "https://tamkeen-dev.com/api";

export const getLatestFiveUsers = async () => {
    try {
      const getCsrfToken = async () => {
        const response = await fetch(`${API_BASE}/session/token`, {
          credentials: "include",
        });
        if (!response.ok) throw new Error("Failed to fetch CSRF token");
        return response.text();
      };
  
      const username = localStorage.getItem("name");
      const password = localStorage.getItem("password");
  
      if (!username || !password) {
        throw new Error("Missing credentials in localStorage");
      }
  
      const token = btoa(`${username}:${password}`);
      const csrfToken = await getCsrfToken();
  
      const response = await fetch(
        `${API_BASE}/users-list?_format=json&status=1&page=0`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "X-CSRF-Token": csrfToken,
            Authorization: `Basic ${token}`,
          },
          credentials: "include",
        }
      );
  
      const data = await response.json();
      if (!response.ok) throw new Error("Fetching users list failed");
  
      const rows = data.rows || [];
  
      
      const extractDate = (htmlString) => {
        const match = htmlString.match(/datetime="([^"]+)"/);
        return match ? new Date(match[1]) : new Date(0);
      };
  
      const sorted = rows
        .map((u) => ({ ...u, createdDate: extractDate(u.created) }))
        .sort((a, b) => b.createdDate - a.createdDate);
  
      const latestFive = sorted.slice(0, 5);
  
      return {
        success: true,
        data: latestFive,
        totalUsers: latestFive.length,
      };
    } catch (error) {
      return { success: false, message: error.message, totalUsers: 0 };
    }
  };
  