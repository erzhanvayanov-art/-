export function replace_word(sentence, old_word, new_word) {
    // Разбиваем предложение на слова
    const words = sentence.split(' ');
    let result = [];
    let i = 0;

    // Используем цикл while для обработки каждого слова
    while (i < words.length) {
        // Если слово совпадает с искомым, заменяем его
        if (words[i] === old_word) {
            result.push(new_word);
        } else {
            result.push(words[i]);
        }
        i++;
    }

    // Соединяем слова обратно в предложение
    return result.join(' ');
}