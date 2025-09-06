const inputElements = document.querySelectorAll('input.otp-input');
const verifyBtn = document.querySelector('.verify-btn');

inputElements.forEach((input, index) => {

  input.addEventListener('input', () => {
    if (input.value.length === 1 && index < inputElements.length - 1) {
      inputElements[index + 1].focus();
    }

    const allFilled = Array.from(inputElements).every(i => i.value.length > 0);
    verifyBtn.disabled = !allFilled;
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === "Backspace" && input.value === "" && index > 0) {
      inputElements[index - 1].focus();
    }
  });

});
