export function rotateArrayLeft(arr) {
  if (arr.length <= 1) return arr;

  const result = [...arr];
  result.push(result.shift());

  return result;
}