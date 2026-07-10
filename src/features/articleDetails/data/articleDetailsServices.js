// src/services/articlesApi.js
const BASE_URL = "https://tamkeen-dev.com/api";

const username = localStorage.getItem("name"); 
const password = localStorage.getItem("password");   
const token = btoa(`${username}:${password}`);

export const fetchArticleById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/node/${id}?_format=json`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Basic ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch article");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching article:", error);
    return null;
  }
};

export const fetchAllArticles = async (params = {}) => {
  try {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${BASE_URL}/blogs-api-current-user?${queryString}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Basic ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch articles");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching articles:", error);
    return { rows: [], pager: { total_pages: 1 } };
  }
};
