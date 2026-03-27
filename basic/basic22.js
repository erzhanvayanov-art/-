export function palindrome_check(word) {
	const normalized = word.toLowerCase();
	return normalized === normalized.split('').reverse().join('');
}