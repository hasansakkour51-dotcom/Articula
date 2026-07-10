const uploadImageApi = 'https://tamkeen-dev.com/api/file/upload/node/blog/field_image?_format=json'
const sessionCSRF = 'https://tamkeen-dev.com/api/session/token'
const credential = {
    user: localStorage.getItem("name"),
    pass: localStorage.getItem("password") 
   }

   const auth = "Basic " + btoa(credential.user + ":" + credential.pass);

export const uploadImage = async (image) => {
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
    const response2 = await fetch(uploadImageApi, {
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
