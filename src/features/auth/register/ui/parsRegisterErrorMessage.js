export const parseRegisterErrorMessage = (message) => {
    if (!message) return [];
  
    // Split by new lines
    const lines = message.split("\n");
  
    // Remove the first line (technical info)
    const filtered = lines.filter(
      (line) => line && !line.startsWith("Unprocessable Entity")
    );
  
    // Clean up each line
    return filtered.map((line) => {
      if (line.includes("name:")) {
        return "This username is already taken. Please choose another.";
      }
      if (line.includes("mail:")) {
        return "This email address is already registered. Try logging in or use a different email.";
      }
      return line; // fallback
    });
  };
  // services/uploadUserPicture.js
