export function updateField<T, K extends keyof T>(obj: T, field: K, value: T[K]): T {
	return {
		...obj,
		[field]: value
	};
}