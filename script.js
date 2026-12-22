
const form = document.getElementById("registerForm");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const passwordInput = document.getElementById("password");
const passwordToggle = document.getElementById("passwordToggle");

// Password eye toggle
passwordToggle.addEventListener("click", () => {

    const isPasswordHidden = passwordInput.type === "password";

    passwordInput.type = isPasswordHidden ? "text" : "password";

    passwordToggle.classList.toggle("is-visible", isPasswordHidden);

    passwordToggle.setAttribute("aria-pressed", String(isPasswordHidden));

    passwordToggle.setAttribute(
        "aria-label",
        isPasswordHidden ? "Hide password" : "Show password"
    );
});

// Display messages
function showMessage(text, type) {

    message.textContent = text;
    message.className = `message ${type}`;
    message.hidden = false;

}

// Registration form
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = "Registering...";

    message.hidden = true;

    const userData = {

        name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim().toLowerCase(),

        password: passwordInput.value

    };

    try {

        const response = await fetch(
            "http://localhost:3000/api/register",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(userData)
            }
        );

        const result = await response.json();

        // Successful registration
        if (response.status === 201 && result.success) {

            showMessage(result.message, "success");

            form.reset();

            passwordInput.type = "password";

            passwordToggle.classList.remove("is-visible");

            passwordToggle.setAttribute("aria-pressed", "false");

            passwordToggle.setAttribute(
                "aria-label",
                "Show password"
            );

        }

        // Existing email
        else if (response.status === 409) {

            showMessage(result.message, "error");

        }

        // Other errors
        else {

            showMessage(
                result.message || "Registration failed",
                "error"
            );

        }

    } catch (error) {

        console.error("Frontend Error:", error);

        showMessage(
            "Server connection failed. Please try again.",
            "error"
        );

    } finally {

        submitBtn.disabled = false;
        submitBtn.textContent = "Register";

    }

});
