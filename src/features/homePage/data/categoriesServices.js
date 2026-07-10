export const fetchTags = async () => {
    try {
      const response = await fetch("https://tamkeen-dev.com/api/terms/tags");
      if (!response.ok) {
        throw new Error("Failed to fetch tags");
      }
      return await response.json();
    } catch (error) {
      console.error("Error fetching tags:", error);
      return [];
    }
  };
  