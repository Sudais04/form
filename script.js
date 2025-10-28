//Abdul Rehman Sudais

// external js file
function highlight(element) {
    element.style.backgroundColor = "#e0f7fa";
}

function validateForm() {
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const dob = new Date(document.getElementById("dob").value);
    const today = new Date();
    const gender = document.querySelector("input[name='gender']:checked");
    const terms = document.getElementById("terms").checked;

    if (!firstName || !lastName) {
        alert("First and last name are required.");
        return false;
    }

    if (!gender) {
        alert("Please select a gender.");
        return false;
    }

    if (!terms) {
        alert("You must agree to the terms and conditions.");
        return false;
    }

    if (dob >= today) {
        alert("Date of birth cannot be in the future.");
        return false;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}
