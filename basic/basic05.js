export function grade_student(score) {
  // Определяем диапазон баллов
  let gradeRange;

  if (score < 60) {
    gradeRange = 'неудовлетворительно';
  } else if (score >= 60 && score <= 74) {
    gradeRange = 'удовлетворительно';
  } else if (score >= 75 && score <= 89) {
    gradeRange = 'хорошо';
  } else if (score >= 90 && score <= 100) {
    gradeRange = 'отлично';
  }

  // Используем switch для возврата результата
  switch (gradeRange) {
    case 'неудовлетворительно':
      return 'неудовлетворительно';
    case 'удовлетворительно':
      return 'удовлетворительно';
    case 'хорошо':
      return 'хорошо';
    case 'отлично':
      return 'отлично';
    default:
      return 'Некорректный балл';
  }
}