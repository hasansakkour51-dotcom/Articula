export const fetchTestimonials = async () => {
    try {
      const response = await fetch("https://tamkeen-dev.com/api/terms/category");
      if (!response.ok) {
        throw new Error("Failed to fetch Job");
      }
      return await response.json();
    } catch (error) {
      console.error("Error fetching Job:", error);
      return [];
    }
  };
  