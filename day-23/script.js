// This is an incomplete starter. Run the finished page in a browser.
// TODO: Select the button and message paragraph by their IDs.
// TODO: Declare Boolean state matching the initial message in HTML.
// TODO: Define a named function that accepts the Boolean and returns a message.
// TODO: Add a click listener that changes the Boolean and updates textContent
// using the function's return value. A second activation must restore the first message.
const labButton = document.querySelector("#lab-btn");
const labMessage = document.querySelector("#lab-message");

let showDetails = false;

function getLabMessage(isDetailed) {
  if (isDetailed) {
    return "Soldering irons, multimeters, and basic components are provided. Safety glasses are required.";
  } else {
    return "Open lab hours: Wednesdays from 6:00 PM to 8:30 PM at Bench 4.";
  }
}

function handleLabClick() {
  showDetails = !showDetails;
  labMessage.textContent = getLabMessage(showDetails);
}

labButton.addEventListener("click", handleLabClick);
