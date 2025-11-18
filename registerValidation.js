document.addEventListener("DOMContentLoaded", () => {
    console.log("NGO Registration Form Loaded");
  
    // Helper function to set error messages
    function setError(inputId, message) {
      const inputElement = document.getElementById(inputId);
      let errorElement = document.querySelector(`#${inputId} + .error-message`);
  
      if (!errorElement) {
        errorElement = document.createElement("div");
        errorElement.classList.add("error-message");
        errorElement.style.color = "red";
        errorElement.style.fontSize = "0.9em";
        inputElement.parentNode.appendChild(errorElement);
      }
  
      errorElement.textContent = message;
    }
  
    // Helper function to clear error messages
    function clearError(inputId) {
      const errorElement = document.querySelector(`#${inputId} + .error-message`);
      if (errorElement) {
        errorElement.textContent = "";
      }
    }
  
    // Validate email format
    function validateEmail(email) {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(email);
    }
  
    // Validate phone number format (basic)
    function validatePhone(phone) {
      const regex = /^[0-9]{10}$/; // Matches exactly 10 digits
      return regex.test(phone);
    }
  
    // Validate name fields to ensure they contain only letters and spaces
    function validateName(name) {
      const regex = /^[a-zA-Z\s]+$/;
      return regex.test(name);
    }
  
    // Validate postal/zip codes to ensure they contain only numbers
    function validatePostalCode(postal) {
      const regex = /^[0-9]+$/;
      return regex.test(postal);
    }
  
    // Validate form inputs
    const form = document.querySelector("form");
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Prevent form submission until validation is passed
  
      // Collect form inputs
      const firstName = document.getElementById("firstname").value.trim();
      const lastName = document.getElementById("lastname").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const address = document.getElementById("address").value.trim();
      const state = document.getElementById("state").value.trim();
      const country = document.getElementById("country").value.trim();
      const post = document.getElementById("post").value.trim();
      const area = document.getElementById("area").value.trim();
      const termsChecked = document.getElementById("supportCheckbox").checked;
  
      let hasError = false;
  
      // Validation logic
      if (!firstName) {
        setError("firstname", "First name is required.");
        hasError = true;
      } else if (!validateName(firstName)) {
        setError("firstname", "First name can only contain letters and spaces.");
        hasError = true;
      } else {
        clearError("firstname");
      }
  
      if (!lastName) {
        setError("lastname", "Last name is required.");
        hasError = true;
      } else if (!validateName(lastName)) {
        setError("lastname", "Last name can only contain letters and spaces.");
        hasError = true;
      } else {
        clearError("lastname");
      }
  
      if (!email) {
        setError("email", "Email is required.");
        hasError = true;
      } else if (!validateEmail(email)) {
        setError("email", "Please enter a valid email address.");
        hasError = true;
      } else {
        clearError("email");
      }
  
      if (!phone) {
        setError("phone", "Phone number is required.");
        hasError = true;
      } else if (!validatePhone(phone)) {
        setError("phone", "Phone number must be exactly 10 digits.");
        hasError = true;
      } else {
        clearError("phone");
      }
  
      if (!address) {
        setError("address", "Address is required.");
        hasError = true;
      } else {
        clearError("address");
      }
  
      if (!state) {
        setError("state", "State/Province is required.");
        hasError = true;
      } else {
        clearError("state");
      }
  
      if (!country) {
        setError("country", "Country is required.");
        hasError = true;
      } else {
        clearError("country");
      }
  
      if (!post) {
        setError("post", "Postal/Zip Code is required.");
        hasError = true;
      } else if (!validatePostalCode(post)) {
        setError("post", "Postal/Zip Code must contain only numbers.");
        hasError = true;
      } else {
        clearError("post");
      }
  
      if (!area) {
        setError("area", "Area Code is required.");
        hasError = true;
      } else if (!validatePostalCode(area)) {
        setError("area", "Area Code must contain only numbers.");
        hasError = true;
      } else {
        clearError("area");
      }
  
      if (!termsChecked) {
        setError("supportCheckbox", "You must agree to the terms.");
        hasError = true;
      } else {
        clearError("supportCheckbox");
      }
  
      // If no errors, submit the form
      if (!hasError) {
        alert("Form submitted successfully!");
        form.submit(); // Uncomment this line if you want to enable actual form submission
      }
    });
});
