export const fetchAllTags = async () => {
    try {
      const response = await fetch("https://tamkeen-dev.com/api/terms/tags", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      if (!response.ok) {
        throw new Error("Failed to fetch Tags");
      }
  
      const data = await response.json();      console.log(data);

      return data;
    } catch (error) {
      console.error("Error fetching Tags:", error);
      return [];
    }
  };
  