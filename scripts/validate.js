function showInputError(formElement, inputElement) {
  const errorId = inputElement.id + "-error";
  const errorElement = formElement.querySelector("#" + errorId);

  errorElement.textContent = inputElement.validationMessage;
  errorElement.classList.add("popup__error_visible");
  inputElement.classList.add("popup__input_type_error");
}

function hideInputError(formElement, inputElement) {
  const errorId = inputElement.id + "-error";
  const errorElement = formElement.querySelector("#" + errorId);

  errorElement.textContent = "";
  errorElement.classList.remove("popup__error_visible");
  inputElement.classList.remove("popup__input_type_error");
}

function checkInputValidity(formElement, inputElement) {
  if (!inputElement.validity.valid) {
    showInputError(formElement, inputElement);
  } else {
    hideInputError(formElement, inputElement);
  }
}

function toggleButtonState(inputList, buttonElement) {
  const hasInvalidInput = inputList.some((inputElement) => {
    return !inputElement.validity.valid;
  });

  if (hasInvalidInput) {
    buttonElement.disabled = true;
    buttonElement.classList.add("popup__button_disabled");
  } else {
    buttonElement.disabled = false;
    buttonElement.classList.remove("popup__button_disabled");
  }
}
