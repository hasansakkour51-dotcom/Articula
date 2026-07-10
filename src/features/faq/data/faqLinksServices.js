export async function fetchFaqLinks() {
  try {
    const res = await fetch("https://tamkeen-dev.com/api/terms/faq-category", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch FAQ categories");
    }

    const data = await res.json();
    return data; // بيرجع Array فيه عناصر {id, name}
  } catch (err) {
    console.error("Error fetching FAQ categories:", err);
    return err;
  }
}
