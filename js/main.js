// questions array
const questions = [
  { question: "Enter Your First Name" },
  { question: "Enter Your Last Name" },
  { question: "Enter Your Email Address", pattern: /^\S+@\S+\.\S+$/ },
  { question: "Enter Your phone", type: "tel" },
  { question: "Create a Password", type: "password" },
];

// transition time
const shakeTime = 100;
const switchTime = 200;

// init position at first question
let position = 0;

// init DOM element
const formBox = document.querySelector("#form-box");
const nextBtn = document.querySelector("#next-btn");
const prevBtn = document.querySelector("#prev-btn");
const inputGroup = document.querySelector("#input-group");
const inputField = document.querySelector("#input-field");
const inputLabel = document.querySelector("#input-label");
const inputProgress = document.querySelector("#input-progress");
const progressBar = document.querySelector("#progress-bar");

// event

// show our get question on Domload
document.addEventListener("DOMContentLoaded", getQuestion);

// next button
nextBtn.addEventListener("click", validate);

// input field enter click
inputField.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    validate();
  }
});

// Input field tab click
inputField.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    validate();
  }
});

// function
// get question
function getQuestion() {
  // get current question
  inputLabel.innerHTML = questions[position].question;
  // get current type
  inputField.type = questions[position].type || "text";

  // get current answer
  inputField.value = questions[position].answer || "";

  // focus on element
  inputField.focus();

  // progress bar width
  progressBar.style.width = ((position * 1) / questions.length) * 100 + "%";

  // add user icon or back arrow depending on the question
  prevBtn.className = position ? "fas fa-arrow-left" : "fas fa-user";

  showQuestion();
}

// display question to user
function showQuestion() {
  inputGroup.style.opacity = 1;
  inputProgress.style.transition = "";
  inputProgress.style.width = "100%";
}

// hide question from user
function hideQuestion() {
  inputGroup.style.opacity = 0;
  inputLabel.style.marginLeft = 0;
  inputProgress.style.width = "0%";
  inputProgress.style.transition = "none";
  inputGroup.style.border = "none";
}

// transform to create shake motion
function transform(x, y) {
  console.log(x, y);
  formBox.style.transform = `translate(${x}px, ${y}px)`;
}
// validate function
function validate() {
  // make sure pattern matches if there is one
  if (!inputField.value.match(questions[position].pattern || /.+/)) {
    inputFail();
  } else {
    inputPass();
  }
}

// input fail function
function inputFail() {
  formBox.className = "error";
  //    repeat shake motion -set i to number of shakes
  for (let i = 0; i < 6; i++) {
    setTimeout(transform, shakeTime * i, ((i % 2) * 2 - 1) * 20, 0);
    setTimeout(transform, shakeTime * 6, 0, 0);
    inputField.focus();
  }
}

// input pass function
function inputPass() {
formBox.className = "";
  setTimeout(transform, shakeTime * 0, 0, 10);
  setTimeout(transform, shakeTime * 1, 0, 0);

//   store answer in array
questions[position].answer = inputField.value;

  // increament the position
  position++;
  // if new question, hide current and get next
  if (questions[position]) {
    hideQuestion();
    getQuestion();
  } else {
    // all questions answered
    hideQuestion();
    formBox.className = "close";
    progressBar.style.width = "100%";
    // form complete
    formComplete();
  }
}

// all fields completed
function formComplete() {
  // show completion message
  console.log(questions);

  localStorage.setItem(`${questions[0]}`, questions[0].answer);
  const h1 = document.createElement("h1");
  h1.classList.add('end');
  h1.appendChild(
    document.createTextNode(
      `Thanks ${
        questions[0].answer
    } You are registered and will get email shortly`
    )
  );
  setTimeout(() => {
    formBox.parentElement.appendChild(h1);
    setTimeout(() => {
      h1.style.opacity = 1;
    }, 50);
  }, 1000);
}
