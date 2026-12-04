/* IronForge interactive behavior */


/* =========================================================
   MOBILE MENU
========================================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

function setMenuState(isOpen) {

    if (!menuToggle || !navMenu) return;

    navMenu.classList.toggle("open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    const icon = menuToggle.querySelector("i");

    if (icon) {

        icon.classList.toggle(
            "fa-bars",
            !isOpen
        );

        icon.classList.toggle(
            "fa-xmark",
            isOpen
        );

    }
}


if (menuToggle && navMenu) {

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.addEventListener("click", () => {

        setMenuState(
            !navMenu.classList.contains("open")
        );

    });


    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            setMenuState(false);

        });

    });


    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {

            setMenuState(false);

        }

    });

}


/* =========================================================
   THEME TOGGLE
========================================================= */

const themeToggle =
    document.getElementById("themeToggle");


function updateThemeIcon() {

    if (!themeToggle) return;

    const icon =
        themeToggle.querySelector("i");

    if (!icon) return;

    const isLight =
        document.body.classList.contains(
            "light-mode"
        );

    icon.classList.toggle(
        "fa-moon",
        !isLight
    );

    icon.classList.toggle(
        "fa-sun",
        isLight
    );

}


if (themeToggle) {

    if (
        localStorage.getItem(
            "ironforge-theme"
        ) === "light"
    ) {

        document.body.classList.add(
            "light-mode"
        );

    }

    updateThemeIcon();


    themeToggle.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "light-mode"
            );

            localStorage.setItem(
                "ironforge-theme",

                document.body.classList.contains(
                    "light-mode"
                )
                    ? "light"
                    : "dark"
            );

            updateThemeIcon();

        }
    );

}


/* =========================================================
   NAVBAR SCROLL
========================================================= */

const navbar =
    document.querySelector(".navbar");

const sections =
    document.querySelectorAll(
        "section[id]"
    );

const navLinks =
    document.querySelectorAll(
        ".nav-menu a"
    );


function handleNavbarScroll() {

    if (navbar) {

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }

}


function updateActiveNav() {

    let currentSection = "";


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
                sectionTop +
                section.offsetHeight
        ) {

            currentSection =
                section.id;

        }

    });


    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") ===
                `#${currentSection}`
        );

    });

}


window.addEventListener(
    "scroll",
    handleNavbarScroll,
    { passive: true }
);


window.addEventListener(
    "scroll",
    updateActiveNav,
    { passive: true }
);


handleNavbarScroll();


/* =========================================================
   BACK TO TOP
========================================================= */

const backToTop =
    document.getElementById(
        "backToTop"
    );


if (backToTop) {

    window.addEventListener(
        "scroll",
        () => {

            backToTop.classList.toggle(
                "show",
                window.scrollY > 500
            );

        },
        { passive: true }
    );


    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* =========================================================
   SCROLL REVEAL ANIMATION
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".section-header, .about-grid, .program-card, .class-row, .trainer-card, .price-card, .testimonial-slider, .contact-grid"
    );


revealElements.forEach(element => {

    element.classList.add("reveal");

});


const revealObserver =
    new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   BILLING TOGGLE
========================================================= */

const billingToggle =
    document.getElementById(
        "billingToggle"
    );

const monthlyPrices =
    document.querySelectorAll(
        ".monthly-price"
    );

const yearlyPrices =
    document.querySelectorAll(
        ".yearly-price"
    );


if (billingToggle) {

    billingToggle.addEventListener(
        "click",
        () => {

            const isYearly =
                billingToggle.classList.toggle(
                    "yearly"
                );


            monthlyPrices.forEach(price => {

                price.style.display =
                    isYearly
                        ? "none"
                        : "inline";

            });


            yearlyPrices.forEach(price => {

                price.style.display =
                    isYearly
                        ? "inline"
                        : "none";

            });

        }
    );

}


/* =========================================================
   CLASS SCHEDULE
========================================================= */

const dayButtons =
    document.querySelectorAll(
        ".day-btn"
    );

const scheduleList =
    document.getElementById(
        "scheduleList"
    );


const scheduleData = {

    monday: [
        [
            "06:00",
            "AM",
            "Power Strength",
            "Srini",
            "INTERMEDIATE"
        ],
        [
            "08:00",
            "AM",
            "HIIT Burn",
            "Raghul",
            "ALL LEVELS"
        ],
        [
            "06:00",
            "PM",
            "Boxing Fundamentals",
            "Rajesh",
            "BEGINNER"
        ],
        [
            "07:30",
            "PM",
            "Functional Training",
            "Prasanna",
            "ADVANCED"
        ]
    ],

    tuesday: [
        [
            "06:30",
            "AM",
            "Functional Training",
            "Prasanna",
            "ALL LEVELS"
        ],
        [
            "08:30",
            "AM",
            "Strength Basics",
            "Srini",
            "BEGINNER"
        ],
        [
            "05:30",
            "PM",
            "HIIT Burn",
            "Raghul",
            "INTERMEDIATE"
        ],
        [
            "07:00",
            "PM",
            "Boxing Camp",
            "Rajesh",
            "ADVANCED"
        ]
    ],

    wednesday: [
        [
            "06:00",
            "AM",
            "Power Strength",
            "Srini",
            "ADVANCED"
        ],
        [
            "07:30",
            "AM",
            "Mobility Flow",
            "Prasanna",
            "ALL LEVELS"
        ],
        [
            "06:00",
            "PM",
            "HIIT Burn",
            "Raghul",
            "ALL LEVELS"
        ],
        [
            "08:00",
            "PM",
            "Boxing Fundamentals",
            "Rajesh",
            "BEGINNER"
        ]
    ],

    thursday: [
        [
            "06:30",
            "AM",
            "Strength Basics",
            "Srini",
            "BEGINNER"
        ],
        [
            "08:00",
            "AM",
            "HIIT Burn",
            "Raghul",
            "INTERMEDIATE"
        ],
        [
            "05:30",
            "PM",
            "Functional Training",
            "Prasanna",
            "ALL LEVELS"
        ],
        [
            "07:30",
            "PM",
            "Power Strength",
            "Srini",
            "ADVANCED"
        ]
    ],

    friday: [
        [
            "06:00",
            "AM",
            "Power Strength",
            "Srini",
            "INTERMEDIATE"
        ],
        [
            "08:30",
            "AM",
            "HIIT Burn",
            "Raghul",
            "ALL LEVELS"
        ],
        [
            "06:00",
            "PM",
            "Boxing Camp",
            "Rajesh",
            "ADVANCED"
        ],
        [
            "07:30",
            "PM",
            "Functional Training",
            "Prasanna",
            "ALL LEVELS"
        ]
    ],

    saturday: [
        [
            "07:00",
            "AM",
            "Weekend HIIT",
            "Raghul",
            "ALL LEVELS"
        ],
        [
            "09:00",
            "AM",
            "Strength Training",
            "Srini",
            "INTERMEDIATE"
        ],
        [
            "05:00",
            "PM",
            "Boxing Fundamentals",
            "Rajesh",
            "BEGINNER"
        ],
        [
            "06:30",
            "PM",
            "Athletic Flow",
            "Prasanna",
            "ADVANCED"
        ]
    ]

};


/* Convert AM/PM time to 24-hour format */

function convertScheduleTimeTo24Hour(time, period) {

    let [hours, minutes] = time.split(":").map(Number);

    if (period === "PM" && hours !== 12) {
        hours += 12;
    }

    if (period === "AM" && hours === 12) {
        hours = 0;
    }

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

}


/* =========================================================
   CREATE SCHEDULE
========================================================= */

function createSchedule(day) {

    if (
        !scheduleList ||
        !scheduleData[day]
    ) {
        return;
    }


    scheduleList.innerHTML = "";


    scheduleData[day].forEach(
        ([time, period, title, trainer, level]) => {

            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "class-row";


            // Match schedule class with Programs card.
            const programMap = {

                "Power Strength": "Power Build",
                "Strength Basics": "Power Build",
                "Strength Training": "Power Build",

                "HIIT Burn": "HIIT Burn",
                "Weekend HIIT": "HIIT Burn",

                "Functional Training": "Athletic Flow",
                "Mobility Flow": "Athletic Flow",
                "Athletic Flow": "Athletic Flow",

                "Boxing Fundamentals": "Fight Camp",
                "Boxing Camp": "Fight Camp"

            };


            row.dataset.program =
                programMap[title] || "";


            row.innerHTML = `
                <div class="class-time">
                    <strong>${time}</strong>
                    <span>${period}</span>
                </div>

                <div class="class-info">
                    <h3>${title}</h3>

                    <span>
                        <i class="fa-solid fa-user"></i>
                        ${trainer}
                    </span>
                </div>

                <span class="class-level">
                    ${level}
                </span>

                <button class="book-btn">
                    Book Class
                </button>
            `;


            /* BOOK CLASS BUTTON */

            row.querySelector(".book-btn").addEventListener("click", () => {

                const selectedClass = {

                    day: day,
                    program: title,
                    trainerName: trainer,
                    level: level,
                    displayTime: `${time} ${period}`,
                    startTime: convertScheduleTimeTo24Hour(time, period)

                };


                sessionStorage.setItem(
                    "ironforgePendingClassBooking",
                    JSON.stringify(selectedClass)
                );


                const token =
                    localStorage.getItem("ironforgeToken");


                let currentUser = null;


                try {

                    currentUser = JSON.parse(
                        localStorage.getItem("ironforgeUser") || "null"
                    );

                } catch (error) {

                    console.error(
                        "Unable to read logged-in user:",
                        error
                    );

                }


                const role =
                    String(currentUser?.role || "").toLowerCase();


                if (token && role === "customer") {

                    window.location.href =
                        "member-dashboard.html";

                    return;

                }


                if (token && role === "admin") {

                    alert(
                        "Please use a customer account to book a class."
                    );

                    return;

                }


                const loginModal =
                    document.getElementById("loginModal");

                const loginMessage =
                    document.getElementById("loginMessage");


                if (loginModal) {

                    loginModal.classList.add("active");

                    document.body.style.overflow = "hidden";


                    if (loginMessage) {

                        loginMessage.style.color = "#00f5b8";

                        loginMessage.textContent =
                            "Please log in with your customer account to continue booking.";

                    }


                    document.getElementById("loginEmail")?.focus();

                } else {

                    alert("Please log in to continue booking.");

                }

            });


            scheduleList.appendChild(row);

        }
    );

}


/* =========================================================
   DAY BUTTONS
========================================================= */

dayButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            dayButtons.forEach(
                dayButton => {

                    dayButton.classList.remove(
                        "active"
                    );

                }
            );


            button.classList.add(
                "active"
            );


            createSchedule(
                button.dataset.day
            );

        }
    );

});


createSchedule("monday");


/* =========================================================
   TESTIMONIALS
========================================================= */

const testimonials = [

    {
        text:
            '"IronForge completely changed the way I look at fitness. The trainers pushed me beyond what I thought was possible."',

        name:
            "Aditya Kumar",

        duration:
            "Member for 2 years",

        initials:
            "AK"
    },

    {
        text:
            '"The atmosphere here is incredible. I became stronger, more confident and much more disciplined."',

        name:
            "Priya Sharma",

        duration:
            "Member for 1 year",

        initials:
            "PS"
    },

    {
        text:
            '"I joined for weight loss but stayed because of the amazing community and trainers. Best decision I\'ve made."',

        name:
            "Rahul Anand",

        duration:
            "Member for 3 years",

        initials:
            "RA"
    },

    {
        text:
            '"Every workout feels meaningful. The trainers actually care about your progress and keep you motivated."',

        name:
            "Meera Krishnan",

        duration:
            "Member for 8 months",

        initials:
            "MK"
    }

];


let testimonialIndex = 0;


const testimonialContent =
    document.getElementById(
        "testimonialContent"
    );


function showTestimonial(index) {

    if (!testimonialContent) return;


    const testimonial =
        testimonials[index];


    testimonialContent.style.opacity =
        "0";


    setTimeout(() => {

        testimonialContent.innerHTML = `

            <div class="quote-icon">
                <i class="fa-solid fa-quote-left"></i>
            </div>

            <p class="testimonial-text">
                ${testimonial.text}
            </p>

            <div class="member">

                <div class="member-avatar">
                    ${testimonial.initials}
                </div>

                <div>
                    <strong>
                        ${testimonial.name}
                    </strong>

                    <span>
                        ${testimonial.duration}
                    </span>
                </div>

            </div>
        `;


        testimonialContent.style.opacity =
            "1";

    }, 200);

}


const nextTestimonial =
    document.getElementById(
        "nextTestimonial"
    );


const prevTestimonial =
    document.getElementById(
        "prevTestimonial"
    );


if (nextTestimonial) {

    nextTestimonial.addEventListener(
        "click",
        () => {

            testimonialIndex =
                (testimonialIndex + 1) %
                testimonials.length;

            showTestimonial(
                testimonialIndex
            );

        }
    );

}


if (prevTestimonial) {

    prevTestimonial.addEventListener(
        "click",
        () => {

            testimonialIndex =
                (
                    testimonialIndex -
                    1 +
                    testimonials.length
                ) %
                testimonials.length;

            showTestimonial(
                testimonialIndex
            );

        }
    );

}


/* =========================================================
   CONTACT FORM
========================================================= */

const contactForm =
    document.getElementById(
        "contactForm"
    );


const formMessage =
    document.getElementById(
        "formMessage"
    );


if (
    contactForm &&
    formMessage
) {

    contactForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const name =
                document
                    .getElementById("name")
                    .value
                    .trim();


            const email =
                document
                    .getElementById("email")
                    .value
                    .trim();


            const message =
                document
                    .getElementById("message")
                    .value
                    .trim();


            if (
                !name ||
                !email ||
                !message
            ) {

                formMessage.textContent =
                    "Please fill all required fields.";

                return;

            }


            formMessage.textContent =
                `Thanks ${name}! Your message has been received.`;


            contactForm.reset();

        }
    );

}


/* =========================================================
   SMOOTH SCROLL
========================================================= */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const targetId =
                    link.getAttribute(
                        "href"
                    );
                // Program cards have their own schedule navigation.
if (link.closest(".program-card")) {
    return;
}

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                // Prevent global scroll from interfering with program card navigation.
if (link.closest(".program-card")) {
    return;
}


                const target =
                    document.querySelector(
                        targetId
                    );


                if (target) {

                    event.preventDefault();


                    target.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    });


/* =========================================================
   IMAGE FALLBACK
========================================================= */

document
    .querySelectorAll("img")
    .forEach(image => {

        image.addEventListener(
            "error",
            () => {

                image.style.background =
                    "linear-gradient(135deg, #222, #111)";

                image.style.minHeight =
                    "200px";

                image.alt =
                    "Image unavailable";

            }
        );

    });


/* =========================================================
   PAGE LOAD
========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "loaded"
        );

        updateActiveNav();

    }
);


/* =========================================================
   KEYBOARD
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            setMenuState(false);

        }

    }
);


/* =========================================================
   MEMBER LOGIN + BACKEND CONNECTION
========================================================= */

/*
    IMPORTANT:
    Backend:
    http://https://ironforge-backend-ap3v.onrender.com

    API:
    http://https://ironforge-backend-ap3v.onrender.com/api
*/

const API_BASE_URL = "http://https://ironforge-backend-ap3v.onrender.com/api";

const loginBtn =
    document.getElementById(
        "loginBtn"
    );


const loginModal =
    document.getElementById(
        "loginModal"
    );


const loginClose =
    document.getElementById(
        "loginClose"
    );


const loginForm =
    document.getElementById(
        "loginForm"
    );


const loginMessage =
    document.getElementById(
        "loginMessage"
    );


/* =========================================================
   OPEN LOGIN MODAL
========================================================= */

if (
    loginBtn &&
    loginModal
) {

    loginBtn.addEventListener(
        "click",
        () => {

            loginModal.classList.add(
                "active"
            );

            document.body.style.overflow =
                "hidden";

        }
    );

}


/* =========================================================
   CLOSE LOGIN MODAL
========================================================= */

function closeLoginModal() {

    if (!loginModal) return;


    loginModal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";


    if (loginForm) {

        loginForm.reset();

    }


    if (loginMessage) {

        loginMessage.textContent =
            "";

    }

}


if (loginClose) {

    loginClose.addEventListener(
        "click",
        closeLoginModal
    );

}


/* =========================================================
   CLOSE MODAL BY CLICKING OUTSIDE
========================================================= */

if (loginModal) {

    loginModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                loginModal
            ) {

                closeLoginModal();

            }

        }
    );

}


/* =========================================================
   LOGIN FORM
========================================================= */

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const email =
                document
                    .getElementById(
                        "loginEmail"
                    )
                    .value
                    .trim();


            const password =
                document
                    .getElementById(
                        "loginPassword"
                    )
                    .value;


            if (
                !email ||
                !password
            ) {

                loginMessage.textContent =
                    "Please enter email and password.";

                return;

            }


            /* Loading message */

            loginMessage.textContent =
                "Connecting to IronForge...";


            try {

                console.log(
                    "Sending login request to:",
                    `${API_BASE_URL}/auth/login`
                );


                const response =
                    await fetch(
                        `${API_BASE_URL}/auth/login`,
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify({
                                    email:
                                        email,

                                    password:
                                        password
                                })
                        }
                    );


                console.log(
                    "Server response:",
                    response.status
                );


                let data;


                try {

                    data =
                        await response.json();

                } catch (jsonError) {

                    throw new Error(
                        "Server returned an invalid response."
                    );

                }


                /* Login failed */

                if (!response.ok) {

                    throw new Error(
                        data.message ||
                        "Login failed."
                    );

                }


                /* =================================================
                   LOGIN SUCCESS
                ================================================= */


                /* Save JWT token */

                localStorage.setItem(
                    "ironforgeToken",
                    data.token
                );


                /* Save user information */

                localStorage.setItem(
                    "ironforgeUser",
                    JSON.stringify(
                        data.user
                    )
                );


                console.log(
                    "Login successful:",
                    data
                );


                /* Success message */

                loginMessage.textContent =
                    `Welcome ${data.user.name}!`;


                loginMessage.style.color =
                    "#00ff88";


                /* Redirect user based on their role */

                setTimeout(() => {

                    const user = data.user;


                    if (!user) {

                        loginMessage.textContent =
                            "Login successful, but user details are missing.";

                        return;

                    }


                    const role =
                        String(user.role || "").toLowerCase();


                    if (role === "admin") {

                        window.location.href =
                            "admin-dashboard.html";

                    } else {

                        window.location.href =
                            "member-dashboard.html";

                    }

                }, 1000);


            } catch (error) {

                console.error(
                    "IronForge login error:",
                    error
                );


                /*
                    If browser cannot reach backend,
                    show a clearer message.
                */

                if (
                    error instanceof
                    TypeError
                ) {

                    loginMessage.textContent =
                        "Cannot connect to IronForge server.";

                } else {

                    loginMessage.textContent =
                        error.message ||
                        "Unable to login.";

                }


                loginMessage.style.color =
                    "#ff4500";

            }

        }
    );

}


/* ==========================================
   CHOOSE PLAN -> CONTACT FORM
========================================== */

document
    .querySelectorAll(".choose-plan-btn[data-plan]")
    .forEach((button) => {

        button.addEventListener("click", () => {

            const selectedPlan = button.dataset.plan;

            const messageField =
                document.getElementById("message");


            // Check that the plan and message field exist

            if (!selectedPlan || !messageField) {

                console.error(
                    "Selected plan or contact message field not found."
                );

                return;

            }


            // Fill the contact message with the selected plan

            messageField.value =
                `Hi IronForge team, I'm interested in the ${selectedPlan} membership plan. Please share the enrollment details.`;

        });

    });


/* =========================================================
   PROGRAM CARD -> MATCHING SCHEDULE CLASS
   SINGLE SMOOTH SCROLL
========================================================= */

function selectProgram(programName) {

    const scheduleSection =
        document.getElementById("schedule");

    if (!scheduleSection) {
        console.error("Schedule section not found.");
        return;
    }

    const programMap = {

        "Power Strength": "Power Build",
        "Strength Basics": "Power Build",
        "Strength Training": "Power Build",

        "HIIT Burn": "HIIT Burn",
        "Weekend HIIT": "HIIT Burn",

        "Functional Training": "Athletic Flow",
        "Mobility Flow": "Athletic Flow",
        "Athletic Flow": "Athletic Flow",

        "Boxing Fundamentals": "Fight Camp",
        "Boxing Camp": "Fight Camp"

    };

    // Find the day containing the selected program.
    let matchingDay = null;

    for (const [day, classes] of Object.entries(scheduleData)) {

        const hasProgram = classes.some(
            ([time, period, title]) =>
                programMap[title] === programName
        );

        if (hasProgram) {
            matchingDay = day;
            break;
        }

    }

    if (!matchingDay) {
        console.warn("No schedule class found:", programName);
        return;
    }

    // Activate the matching day button.
    dayButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.day === matchingDay
        );

    });

    // Render the matching day's schedule.
    createSchedule(matchingDay);

    // Remove previous highlights.
    document.querySelectorAll(
        ".schedule-list .class-row"
    ).forEach(row => {
        row.classList.remove("program-selected");
    });

    // Find the matching rendered class.
    const selectedRow = Array.from(
        document.querySelectorAll(
            ".schedule-list .class-row"
        )
    ).find(row => row.dataset.program === programName);

    if (!selectedRow) {
        console.warn("Matching schedule row not found:", programName);
        return;
    }

    // Highlight the selected class.
    selectedRow.classList.add("program-selected");

    // Scroll only once, directly to the selected class.
    requestAnimationFrame(() => {

        selectedRow.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}



/* =========================================================
   AUTOMATIC PROGRAM CARD LINK SETUP
========================================================= */

const programNames = [

    "Power Build",
    "HIIT Burn",
    "Athletic Flow",
    "Fight Camp"

];


document.querySelectorAll(
    ".program-card a"
).forEach((link, index) => {

    const programName =
        programNames[index];


    if (!programName) return;


    // Change link destination to Schedule.

    link.setAttribute(
        "href",
        "#schedule"
    );


    // Handle program selection.

    link.addEventListener(
        "click",
        event => {

            event.preventDefault();

            selectProgram(programName);

        }
    );

});

/* =========================================================
   PUBLIC TRAINER SECTION - BACKEND CONNECTION
========================================================= */

function escapePublicTrainerHTML(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


async function loadPublicTrainers() {

    const container = document.getElementById(
        "publicTrainersList"
    );

    if (!container) return;

    container.innerHTML = `
        <p class="trainer-loading">Loading trainers...</p>
    `;

    try {

        const response = await fetch(
            `${API_BASE_URL}/public/trainers`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to load trainers"
            );
        }

        const trainers = Array.isArray(data.trainers)
            ? data.trainers
            : [];

        if (trainers.length === 0) {

            container.innerHTML = `
                <p class="trainer-loading">
                    No active trainers available currently.
                </p>
            `;

            return;
        }

        container.innerHTML = trainers.map(trainer => {

    // Validate trainer photo URL
    let photoUrl = "";

    try {
        const parsedUrl = new URL(trainer.photoUrl || "");

        if (
            parsedUrl.protocol === "https:" ||
            parsedUrl.protocol === "http:"
        ) {
            photoUrl = escapePublicTrainerHTML(parsedUrl.href);
        }
    } catch (error) {
        photoUrl = "";
    }

    const certifications = Array.isArray(trainer.certifications)
        ? trainer.certifications
        : [];

    const trainingAreas = Array.isArray(trainer.trainingAreas)
        ? trainer.trainingAreas
        : [];

    return `
        <div class="trainer-card reveal visible">

            <div class="trainer-image">

                ${
                    photoUrl
                        ? `
                            <img
                                src="${photoUrl}"
                                alt="${escapePublicTrainerHTML(trainer.name)}"
                                loading="lazy"
                            >
                        `
                        : `
                            <div class="trainer-photo-placeholder">
                                <i class="fa-solid fa-dumbbell"></i>
                                <span>IRONFORGE TRAINER</span>
                            </div>
                        `
                }

            </div>

            <div class="trainer-card-content">

                <span class="section-tag">
                    ${escapePublicTrainerHTML(
                        trainer.specialization || "FITNESS TRAINER"
                    )}
                </span>

                <h3>
                    ${escapePublicTrainerHTML(trainer.name || "Trainer")}
                </h3>

                <p>
                    ${escapePublicTrainerHTML(
                        trainer.bio || "Dedicated to helping you achieve your fitness goals."
                    )}
                </p>

                <div class="trainer-info">

                    <p>
                        <strong>Experience:</strong>
                        ${escapePublicTrainerHTML(trainer.experience ?? 0)} years
                    </p>

                    <p>
                        <strong>Availability:</strong>
                        ${escapePublicTrainerHTML(
                            trainer.availability || "Contact for details"
                        )}
                    </p>

                </div>

                ${
                    certifications.length
                        ? `
                            <div class="trainer-extra">
                                <h4>Certifications</h4>
                                <ul>
                                    ${certifications.map(item => `
                                        <li>
                                            ${escapePublicTrainerHTML(item)}
                                        </li>
                                    `).join("")}
                                </ul>
                            </div>
                        `
                        : ""
                }

                ${
                    trainingAreas.length
                        ? `
                            <div class="trainer-extra">
                                <h4>Training Expertise</h4>
                                <ul>
                                    ${trainingAreas.map(item => `
                                        <li>
                                            ${escapePublicTrainerHTML(item)}
                                        </li>
                                    `).join("")}
                                </ul>
                            </div>
                        `
                        : ""
                }

            </div>

        </div>
    `;

}).join("");

        console.log(
            "Public trainers loaded:",
            trainers.length
        );

    } catch (error) {

        console.error(
            "Public trainers error:",
            error
        );

        container.innerHTML = `
            <p class="trainer-loading">
                Unable to load trainers. Please try again later.
            </p>
        `;

    }

}


// Load trainers when public website opens
loadPublicTrainers();