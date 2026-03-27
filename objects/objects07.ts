export type Comparable = {
	greaterThan: (other: Comparable) => boolean
}

export function maxOf<T extends Comparable>(a: T[]): T {
	if (a.length === 0) {
		throw new Error("Array cannot be empty");
	}

	let max = a[0];
	for (let i = 1; i < a.length; i++) {
		if (a[i].greaterThan(max)) {
			max = a[i];
		}
	}
	return max;
}