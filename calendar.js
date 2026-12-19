const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("month-year");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let date = new Date();

const events = {
    "2026-04-05": ["Yoga Nada with Voice Bath"],
    "2026-04-15": ["Stop Make a Change - Mental Health & Wellbeing Event"],
    "2026-04-20": ["April Run Club at Kip & Nook"],
    "2026-04-23": ["'Highland Cow' Painting Workshop"],
    "2026-04-26": ["Nature Inspired Creative/Craft Retreat Day in a Tipi"],
    "2026-04-30": ["Rethinking Dietary Patterns and Cancer Risk"],

    "2026-05-03": ["Yoga Nada with Voice Bath"],
    "2026-05-13": ["Stop Make a Change - Mental Health & Wellbeing Event"],
    "2026-05-18": ["April Run Club at Kip & Nook"],
    "2026-05-21": ["'Highland Cow' Painting Workshop"],
    "2026-05-24": ["Nature Inspired Creative/Craft Retreat Day in a Tipi"],
    "2026-05-28": ["Rethinking Dietary Patterns and Cancer Risk"],
};

function renderCalendar() {
    calendar.innerHTML = "";

    const year = date.getFullYear();
    const month = date.getMonth();

    monthYear.textContent = date.toLocaleString("default", {
        month: "long",
        year: "numeric"
    });

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    // blank days before month starts
    for (let i = 0; i < firstDay; i++) {
        calendar.innerHTML += `<div></div>`;
    }

    for (let i = 1; i <= lastDate; i++) {
        const day = document.createElement("div");
        day.classList.add("day");

        const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;

        day.innerHTML = `<div class="day-number">${i}</div>`;

        if (events[dateStr]) {
            events[dateStr].forEach(eventName => {
                const eventDiv = document.createElement("div");
                eventDiv.classList.add("event");
                eventDiv.textContent = eventName;

                eventDiv.addEventListener("click", () => {
                    window.location.href =
                        `booking.html?event=${encodeURIComponent(eventName)}&date=${encodeURIComponent(dateStr)}`;
                });

                day.appendChild(eventDiv);
            });
        }

        calendar.appendChild(day);
    }
}

prevBtn.addEventListener("click", () => {
    date.setMonth(date.getMonth() - 1);
    renderCalendar();
});

nextBtn.addEventListener("click", () => {
    date.setMonth(date.getMonth() + 1);
    renderCalendar();
});

renderCalendar();