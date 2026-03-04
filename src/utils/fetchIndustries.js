export const fetchIndustries = async () => {
  try {
    const response = await fetch("https://api.sba.gov/naics/naics.json");
    if (!response.ok) throw new Error("Failed to fetch industries");

    const data = await response.json();
    return data.map((item) => ({
      id: item.id,
      description: item.description,
    }));
  } catch (error) {
    console.error("Error fetching industries:", error);
    return [];
  }
};
