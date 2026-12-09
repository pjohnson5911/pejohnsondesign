/* ========================================
   INTERACTIVE PORTFOLIO TOUR
   ======================================== */

const startTour = document.getElementById("start-tour");
const guide = document.getElementById("portfolio-guide");
const message = document.getElementById("guide-message");
const nextButton = document.getElementById("guide-next");
const closeButton = document.getElementById("guide-close");
const avatar = document.getElementById("guide-avatar");

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

/* Track the current conversation */
let currentStep = 0;
let typingTimer;
let isTyping = false;


/* ========================================
   CONVERSATION CONTENT
   ======================================== */

const tourSteps = [
  {
    "text": "Oh hey! I'm Peyton. Want a tour of my Portfolio?",
    "button": "Let's go ↓",
    "target": "null"
  },
  {
    "text": "Welcome to my creative toolbox! I love exploring the intersection of design, research, and technology.",
    "button": "Tell me more!",
    "target": "#home-skills"
  },
  {
    "text": "I enjoy making digital experiences more intuitive, building visual identities, and experimenting with different creative mediums.",
    "button": "What's next?",
    "target": "#home-skills"
  },
  {
  text: "Enough about what I can do. Let me show you some of the things I've actually made!",
  button: "Show me your work ↓",
  target: null
},

{
  text: "Here's a little preview of my creative work. You can click on any of these projects to explore more!",
  button: "Keep exploring ↓",
  target: "#home-gallery"
},
  {
    "text": "Curious about my experience? Take a look at my resume!",
    "button": "Explore my resume →",
    "target": null,
    "link": "resume.html"
  },
  
  {
    "text": "Thanks for hanging out with me!",
    "button": "See you around!",
    "target": null
  }

  
];


/* ========================================
   TYPING ANIMATION
   ======================================== */

function typeMessage(text) {

  clearInterval(typingTimer);

  message.textContent = "";

  /* Respect reduced-motion preferences */
  if (reducedMotion.matches) {
    message.textContent = text;
    isTyping = false;
    return;
  }

  let character = 0;
  isTyping = true;

  typingTimer = setInterval(() => {

    character++;

    message.textContent = text.slice(0, character);

    if (character >= text.length) {
      clearInterval(typingTimer);
      isTyping = false;
    }

  }, 22);

}


/* ========================================
   DISPLAY CONVERSATION STEP
   ======================================== */

function showStep() {

  const step = tourSteps[currentStep];

  guide.hidden = false;

  typeMessage(step.text);

  nextButton.textContent = step.button;

  /* Scroll to the associated section */
  if (step.target) {

    const destination = document.querySelector(step.target);

    if (destination) {

      destination.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "start"
      });

    }

  }

}


/* ========================================
   CONTINUE CONVERSATION
   ======================================== */

function nextStep() {

  const step = tourSteps[currentStep];

  /* Finish typing if clicked early */
  if (isTyping) {

    clearInterval(typingTimer);

    message.textContent = step.text;

    isTyping = false;

    return;

  }

  /* Navigate to another page if needed */
  if (step.link) {

    window.location.href = step.link;

    return;

  }

  /* End the conversation */
  if (currentStep >= tourSteps.length - 1) {

    closeTour();

    return;

  }

  currentStep++;

  showStep();

}


/* ========================================
   CLOSE THE TOUR
   ======================================== */

function closeTour() {

  clearInterval(typingTimer);

  isTyping = false;

  guide.hidden = true;

  startTour.focus({ preventScroll: true });

}


/* ========================================
   EVENT LISTENERS
   ======================================== */

if (
  startTour &&
  guide &&
  message &&
  nextButton &&
  closeButton &&
  avatar
) {

  /* Start the conversation */
  startTour.addEventListener("click", () => {

    currentStep = 0;

    showStep();

    nextButton.focus({ preventScroll: true });

  });

  /* Continue the conversation */
  nextButton.addEventListener("click", nextStep);

  avatar.addEventListener("click", nextStep);

  /* Close the conversation */
  closeButton.addEventListener("click", closeTour);

  /* Close using the Escape key */
  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && !guide.hidden) {

      closeTour();

    }

  });

}