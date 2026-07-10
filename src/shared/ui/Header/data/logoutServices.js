const mainUrl = "https://tamkeen-dev.com/api/user/logout?_format=json&token=";

export const logout = async () => {
    try {
        const cachedLogoutToken = localStorage.getItem("logoutToken");
        if (!cachedLogoutToken) {
          return { success: false, message: "No logout token found" };
        }
        
      const response = await fetch(`${mainUrl}${cachedLogoutToken}`, {
        method: "POST",
        headers: { "Content-Type": "application/json"  ,
          "credentials": "include"

        },
        credentials: "include"
      });
  
      let data = null;
      if (response.status !== 204) {
        data = await response.json(); 
      }
  
      if (!response.ok) {
        throw new Error(data?.message || "Logout failed");
      }
      console.log("Logout status:", response.status);

      return { success: true, data };
    } catch (error) {

      return { success: false, message: error.message };
    }
  };
  
