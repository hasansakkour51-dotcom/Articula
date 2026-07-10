const mainUrl ="https://tamkeen-dev.com/api/node?_format=json"  


export const addArticle = async (title,body,image,tagId,categoryId,galleryImagesIds) => {
    try {
      const username = localStorage.getItem("name"); 
      const password = localStorage.getItem("password");   
      const token = btoa(`${username}:${password}`);
   
       
      const url = `${mainUrl}`;
  const bodyJson = {
    "type": [{
      "target_id": "blog"
    }],
    "title": [{
      "value": title
    }],
    "body": [{
      "value": body,
      "format": "basic_html"
    }],
    "field_image": [{
      "target_id": image
    }],
    // we will make it optional ..
    "field_gallery": galleryImagesIds?.map((id) => ({
  target_id: id
})),
    "field_tags": [{
      "target_id": tagId
    }, {
      "target_id": tagId
    }],
    "field_category": [{
      "target_id": categoryId
    }]
  }
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${token}`, 
          "X-CSRF-Token": localStorage.getItem("token")
        },  
      body: JSON.stringify(bodyJson)
      });
  
      if (!response.ok) {
        throw new Error("Failed to add article");
      }
  
      return true;
    } catch (error) {
      console.error("Error adding article:", error);
      return false;
    }   
  };