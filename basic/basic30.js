export function extractUniqueValues(arr1, arr2) {
    const result = [...arr2];

    for (const element of arr1) {
        if (result.indexOf(element) === -1) {
            result.push(element);
        }
    }

    return result;
}