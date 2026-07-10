
const mainUrl = "https://tamkeen-dev.com/api/user/registerpass?_format=json";

export const register = async (firstName, lastName, userName, email, password, phone) => {
  try {
    const bodyJson = {
      "name": { "value": userName },
      "field_name": { "value": firstName },
      "field_surname": { "value": lastName },
      "mail": { "value": email },
      "field_mobile": { "value": phone },
      "field_gender": { "target_id": 9 },
      "field_how_did_you_find_us": [
        { "target_id": 18 },
        { "target_id": 15 }
      ],
      "pass": { "value": password }
    };

    const response = await fetch(mainUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyJson)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Registration failed");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

const uploadUserImageApi = 'https://tamkeen-dev.com/api/file/upload/user/user/user_picture?_format=json'
const sessionCSRF = 'https://tamkeen-dev.com/api/session/token'


export const uploadUserImage = async (image,) => {
  const auth = "Basic " + btoa("hasan12" + ":" + "123456");
  
    const response = await fetch(sessionCSRF, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
    }
    });
    if (!response.ok) {
      throw new Error('Failed to fetch CSRF token');
    }
    const csrfToken = await response.text();
  try {
    const response2 = await fetch(uploadUserImageApi, {
        method: "POST",
        headers: {
          'Content-Type': 'application/octet-stream',
          'X-CSRF-Token': csrfToken,
          'Authorization': auth,
          'Content-Disposition': `file; filename="${encodeURIComponent(image.name)}"`
        },
        body: image,
      });
      if (!response2.ok) {
        throw new Error('Failed to upload image');
      }
      return response2.json();
  } catch (error) {
    console.error('Error uploading image:', error);
    return false;
  }
  };


