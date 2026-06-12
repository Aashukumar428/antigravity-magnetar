const API_BASE_URL =
"http://localhost:3000/api";

export async function loginUser(
  username,
  password
) {

  const response =
  await fetch(
    `${API_BASE_URL}/auth/login`,
    {
      method: "POST",

      headers: {
        "Content-Type":
        "application/json"
      },

      body: JSON.stringify({
        username,
        password
      })
    }
  );

  const data =
  await response.json();

  if(!response.ok){
    throw new Error(
      data.error ||
      "Login failed"
    );
  }

  return data;
}