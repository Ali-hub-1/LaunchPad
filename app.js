const today = new Date();
const MS_PER_DAY = 1000 * 60 * 60 * 24;


const courseNames = [
  "Web Foundations",
  "JavaScript Essentials",
  "Responsive UI with Bootstrap",
  "React Fundamentals",
  "Node.js Backend Basics",
  "Databases with SQL"
];

const courseStatuses = [
  "Open",
  "Open",
  "Upcoming",
  "Upcoming",
  "Closed",
  "Open"
];

const launchDates = [
  new Date("2026-08-03"),
  new Date("2026-08-17"),
  new Date("2026-09-10"),
  new Date("2026-09-28"),
  new Date("2026-07-01"),
  new Date("2026-08-24")
];


//FUNCTIONS

// 1. Calculate remaining days until a launch date
function calculateDaysLeft(date) {
  const timeDifference = date.getTime() - today.getTime();
  const daysLeft = Math.ceil(timeDifference / MS_PER_DAY);
  return daysLeft;
}

//Return a human-friendly label based on days left
function getLaunchLabel(days) {
  if (days > 0) {
    return days + " days left";
  } else if (days === 0) {
    return "Launching today";
  } else {
    return "Already launched";
  }
}

//Return all courses that match a given status
function filterByStatus(status) {
  const matchingCourses = [];

  for (let i = 0; i < courseNames.length; i++) {
    if (courseStatuses[i] === status) {
      matchingCourses.push(courseNames[i]);
    }
  }

  return matchingCourses;
}


// LOOPS — process courses and log info to consol

for (let i = 0; i < courseNames.length; i++) {
  const name = courseNames[i];
  const status = courseStatuses[i];
  const launchDate = launchDates[i];

  const daysLeft = calculateDaysLeft(launchDate);
  const label = getLaunchLabel(daysLeft);

  console.log("Course: " + name);
  console.log("Status: " + status);
  console.log("Launch Date: " + launchDate.toDateString());
  console.log("Label: " + label);
  console.log("---------------------------------");
}

// Example use of filterByStatus — log courses grouped by status
const openCourses = filterByStatus("Open");
const upcomingCourses = filterByStatus("Upcoming");
const closedCourses = filterByStatus("Closed");

console.log("Open Courses:", openCourses);
console.log("Upcoming Courses:", upcomingCourses);
console.log("Closed Courses:", closedCourses);


//COURSE SLIDER (vanilla JS, no external libraries)

const courseSlider = document.getElementById("courseSlider");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const sliderDots = document.getElementById("sliderDots");

if (courseSlider && prevBtn && nextBtn && sliderDots) {
  const cards = courseSlider.querySelectorAll(".course-card");
  const scrollAmount = 316; // card width + gap

  // Build dots — one per course, using the same loop style
  for (let i = 0; i < cards.length; i++) {
    const dot = document.createElement("button");
    dot.classList.add("slider-dot");
    if (i === 0) {
      dot.classList.add("active");
    }
    dot.setAttribute("aria-label", "Go to course " + (i + 1));

    dot.addEventListener("click", function () {
      courseSlider.scrollTo({
        left: scrollAmount * i,
        behavior: "smooth"
      });
    });

    sliderDots.appendChild(dot);
  }

  const dots = sliderDots.querySelectorAll(".slider-dot");

  function updateActiveDot() {
    const index = Math.round(courseSlider.scrollLeft / scrollAmount);

    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.remove("active");
    }

    if (dots[index]) {
      dots[index].classList.add("active");
    }
  }

  prevBtn.addEventListener("click", function () {
    courseSlider.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });

  nextBtn.addEventListener("click", function () {
    courseSlider.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });

  courseSlider.addEventListener("scroll", updateActiveDot);
}


//SIGN UP FORM — simple submit handler//

const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thanks for signing up! Our crew will reach out to you soon.");
    signupForm.reset();
  });
}