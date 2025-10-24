/**
 * @param {string[]} values - Массив строк
 * @returns {number} Сумма по численным данным
 * @description Подсчет суммы элементов массива,
 * корректно переводимых из строки в численный вид.
 */
export function calculateSum(values) {
    let sum = 0;
    let array = [];

    if (values.length === 0) {
        throw new Error("Передан пустой массив");
    }

    for (let i = 0; i < values.length; i++) {
        const num = Number(values[i]);
        if (!isNaN(num)) {
            array.push(num);
            sum += num;
        }
    }
    if (array.length === 0) {
        throw new Error("Отсутствуют численные данные");
    }

    return sum;
}
