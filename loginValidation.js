document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM fully loaded!");
  
    // Helper function to create or update error messages
    function setError(elementId, message) {
      let errorElement = document.querySelector(`#${elementId} + .error-message`);
      if (!errorElement) {
        // Create error message if it doesn't exist
        errorElement = document.createElement("div");
        errorElement.classList.add("error-message");
        errorElement.style.color = "red";
        errorElement.style.fontSize = "0.9em";
        const inputElement = document.getElementById(elementId);
        inputElement.parentNode.appendChild(errorElement);
      }
      errorElement.textContent = message;
    }
  
    // Helper function to clear error messages
    function clearError(elementId) {
      const errorElement = document.querySelector(`#${elementId} + .error-message`);
      if (errorElement) {
        errorElement.textContent = "";
      }
    }
  
    // Email validation function
    function validateEmail(email) {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(email);
    }
  
    // Sign In Form Validation
    const signInButton = document.getElementById("submitl");
    if (signInButton) {
      signInButton.addEventListener("click", (e) => {
        e.preventDefault();
        const email = document.getElementById("emaill").value.trim();
        const password = document.getElementById("passl").value.trim();
  
        let hasError = false;
  
        if (!email || !validateEmail(email)) {
          setError("emaill", "Please enter a valid email.");
          hasError = true;
        } else {
          clearError("emaill");
        }
  
        if (!password) {
          setError("passl", "Password cannot be empty.");
          hasError = true;
        } else {
          clearError("passl");
        }
  
        if (!hasError) {
          alert("Sign In Successful!");
          // Add your sign-in logic here
        }
      });
    }
  
    // Sign Up Form Validation
    const signUpButton = document.getElementById("submit");
    if (signUpButton) {
      signUpButton.addEventListener("click", (e) => {
        e.preventDefault();
        const username = document.getElementById("user").value.trim();
        const password = document.getElementById("pass").value.trim();
        const repeatPassword = document.getElementById("passr").value.trim();
        const email = document.getElementById("email").value.trim();
  
        let hasError = false;
  
        if (!username) {
          setError("user", "Username cannot be empty.");
          hasError = true;
        } else {
          clearError("user");
        }
  
        if (!email || !validateEmail(email)) {
          setError("email", "Please enter a valid email.");
          hasError = true;
        } else {
          clearError("email");
        }
  
        if (!password) {
          setError("pass", "Password cannot be empty.");
          hasError = true;
        } else {
          clearError("pass");
        }
  
        if (password !== repeatPassword) {
          setError("passr", "Passwords do not match.");
          hasError = true;
        } else {
          clearError("passr");
        }
  
        if (!hasError) {
          alert("Sign Up Successful!");
          // Add your sign-up logic here
        }
      });
    }
  });
  