export const fetchWriters = async () => {
    try {
      const response = await fetch("https://tamkeen-dev.com/api/testimonials");
      if (!response.ok) {
        throw new Error("Failed to fetch Writers");
      }
      return await response.json();
    } catch (error) {
      console.error("Error fetching Writers:", error);
      return [];
    }
  };
  