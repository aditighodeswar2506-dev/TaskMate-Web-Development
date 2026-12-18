document.querySelectorAll('.cta').forEach((button) => {
  button.addEventListener('click', () => button.classList.add('clicked'));
});
