const inputRef = document.querySelector("#name-input");
const outputRef = document.querySelector("#name-output");

inputRef.addEventListener("input", (event) => {
  const inputValue = event.target.value.trim();
  outputRef.textContent = inputValue === "" ? "Anonymous" : inputValue;
});
