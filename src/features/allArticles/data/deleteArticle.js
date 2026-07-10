const mainUrl ="https://tamkeen-dev.com/api/node/"  

export const deleteArticle = async (id) => {
    try {
      const username = localStorage.getItem("name");
      const password = localStorage.getItem("password");   
      const token = btoa(`${username}:${password}`);
  
      const url = `${mainUrl}/${id}?_format=json`;
  
      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${token}`, 
          "X-CSRF-Token": localStorage.getItem("token") 
        },
      });
  
      if (!response.ok) {
        throw new Error("Failed to delete article");
      }
  
      return true;
    } catch (error) {
      console.error("Error deleting article:", error);
      return false;
    }   
  };
  