// 🟢 جلب CSRF Token
const getCsrfToken = async () => {
  const response = await fetch("https://tamkeen-dev.com/api/session/token", {
    method: "GET",
    credentials: "include"
  });
  return await response.text();
};

// 🟢 تعديل مستخدم
export const editUser = async (uid, updatedData) => {
  try {
    const username = localStorage.getItem("name"); 
    const password = localStorage.getItem("password");   
    const token = btoa(`${username}:${password}`);
    const csrfToken = await getCsrfToken();
    const response = await fetch(`https://tamkeen-dev.com/api/user/${uid}?_format=json`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": csrfToken,
        "Authorization": "Basic " + token
      },
      credentials: "include",
      body: JSON.stringify(updatedData) // البيانات الجديدة
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "Edit user failed");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// 🟢 حذف مستخدم
export const deleteUser = async (uid) => {
  try {
    const username = localStorage.getItem("name"); 
    const password = localStorage.getItem("password");   
    const token = btoa(`${username}:${password}`);
    const csrfToken = await getCsrfToken();

    const response = await fetch(`https://tamkeen-dev.com/api/user/${uid}?_format=json`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": csrfToken,
        "Authorization": "Basic " + token
      },
      credentials: "include"
    });

    let data = null;
    if (response.status !== 204) {
      data = await response.json();
    }

    if (!response.ok) {
      throw new Error(data?.message || "Delete user failed");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, message: error.message };
  }
};


export const getUsersList = async (page = 0, filters = {}) => {
  try {
    const username = localStorage.getItem("name");
    const password = localStorage.getItem("password");
    const token = btoa(`${username}:${password}`);
    const csrfToken = await getCsrfToken();

    const params = new URLSearchParams({
      _format: "json",
      status: 1,
      page: page
    });

    if (filters.name) params.append("name", filters.name);
    if (filters.surname) params.append("field_surname", filters.surname);
    if (filters.gender) params.append("field_gender", filters.gender);

    const response = await fetch(
      `https://tamkeen-dev.com/api/users-list?${params.toString()}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken,
          Authorization: "Basic " + token
        },
        credentials: "include"
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Response status:", response.status, "Response body:", data);
      throw new Error(data.message || "Fetching users list failed");
    }

    return {
      success: true,
      data: data.rows,
      pager: data.pager || null
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};
