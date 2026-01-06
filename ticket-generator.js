//Handles Avatar Upload
const avatarInput = document.getElementById("avatar");
const uploadBox = document.getElementById("uploadBox");

uploadBox.addEventListener("click", () => {
  avatarInput.click();
});

//Preview Upload image
const avatarPreview = document.getElementById("avatarPreview");
const uploadIcon = document.getElementById("uploadIcon");
const uploadText = document.getElementById("uploadText");

avatarInput.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    return;
  }

  const reader = new FileReader();

  reader.onload = function (e) {
    avatarPreview.src = e.target.result;
    avatarPreview.style.display = "block";
    uploadIcon.style.display = "none";
    uploadText.style.display = "none";
  };

  reader.readAsDataURL(file);
});

//Ticket Number Generator
function generateTicketNumber() {
  return "#" + Math.floor(100000 + Math.random() * 900000);
}

//Form Submission and Validation
document
  .getElementById("ticket-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const avatarError = document.getElementById("avatarError");
    const fullnameError = document.getElementById("fullnameError");
    const emailError = document.getElementById("emailError");
    const githubusernameError = document.getElementById("githubusernameError");

    //It clears previous error messages/
    avatarError.textContent = "";
    fullnameError.textContent = "";
    emailError.textContent = "";
    githubusernameError.textContent = "";

    //form values on the inputs
    const file = avatarInput.files[0];
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const githubusername = document
      .getElementById("githubusername")
      .value.trim();

    let isValid = true;

    //Basic Validation

    // changed from chatgpt
    if (!file) {
      avatarError.textContent = "Please upload an Image.";
      isValid = false;
    } else if (file.type !== "image/png" && file.type !== "image/jpeg") {
      avatarError.textContent = "Only PNG or JPEG allowed.";
      isValid = false;
    }
    //Needs to be checked for understanding....

    if (fullname.length < 2) {
      document.getElementById("fullnameError").textContent =
        "Name must be at least 2 characters.";
      isValid = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
      document.getElementById("emailError").textContent =
        "Please enter a valid email address.";
      isValid = false;
    }

    if (githubusername.length < 10) {
      document.getElementById("githubusernameError").textContent =
        "Githubusername must be at least 10 characters.";
      isValid = false;
    }

    if (isValid) {
      const contentSection = document.querySelector(".content");
      const formSection = document.querySelector(".form-section");
      const ticketSuccess = document.getElementById("ticketSuccess");

      contentSection.classList.add("fade-out");
      formSection.classList.add("fade-out");

      document.getElementById("successFullname").textContent = fullname;
      document.getElementById("successEmail").textContent = email;
      document.getElementById("ticketName").textContent = fullname;
      document.getElementById("ticketGithub").textContent =
        "@" + githubusername;
      document.getElementById("ticketAvatar").src = avatarPreview.src;

      //Ticket number generator
      document.getElementById("ticketNumber").textContent =
        generateTicketNumber();

      setTimeout(() => {
        contentSection.style.display = "none";
        formSection.style.display = "none";

        ticketSuccess.classList.remove("hidden");
        ticketSuccess.classList.add("fade-in");
      }, 600);
    }
  });
