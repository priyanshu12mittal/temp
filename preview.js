//  Get saved form data
let formData = JSON.parse(localStorage.getItem("formData")) || [];

//  Get form container
let form = document.getElementById("form");

//  If no form exists
if (formData.length === 0) {
  form.innerHTML = "<p>No form found. Please create and save form first.</p>";
} else {
  //  Loop through fields
  for (let field of formData) {
    let div = document.createElement("div");
    div.className = "field";

    //  Label
    let label = document.createElement("label");
    label.innerText = field.label;

    div.appendChild(label);

    let element;

    //  Text Field
    if (field.type === "text") {
      element = document.createElement("input");
      element.type = "text";
      element.name = field.label;
    }

    //  Dropdown
    if (field.type === "dropdown") {
      element = document.createElement("select");
      element.name = field.label;

      for (let opt of field.options) {
        let option = document.createElement("option");
        option.text = opt;
        element.appendChild(option);
      }
    }

    //  Checkbox
    if (field.type === "checkbox") {
  let checkboxWrapper = document.createElement("div");
  checkboxWrapper.style.display = "flex";
  checkboxWrapper.style.alignItems = "center";
  checkboxWrapper.style.gap = "10px";

  element = document.createElement("input");
  element.type = "checkbox";
  element.name = field.label;

  checkboxWrapper.appendChild(element);
  checkboxWrapper.appendChild(label);

  div.innerHTML = ""; // remove duplicate label
  div.appendChild(checkboxWrapper);
}
  }
}

//  Submit Function
function submitForm() {
  let data = {};

  let inputs = document.querySelectorAll("input, select");

  inputs.forEach(input => {
    if (input.name) {
      if (input.type === "checkbox") {
        data[input.name] = input.checked;
      } else {
        data[input.name] = input.value;
      }
    }
  });

  //  Get existing responses
  let allResponses = JSON.parse(localStorage.getItem("responses")) || [];

  // Add new response
  allResponses.push(data);

  //  Save back
  localStorage.setItem("responses", JSON.stringify(allResponses));

  console.log("Saved Responses:", allResponses);
  alert("Form Submitted & Saved!");
}
