// api.js
const username = localStorage.getItem("name"); 
const password = localStorage.getItem("password");   
const token = btoa(`${username}:${password}`);
const userId = localStorage.getItem("uid")
const API_BASE = "https://tamkeen-dev.com/api";

export async function getUserById() {
    try {
      
      const csrfRes = await fetch(`${API_BASE}/session/token`, {
        credentials: "include"
      });
  
      const csrfToken = await csrfRes.text();
  
     
      const userId = localStorage.getItem("uid");
  
      
      const res = await fetch(`${API_BASE}/user/${userId}?_format=json`, {
        method: "GET",
        credentials: "include", 
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${token}`,
          "X-CSRF-Token": csrfToken   
        }
      });
  
      if (!res.ok) throw new Error("Failed to fetch user");
  
      return await res.json();
    } catch (err) {
      throw err;
    }
  }
  

export async function updateUser(payload) {
  try {
    const res = await fetch(`${API_BASE}/user/${userId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json",
        "Authorization": `Basic ${token}`,
        "X-CSRF-Token": csrfToken   
       },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to update user");
    return await res.json();
  } catch (err) {
    throw err;
  }
}
