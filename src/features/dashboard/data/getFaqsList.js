export const fetchFaq = async () => {
    try {
      const response = await fetch("https://tamkeen-dev.com/api/faq-list");
      if (!response.ok) {
        throw new Error("Failed to fetch faq");
      }
      return await response.json();
    } catch (error) {
      console.error("Error fetching faq:", error);
      return [];
    }
  };
  