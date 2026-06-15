const subjectCountInput = document.getElementById('subjectCount');
const generateBtn = document.getElementById('generateBtn');
const subjectFields = document.getElementById('subjectFields');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const totalMarksEl = document.getElementById('totalMarks');
const averagePercentageEl = document.getElementById('averagePercentage');
const gradeResultEl = document.getElementById('gradeResult');
const errorMessageEl = document.getElementById('errorMessage');

function createSubjectInputs(count) {
  subjectFields.innerHTML = '';
  for (let i = 1; i <= count; i += 1) {
    const item = document.createElement('div');
    item.className = 'subject-item';

    const label = document.createElement('label');
    label.htmlFor = `subject-${i}`;
    label.textContent = `Subject ${i} marks`;

    const input = document.createElement('input');
    input.id = `subject-${i}`;
    input.type = 'number';
    input.min = '0';
    input.max = '100';
    input.placeholder = '0 - 100';
    input.value = '';
    input.required = true;

    item.appendChild(label);
    item.appendChild(input);
    subjectFields.appendChild(item);
  }
}

function getGrade(average) {
  if (average >= 90) return 'A+';
  if (average >= 80) return 'A';
  if (average >= 70) return 'B';
  if (average >= 60) return 'C';
  if (average >= 50) return 'D';
  return 'F';
}

function showError(message) {
  errorMessageEl.textContent = message;
}

function clearError() {
  showError('');
}

function calculateGradeCard() {
  clearError();

  const inputs = Array.from(subjectFields.querySelectorAll('input'));
  if (inputs.length === 0) {
    showError('Generate subject fields first.');
    return;
  }

  const marks = inputs.map((input, index) => {
    const value = Number(input.value.trim());
    if (Number.isNaN(value) || value < 0 || value > 100) {
      throw new Error(`Enter a valid mark between 0 and 100 for Subject ${index + 1}.`);
    }
    return value;
  });

  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const average = total / marks.length;
  const grade = getGrade(average);

  totalMarksEl.textContent = `${total} / ${marks.length * 100}`;
  averagePercentageEl.textContent = `${average.toFixed(2)}%`;
  gradeResultEl.textContent = grade;
}

function resetForm() {
  subjectCountInput.value = '5';
  createSubjectInputs(5);
  totalMarksEl.textContent = '--';
  averagePercentageEl.textContent = '--';
  gradeResultEl.textContent = '--';
  clearError();
}

generateBtn.addEventListener('click', (event) => {
  event.preventDefault();
  const count = Number(subjectCountInput.value);
  if (!Number.isInteger(count) || count < 1 || count > 20) {
    showError('Enter a valid number of subjects between 1 and 20.');
    return;
  }
  clearError();
  createSubjectInputs(count);
});

calculateBtn.addEventListener('click', (event) => {
  event.preventDefault();
  try {
    calculateGradeCard();
  } catch (error) {
    showError(error.message);
  }
});

resetBtn.addEventListener('click', (event) => {
  event.preventDefault();
  resetForm();
});

window.addEventListener('DOMContentLoaded', () => {
  createSubjectInputs(Number(subjectCountInput.value));
});
