export function swap_first_last(arr) {
    // Проверка на пустой массив или массив с одним элементом
    if (arr.length <= 1) {
        return [...arr]; // Возвращаем копию массива (без изменений)
    }

    // Создаем новый массив - копию исходного
    let result = [];
    let i = 0;

    // Копируем все элементы в новый массив
    while (i < arr.length) {
        result[i] = arr[i];
        i++;
    }

    // Меняем местами первый и последний элементы
    const first = result[0];
    result[0] = result[result.length - 1];
    result[result.length - 1] = first;

    return result;
}