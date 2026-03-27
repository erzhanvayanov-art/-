export function even_elements(arr) {
    let result = [];
    let i = 0;

    // Используем цикл while для перебора всех элементов
    while (i < arr.length) {
        // Проверяем, является ли элемент четным
        if (arr[i] % 2 === 0) {
            result.push(arr[i]);
        }
        i++;
    }

    return result;
}