const workshopToggleButton = document.querySelector("#workshop-toggle-btn");
const workshopMessage = document.querySelector("#workshop-message");

let isDetailsSelected = false;

function getWorkshopMessage(detailsSelected) {
  if (detailsSelected) {
    return "Preparation Details: Wear closed-toe shoes, tie back long hair, and bring a reusable container to take leftover salsas home.";
  } else {
    return "Summary: Friday, November 6 from 6:00 PM to 8:30 PM at Mercado Teaching Kitchen.";
  }
}

workshopToggleButton.addEventListener("click", () => {
  isDetailsSelected = !isDetailsSelected;
  workshopMessage.textContent = getWorkshopMessage(isDetailsSelected);
});
