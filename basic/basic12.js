export function find_max(arr) {
    // Проверка на пустой массив
    if (arr.length === 0) {
        return undefined; // или можно вернуть null
    }

    // Предполагаем, что первый элемент - максимальный
    let max = arr[0];
    let i = 1;

    // Используем цикл while для перебора остальных элементов
    while (i < arr.length) {
        if (arr[i] > max) {
            max = arr[i];
        }
        i++;
    }

    return max;
}