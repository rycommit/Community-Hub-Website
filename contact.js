let currentStep = 1;

const form = document.getElementById("contact-form");
const step1 = document.getElementById("step-1");
const step2 = document.getElementById("step-2");

const nextBtn = document.getElementById("next-btn");
const backBtn = document.getElementById("back-btn");

const progress = document.getElementById("progress");
const progressText = document.getElementById("progress-text");

// ---------- NEXT BUTTON ----------
if (nextBtn) {
    nextBtn.addEventListener("click", function () {

        const name = document.getElementById("name");
        const contact = document.getElementById("contact");

        // Validate ONLY step 1 fields
        if (!name.checkValidity() || !contact.checkValidity()) {
            name.reportValidity();
            contact.reportValidity();
            return;
        }

        // Move to step 2
        step1.classList.remove("active");
        step2.classList.add("active");

        currentStep = 2;

        progress.style.width = "100%";
        progressText.textContent = "Progress (2/2)";
    });
}

// ---------- BACK BUTTON ----------
if (backBtn) {
    backBtn.addEventListener("click", function () {

        step2.classList.remove("active");
        step1.classList.add("active");

        currentStep = 1;

        progress.style.width = "50%";
        progressText.textContent = "Progress (1/2)";
    });
}

// ---------- FINAL SUBMIT ----------
if (form) {
    form.addEventListener("submit", function (e) {

        if (currentStep === 2) {

            if (!form.checkValidity()) {
                return;
            }

            e.preventDefault();

            // No data needs passing to the confirmation page, so redirect straight to it
            // (this also avoids a stray "?" being left on the end of the URL)
            window.location.href = "contact-confirmation.html";
        }
    });
}