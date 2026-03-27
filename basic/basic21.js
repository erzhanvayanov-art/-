export function capitalize_words(sentence) {
	// Разбиваем предложение на слова
	const words = sentence.split(' ');
	let result = [];
	let i = 0;

	// Используем цикл while для обработки каждого слова
	while (i < words.length) {
		const word = words[i];

		// Если слово не пустое
		if (word.length > 0) {
			// Преобразуем первую букву в заглавную, остальные оставляем как есть
			const capitalized = word[0].toUpperCase() + word.slice(1);
			result.push(capitalized);
		} else {
			// Если слово пустое (несколько пробелов подряд), сохраняем пустую строку
			result.push('');
		}

		i++;
	}

	// Соединяем слова обратно в предложение
	return result.join(' ');
}