const mainUrl ="https://tamkeen-dev.com/api/blogs-api"  

const getCsrfToken = async () => {
  const response = await fetch("https://tamkeen-dev.com/api/session/token", {
    method: "GET",
    credentials: "include"
  });
  return await response.text();
};
export const fetchAllArticles = async ( params = {}) => {
    try {
      const username = localStorage.getItem("name");   
      const password = localStorage.getItem("password");   
      const token = btoa(`${username}:${password}`);
      const csrfToken = await getCsrfToken();
      // Build query string from params object
      const queryString = new URLSearchParams(params).toString();
      const url = `${mainUrl}?${queryString}`;
  
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${token}`, 
          "X-CSRF-Token": csrfToken 
          
        },
        credentials: "include"
      });
  
      if (!response.ok) {
        throw new Error("Failed to fetch articles,check your internet connection , or contact us to find your problem");
      }
  
      const data = await response.json();
      console.log(data)
      return data;
    } catch (error) {
      console.error("Error fetching articles:", error);
      return error;
    }
  };
  