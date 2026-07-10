export const fetchAllCategories = async () => {
    try {
      const response = await fetch("https://tamkeen-dev.com/api/terms/category", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }
  
      const data = await response.json();
      console.log(data);
    return data;
    } catch (error) {
      console.error("Error fetching categories:", error);
      return [];
    }
  };
  