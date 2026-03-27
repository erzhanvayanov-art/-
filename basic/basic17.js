export function remove_duplicates(arr) {
    const unique = [];
    let i = 0;

    // Используем цикл while для перебора всех элементов
    while (i < arr.length) {
        // Если элемент еще не добавлен в массив unique
        if (!unique.includes(arr[i])) {
            unique.push(arr[i]);
        }
        i++;
    }

    return unique;
}