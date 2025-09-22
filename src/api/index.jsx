export const getposts = async () => {
  const response = await fetch("https://randomuser.me/api/?results=50", {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch posts: " + response.statusText);
  }

  const data = await response.json();
  return data;
};
