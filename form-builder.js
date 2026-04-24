let formFields = JSON.parse(localStorage.getItem("formData")) || [];

// Render function
function renderForm() {
  const formArea = document.getElementById("form-area");
  formArea.innerHTML = "";

  for (let field of formFields) {
    let wrapper = document.createElement("div");
    wrapper.className = "field";

    let label = document.createElement("label");
    label.innerText = field.label;
    wrapper.appendChild(label);

    let element;

    if (field.type === "text") {
      element = document.createElement("input");
      element.type = "text";
    }

    if (field.type === "dropdown") {
      element = document.createElement("select");

      for (let opt of field.options) {
        let option = document.createElement("option");
        option.text = opt;
        element.appendChild(option);
      }
    }

    if (field.type === "checkbox") {
      element = document.createElement("input");
      element.type = "checkbox";
    }

    wrapper.appendChild(element);
    formArea.appendChild(wrapper);
  }
}

//  Add field
function addField(type) {
  let labelText = prompt("Enter field label");

  let field = {
    type: type,
    label: labelText
  };

  if (type === "dropdown") {
    let optionsInput = prompt("Enter options (comma separated)");
    let optionsArray = optionsInput.split(",");

    field.options = optionsArray;
  }

  formFields.push(field);

  //  re-render UI
  renderForm();
}

// Save form
function saveForm() {
  localStorage.setItem("formData", JSON.stringify(formFields));
  alert("Form Saved!");
}

//  Go to preview
function goToPreview() {
  saveForm();
  window.location.href = "preview.html";
}

function clearForm() {
  localStorage.removeItem("formData"); // delete saved data
  formFields = []; // empty array
  renderForm(); // clear UI
} 

renderForm();