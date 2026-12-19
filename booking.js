const params = new URLSearchParams(window.location.search);

// ---------- AUTO-FILL FROM CALENDAR ----------
const eventParam = params.get("event");
const dateParam = params.get("date");

if (eventParam) {
    const dropdown = document.getElementById("event-select");
    if (dropdown) dropdown.value = decodeURIComponent(eventParam);
}

if (dateParam) {
    const dateInput = document.getElementById("event-date");
    if (dateInput) dateInput.value = decodeURIComponent(dateParam);
}

// ---------- FORM SUBMISSION ----------
const form = document.getElementById("booking-form");

if (form) {
    form.addEventListener("submit", function (e) {

        // Let browser handle validation first
        if (!form.checkValidity()) {
            return;
        }

        e.preventDefault(); // stop actual submission

        // Only the event and date are needed for the confirmation page URL.
        // (Name and email are validated by the browser but deliberately not read or put in the URL,
        // as personal details should not be exposed in a web address.)
        const event = document.getElementById("event-select").value;
        const date = document.getElementById("event-date").value;

        // Redirect to confirmation page
        const query = new URLSearchParams({
            event,
            date
        });

        window.location.href = `booking-confirmation.html?${query.toString()}`;
    });
}