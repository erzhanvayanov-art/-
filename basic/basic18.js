export function second_largest(arr) {
  if (arr.length < 2) return null;

  let max = -Infinity;
  let secondMax = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    const current = arr[i];

    if (current > max) {
      secondMax = max;
      max = current;
    } else if (current > secondMax && current !== max) {
      secondMax = current;
    }
  }

  return secondMax === -Infinity ? null : secondMax;
}