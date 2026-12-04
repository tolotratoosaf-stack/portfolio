const API_URL = "http://localhost/project/portfolio02/portfolio/server/api";

export default async function ApiFetch(path, option = {}) {
  const response = await fetch(`${API_URL}/${path}`, {
    ...option,
    headers: {
      "Content-Type": "application/json",
      ...option.headers,
    },
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) throw new Error(data.message || "Une erreur est survenue");

  return data;
}
