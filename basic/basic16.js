export function reverse_list(arr) {
    // Создаем новый массив для результата
    let result = [];
    let i = arr.length - 1;
    let j = 0;

    // Используем цикл while для заполнения нового массива в обратном порядке
    while (i >= 0) {
        result[j] = arr[i];
        i--;
        j++;
    }

    return result;
}