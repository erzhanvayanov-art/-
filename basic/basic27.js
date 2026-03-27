export function insertAtPosition(arr, pos, elem) {
  return arr.slice(0, pos).concat([elem], arr.slice(pos));
}