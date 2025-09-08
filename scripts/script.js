import { enterKeyHandler, observeElements } from "./utils.js";

const labelElements = document.querySelectorAll(".faq__box-label");

const labelAccessibility = (label) =>
  label.addEventListener("keydown", enterKeyHandler);

labelElements.forEach(labelAccessibility);

const sections = document.querySelectorAll(".section");
observeElements(sections);