const typeSelect = document.getElementById("type");
const extraField = document.getElementById("extraField");
const extraLabel = document.getElementById("extraLabel");
const extraInput = document.getElementById("extraInput");

typeSelect.addEventListener("change", () => {
    extraField.classList.remove("hidden");

    if (typeSelect.value === "student") {
        extraLabel.textContent = "Student I#";
        extraInput.value = "";
        extraInput.placeholder = "123456789";
    }
    else if (typeSelect.value === "guest") {
        extraLabel.textContent = "Access Code";
        extraInput.value = "";
        extraInput.placeholder = "EVENT131";
    }
    else {
        extraField.classList.add("hidden");
    }
});

document.getElementById("eventForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const errorsDiv = document.getElementById("errors");
    const successDiv = document.getElementById("success");

    errorsDiv.innerHTML = "";
    successDiv.innerHTML = "";

    let errors = [];

    const selectedDate = new Date(document.getElementById("eventDate").value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate <= today) {
        errors.push("Event date must be later than today.");
    }

    if (typeSelect.value === "student") {
        const idPattern = /^\d{9}$/;

        if (!idPattern.test(extraInput.value)) {
            errors.push("Student I# must be exactly 9 digits.");
        }
    }

    if (typeSelect.value === "guest") {
        if (extraInput.value !== "EVENT131") {
            errors.push("Guest access code must be EVENT131.");
        }
    }

    if (typeSelect.value === "") {
        errors.push("Please select Student or Guest.");
    }

    if (errors.length > 0) {
        errorsDiv.innerHTML =
            "<ul><li>" + errors.join("</li><li>") + "</li></ul>";
        return;
    }

    successDiv.innerHTML = `
        Registration Successful!<br><br>
        Ticket Information:<br>
        Event Pass Confirmed<br>
        Check-in at registration desk<br>
        Bring photo identification
    `;

    this.reset();
    extraField.classList.add("hidden");
});