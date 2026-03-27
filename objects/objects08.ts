export type Summable = {
	sum: (other: Summable) => Summable
}

export function sum<T extends Summable>(a: T[]): T {
	if (a.length === 0) {
		throw new Error("Array cannot be empty");
	}

	let result = a[0];
	for (let i = 1; i < a.length; i++) {
		result = result.sum(a[i]) as T;
	}
	return result;
}