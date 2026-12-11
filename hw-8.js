const toggleTitle = document.querySelector('.demo-title');
const toggleTitleButton = document.querySelector('#toggle-title');

toggleTitleButton.addEventListener('click', () => {
  toggleTitle.hidden = !toggleTitle.hidden;
  toggleTitleButton.textContent = toggleTitle.hidden ? 'Показать' : 'Скрыть';
});

const demoParagraph = document.querySelector('.demo-paragraph');
const changeColorButton = document.querySelector('#change-color');

changeColorButton.addEventListener('click', () => {
  demoParagraph.style.color = 'blue';
});

const dynamicTitle = document.querySelector('#task-3 .demo-title');
const changeTextButton = document.querySelector('#change-text');

changeTextButton.addEventListener('click', () => {
  dynamicTitle.textContent = 'Привет, мир!';
});

document.querySelectorAll('#task-4 .description').forEach((element) => {
  element.textContent = 'Измененный текст';
});

document.querySelectorAll('#task-5 .description').forEach((element) => {
  element.textContent = 'Новый текст';
});

const appendParagraphButton = document.querySelector('#append-paragraph');

appendParagraphButton.addEventListener('click', () => {
  const paragraph = document.createElement('p');
  paragraph.textContent = 'Новый абзац';
  document.body.appendChild(paragraph);
});

const removeDescriptionButton = document.querySelector('#remove-description');

removeDescriptionButton.addEventListener('click', () => {
  const firstDescription = document.querySelector('.task-7 .description');
  firstDescription?.remove();
});
