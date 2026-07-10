export const fetchArticles = async () => {
    try {    
      const API_BASE = "https://tamkeen-dev.com/api";

      const csrfRes = await fetch(`${API_BASE}/session/token`, {
        credentials: "include"
      });
  
      const csrfToken = await csrfRes.text();
  
      const username = localStorage.getItem("name"); 
      const password = localStorage.getItem("password");   
      const token = btoa(`${username}:${password}`);
      const response = await fetch("https://tamkeen-dev.com/api/blogs-api", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${token}`, 
          "X-CSRF-Token": csrfToken
        },
      });
      if (!response.ok) {
        throw new Error("Failed to fetch articles");
      }
      const data = await response.json();
      return data.rows;
    } catch (error) {
      console.error("Error fetching articles:", error);
      return [];
    }
  };