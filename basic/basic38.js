export function some(arr, callback) {
	let i = 0;
	while (i < arr.length) {
		if (callback(arr[i++])) return true;
	}
	return false;
}