const mainUrl = "https://tamkeen-dev.com/api/user/login?_format=json";

export const login = async (userName , password) => {
  
  try {
    const bodyJson ={
        "name": userName,
        "pass": password
    }
    
    const response = await fetch(mainUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyJson)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "login failed");
    }
 console.log(data);
    return { success: true, data };
  } catch (error) {
    return { success: false, message: error.message };
  }
};
