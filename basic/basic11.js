export function is_prime(n) {
	// Простые числа должны быть больше 1
	if (n <= 1) {
		return false;
	}

	// 2 - это простое число
	if (n === 2) {
		return true;
	}

	// Четные числа больше 2 не являются простыми
	if (n % 2 === 0) {
		return false;
	}

	// Проверяем делители от 3 до квадратного корня из n
	let divisor = 3;
	const limit = Math.sqrt(n);

	while (divisor <= limit) {
		if (n % divisor === 0) {
			return false;  // Нашли делитель - число не простое
		}
		divisor += 2;  // Проверяем только нечетные числа
	}

	return true;  // Делителей не найдено - число простое
}