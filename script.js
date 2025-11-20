document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registrationForm");

    function showError(id, message) {
        const element = document.getElementById(id);
        element.textContent = message;
    }

    function validate() {
    let valid = true;

    const name = document.getElementById("name").value.trim();
    if (name.length < 2) {
        showError("nameError", "Name is required");
        valid = false;
    }

    const mobile = document.getElementById("mobile").value.trim();
    if (!/^[0-9]{10}$/.test(mobile)) {
        showError("mobileError", "Enter valid 10-digit number");
        valid = false;
    }

    const email = document.getElementById("email").value.trim();
    if (email === "" || !/^\S+@\S+\.\S+$/.test(email)) {
        showError("emailError", "Enter valid email address");
        valid = false;
    }

    const dob = document.getElementById("dob").value;
    if (dob === "") {
        showError("dobError", "Select date of birth");
        valid = false;
    }

    const gender = document.querySelector('input[name="gender"]:checked');
    if (!gender) {
        showError("genderError", "Select gender");
        valid = false;
    }

    const city = document.getElementById("city").value;
    if (city === "") {
        showError("cityError", "Select your city");
        valid = false;
    }

    const languages = document.querySelectorAll('input[type="checkbox"]:checked');
    if (languages.length === 0) {
        showError("languagesError", "Select at least one language");
        valid = false;
    }

    const address = document.getElementById("address").value.trim();
    if (address.length < 10) {
        showError("addressError", "Enter full address");
        valid = false;
    }

    const resume = document.getElementById("resume").files.length;
    if (resume === 0) {
        showError("resumeError", "Upload resume");
        valid = false;
    }

    return valid;
}

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const errors = document.querySelectorAll(".error-message");
        errors.forEach(e => e.textContent = "");

        if (validate()) {
            alert("Form Submitted Successfully!");
            form.reset();
        }
    });
});
