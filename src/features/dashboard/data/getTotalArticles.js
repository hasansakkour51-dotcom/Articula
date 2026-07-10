const API_BASE = "https://tamkeen-dev.com/api";

export const getArticlesList = async (page = 0, itemsPerPage = 5) => {
  try {
    
    const getCsrfToken = async () => {
      const response = await fetch(`${API_BASE}/session/token`, {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Failed to fetch CSRF token");
      }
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
      `${API_BASE}/blogs-api?items_per_page=${itemsPerPage}&page=${page}&_format=json&sort_by=created_date&sort_order=DESC`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken,
          "Authorization": `Basic ${token}`,
        },
        credentials: "include",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Response status:", response.status, "Response body:", data);
      throw new Error(data.message || "Fetching articles list failed");
    }

    return {
      success: true,
      data: data.rows || [],
      pager: data.pager || null,
      totalArticles: data.pager ? Number(data.pager.total_items) : 0,
    };
  } catch (error) {
    console.error("Error fetching articles list:", error.message);
    return { success: false, message: error.message, totalArticles: 0 };
  }
};
