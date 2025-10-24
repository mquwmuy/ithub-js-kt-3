/**
 * @param {string[]} values - Массив строк
 * @returns {number} Сумма по численным данным
 *
 * @description Подсчет суммы элементов массива,
 * корректно переводимых из строки в численный вид.
 */
export function calculateSum(values) {
    if (values.length === 0) {
        throw new Error("Передан пустой массив");
    }
    let sum = 0;
    let array = [];

    for (let i = 0; i < values.length; i++) {
        const int = Number(values[i]);
        if (!isNaN(int)) {
            array.push(int);
            sum += int;
        }
    }
    if (array.length === 0) {
        throw new Error("Отсутствуют численные данные");
    }

    return sum;
}
