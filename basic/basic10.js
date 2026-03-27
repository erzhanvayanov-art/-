export function count_vowels(s) {
	// Массив гласных букв русского алфавита
	const vowels = ['а', 'е', 'ё', 'и', 'о', 'у', 'ы', 'э', 'ю', 'я'];

	let count = 0;
	let i = 0;

	// Используем цикл while для перебора всех символов строки
	while (i < s.length) {
		// Приводим текущий символ к нижнему регистру для сравнения
		const char = s[i].toLowerCase();

		// Проверяем, является ли символ гласной
		if (vowels.includes(char)) {
			count++;
		}

		i++;
	}

	return count;
}