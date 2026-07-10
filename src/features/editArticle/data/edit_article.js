const mainUrl ="https://tamkeen-dev.com/api/node/"  

const getCsrfToken = async () => {
  const response = await fetch("https://tamkeen-dev.com/api/session/token", {
    method: "GET",
    credentials: "include"
  });
  return await response.text();
};
export const editArticle = async ( id,title,body ,tagId , categoryId ) => {
    try {
      const username = localStorage.getItem("name"); 
      const password = localStorage.getItem("password");   
      const token = btoa(`${username}:${password}`);
      const csrfToken = await getCsrfToken();
       
      const url = `${mainUrl}/${id}?_format=json`;
  const bodyJson = 
    {"type": [{
        "target_id": "blog"
      }], 
      "title": [{
        "value": title.startsWith("Edited: ") ? title : "Edited: " + title
      }],
      "body": [{
        "value": body.startsWith("Edited: ") ? body : "Edited: " + body,
        "format": "full_html"
      }], 
      "field_gallery": [{
        "target_id": 202
      }, {
        "target_id": 221
      }],
      "field_tags": [{
        "target_id": tagId
      }, {
        "target_id": 2
      }, {
        "target_id": 1
      }],
      "field_category": [{
        "target_id": categoryId
      }]
    }
      const response = await fetch(url, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${token}`, 
          "X-CSRF-Token": csrfToken 
        },  
        credentials: "include",
      body: JSON.stringify(bodyJson)
      });
    console.log(response);
      if (!response.ok) {
        throw new Error("Failed to edit article");
      }
  
      return true;
    } catch (error) {
      console.error("Error editing article:", error);
      return false;
    }   
  };