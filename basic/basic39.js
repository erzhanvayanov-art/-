export function all(arr, callback) {
	let i = 0;
	while (i < arr.length) {
		if (!callback(arr[i++])) return false;
	}
	return true;
}