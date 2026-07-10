const uploadGalleryImageApi ='https://tamkeen-dev.com/api/file/upload/node/blog/field_gallery?_format=json'
const sessionCSRF = 'https://tamkeen-dev.com/api/session/token'
const username = localStorage.getItem("name"); 
const password = localStorage.getItem("password");   
const token = btoa(`${username}:${password}`);


   

export const uploadGalleryImage = async (image) => {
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
    const response2 = await fetch(uploadGalleryImageApi, {
        method: "POST",
        headers: {
          'Content-Type': 'application/octet-stream',
          'X-CSRF-Token': csrfToken,
          'Authorization': `Basic ${token}`,
          // we will protect the name ..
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
