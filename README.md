# Thrive Together – Community Wellbeing Hub Website

A multi-page, responsive website prototype for a fictional Community Wellbeing Hub, built with plain HTML, CSS and JavaScript (no frameworks or build tools). Residents can browse local services, view events on a calendar, book places and get in touch.

Developed for the Human-Computer Interaction and Web Development module of my BSc Computer Science degree at Coventry University, the site is designed around usability principles to suit users of all ages and levels of digital literacy.

## Key Features

- **Service directory** – responsive card-based grid, with a "Book Now" link on each card that pre-selects the event on the booking form
- **Dynamic calendar** – month-by-month calendar generated with JavaScript; clicking an event opens the booking form with the event and date pre-filled
- **Pre-filled booking form** – data is passed between pages via URL query parameters, reducing the effort needed to book
- **Multi-step contact form** – two-step wizard with a progress indicator, per-step validation and back/next navigation
- **Responsive layout** – CSS Grid, Flexbox and media queries, with a hamburger menu on small screens
- **Confirmation pages** – clear feedback after a booking or contact submission
- **News page** – main headline plus secondary community news items

## Technologies and Skills Demonstrated

### Technologies Used

- **HTML5** – semantic page structure, form elements and built-in validation attributes
- **CSS3** – Flexbox, CSS Grid, media queries, transitions
- **JavaScript (ES6)** – DOM manipulation, event listeners, template literals, `URLSearchParams`, `Date` object
- **Google Fonts** – Poppins (headings) and Open Sans (body text)

### Skills Demonstrated

**Web development**
- Building a consistent multi-page site with a shared header, navigation and stylesheet
- Responsive design using CSS Grid, Flexbox and media queries, including a mobile hamburger menu
- Generating a dynamic calendar in JavaScript from a date object and a data structure of events
- Passing data between pages using URL query parameters (`URLSearchParams`, `encodeURIComponent`) to pre-fill forms
- Building a multi-step form with per-step validation using the browser's Constraint Validation API (`checkValidity` / `reportValidity`)
- Updating a progress indicator dynamically as the user moves through a form

**HCI and usability**
- Applying usability principles to interface structure: consistent navigation, clear labelling and visible indication of the current page
- Reducing user effort with pre-filled forms and a clear path from browsing to booking
- Giving feedback to users through progress indicators and confirmation pages
- Considering a wide audience, including varied ages and digital literacy levels, when making layout and interaction choices
- Exploring multiple UI design options and justifying the chosen one

**General**
- Structuring and commenting code so it can be explained and maintained
- Working from a requirements brief and mapping each requirement to a feature

## Project Background and Design Approach

The scenario was a website for a local authority's new Community Wellbeing Hub. The site needed to give residents of all ages and digital literacy levels a central place to find local health and wellbeing services, see upcoming events, book places and get in touch.

The prototype was designed around Human-Computer Interaction (HCI) and usability principles. Several UI approaches were explored during design, and the final build implements these patterns:

- **Card-based layout** for the service directory
- **Hamburger menu** for mobile navigation
- **Calendar view** for browsing and selecting events
- **Multi-step (wizard-style) form** with a progress bar on the contact page
- **Pre-filled booking form**, populated when a user selects an event from the calendar or service directory

## Pages

| Page | File | What it does |
|---|---|---|
| Homepage | `index.html` | Hero banner, short introduction to the hub and quick-action buttons |
| Service Directory | `services.html` | Responsive grid of service cards, each with a "Book Now" link that pre-selects the event on the booking form |
| Calendar | `calendar.html` | Month-by-month calendar generated with JavaScript. Clicking an event goes to the booking form with the event and date pre-filled |
| Booking | `booking.html` | Booking form (name, email, event, date) with built-in browser validation |
| Booking confirmation | `booking-confirmation.html` | Confirmation message after a successful booking |
| Contact Us | `contact.html` | Two-step contact form with progress indicator, validation per step and back/next navigation |
| Contact confirmation | `contact-confirmation.html` | Confirmation message after a successful submission |
| News | `news.html` | Main headline plus secondary community news items |

## Project Structure

```
.
├── index.html
├── services.html
├── calendar.html
├── booking.html
├── booking-confirmation.html
├── contact.html
├── contact-confirmation.html
├── news.html
├── style.css              # Shared styles for every page
├── script.js              # Shared script (hamburger menu toggle)
├── calendar.js            # Calendar rendering and event data
├── booking.js             # Booking form pre-fill and submission handling
├── contact.js             # Multi-step contact form logic
└── images/                # Hero, service card images and favicon
```

## How to Run

No installation or build step is needed.

**Option 1 – Open directly**
1. Download or clone the repository.
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).

**Option 2 – Local server (optional)**
- With VS Code: install the *Live Server* extension, right-click `index.html` and choose **Open with Live Server**.
- With Python installed, run this in the project folder, then visit `http://localhost:8000`:
  ```bash
  python -m http.server 8000
  ```

## Exploring the Prototype

1. Start on the **Homepage** and use the navigation bar (or hamburger menu on small screens) to move between pages.
2. On the **Calendar** page, use the ◀ ▶ buttons to move between months. **Events only exist in April and May 2026**, so navigate to those months to see them. Click an event to go to the booking form with the event and date already filled in.
3. On the **Service Directory**, click **Book Now** on any card to open the booking form with that event pre-selected.
4. On the **Contact Us** page, complete step 1 (name and email), press **Next**, then complete step 2 and submit.
5. To test responsiveness, resize the browser window below 768px wide (or use your browser's developer tools device toolbar).

## Known Limitations

This is a front-end prototype, so:

- Form submissions are **not stored or sent anywhere**. The booking and contact forms validate input and then redirect to a confirmation page.
- Events are **hard-coded** in `calendar.js` rather than loaded from a database or API.
- There is no user login or backend.

## Possible Future Improvements

- Connect the forms to a backend or database so bookings and enquiries are stored
- Load event data from a JSON file or API instead of hard-coding it
- Add an accordion-style grouping to the service directory
- Carry out a full accessibility audit (keyboard navigation, screen reader testing, colour contrast checks)
- Add a community success stories section with more content
