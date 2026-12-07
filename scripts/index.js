const initialCards = [
  {
    name: "Vale de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montanhas Carecas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const cardsList = document.querySelector(".cards__list");

function getCardElement(name, link) {
  const cardTemplate = document
    .querySelector("#card__template")
    .content.querySelector(".card");

  const cardElement = cardTemplate.cloneNode(true);
  const cardTitle = cardElement.querySelector(".card__title");
  const cardImage = cardElement.querySelector(".card__image");
  const cardLikeButton = cardElement.querySelector(".card__like-button");
  const cardDelButton = cardElement.querySelector(".card__delete-button");

  cardTitle.textContent = name;
  cardImage.setAttribute("src", link);
  cardImage.setAttribute("alt", name);

  cardLikeButton.addEventListener("click", handleLikeButtonClick);

  cardDelButton.addEventListener("click", handleDeleteButtonClick);

  cardImage.addEventListener("click", handleCardImageClick);

  return cardElement;
}

function renderCard(name, link, cardsList) {
  const cardElement = getCardElement(name, link);
  cardsList.prepend(cardElement);
}

initialCards.forEach(function (item) {
  renderCard(item.name, item.link, cardsList);
});

const profileEditBtn = document.querySelector(".profile__edit-button");
const profileEditModal = document.querySelector("#edit-popup");
const popupClose = profileEditModal.querySelector(".popup__close");

const profileName = document.querySelector(".profile__title");
const profileAbout = document.querySelector(".profile__description");

const nameInput = profileEditModal.querySelector(".popup__input_type_name");
const aboutInput = profileEditModal.querySelector(
  ".popup__input_type_description",
);

const profileForm = document.querySelector("#edit-profile-form");
const profileSubmitButton = profileForm.querySelector(".popup__button");
const profileInputList = [nameInput, aboutInput];

profileInputList.forEach((input) => {
  input.addEventListener("input", () => {
    checkInputValidity(profileForm, input);
    toggleButtonState(profileInputList, profileSubmitButton);
  });
});

const cardAddBtn = document.querySelector(".profile__add-button");
const popupNewCard = document.querySelector("#new-card-popup");
const popupNewCardClose = popupNewCard.querySelector(".popup__close");
const newCardForm = document.querySelector("#new-card-form");
const cardSubmitButton = newCardForm.querySelector(".popup__button");

const cardNameInput = document.querySelector(".popup__input_type_card-name");
const cardLinkInput = document.querySelector(".popup__input_type_url");
const cardInputList = [cardNameInput, cardLinkInput];

const imagePopup = document.querySelector("#image-popup");
const imagePopupClose = imagePopup.querySelector(".popup__close");
const imagePopupImage = imagePopup.querySelector(".popup__image");
const imagePopupCaption = imagePopup.querySelector(".popup__caption");

const popupList = document.querySelectorAll(".popup");


function openModal(modal) {
  modal.classList.add("popup_is-opened");
}

function closeModal(modal) {
  modal.classList.remove("popup_is-opened");
}

function fillProfileForm() {
  nameInput.value = profileName.textContent;
  aboutInput.value = profileAbout.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();
  toggleButtonState(profileInputList, profileSubmitButton);
  openModal(profileEditModal);
}

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  profileName.textContent = nameInput.value;
  profileAbout.textContent = aboutInput.value;

  closeModal(profileEditModal);
}

function showInputError(formElement, inputElement) {
  const errorId = inputElement.id + "-error";
  const errorElement = formElement.querySelector("#" + errorId);

  errorElement.textContent = inputElement.validationMessage;
  console.log(inputElement.validationMessage);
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

function handleCardFormSubmit(evt) {
  evt.preventDefault();

  const cardName = cardNameInput.value;
  const cardLink = cardLinkInput.value;

  renderCard(cardName, cardLink, cardsList);
  closeModal(popupNewCard);

  newCardForm.reset();
}

function handleLikeButtonClick(evt) {
  evt.target.classList.toggle("card__like-button_is-active");
}

function handleDeleteButtonClick(evt) {
  evt.target.closest(".card").remove();
}

function handleCardImageClick(evt) {
  imagePopupCaption.textContent = evt.target.alt;
  imagePopupImage.src = evt.target.src;
  imagePopupImage.alt = evt.target.alt;
  openModal(imagePopup);
}

newCardForm.addEventListener("submit", handleCardFormSubmit);

cardAddBtn.addEventListener("click", () => {
  openModal(popupNewCard);
});

popupNewCardClose.addEventListener("click", () => {
  closeModal(popupNewCard);
});

profileForm.addEventListener("submit", handleProfileFormSubmit);

profileEditBtn.addEventListener("click", function () {
  handleOpenEditModal();
});

popupClose.addEventListener("click", function () {
  closeModal(profileEditModal);
});

imagePopupClose.addEventListener("click", () => {
  closeModal(imagePopup);
});

cardInputList.forEach((input) => {
  input.addEventListener("input", () => {
    checkInputValidity(newCardForm, input);
    toggleButtonState(cardInputList, cardSubmitButton);
  });
});

cardAddBtn.addEventListener("click", () => {
  toggleButtonState(cardInputList, cardSubmitButton);
  openModal(popupNewCard);
});

popupList.forEach((popup) => {
  popup.addEventListener("click", (evt) => {
    if (evt.target === evt.currentTarget) {
      closeModal(evt.currentTarget);
    }
  });
});

document.addEventListener("keydown", (evt) => {
  if (evt.key === "Escape") {
    const openedPopup = document.querySelector(".popup_is-opened");

    if (openedPopup !== null) {
      closeModal(openedPopup);
    }
  }
});