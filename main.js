let taskNum = +prompt('Выберите задание: \n 1 - Бананасы, \n 2 - Сумма четных чисел, \n 3 - Возведение в степень, \n 4 - Лесенка.')

switch (taskNum) {
    case 1:

        let banana = +prompt("Введите число больше 0:");
        while (banana <= 0 || isNaN(banana)) {
            banana = +prompt("Ошибка! Введите число больше 0:");
        }
        for (let i = 1; i <= banana; i++) {
            if (i === 1) {
                console.log(i + " banana");
            } else {
                console.log(i + " bananas");
            }
        }
        break;

    case 2:

        let num1 = +prompt("Введите число:");
        while (num1 <= 0 || isNaN(num1)) {
            num1 = +prompt("Ошибка! Введите число больше 0:");
        }
        let sum = 0;
        for (let i = 1; i <= num1; i++) {
            if (i % 2 === 0) {
                sum += i;
            }
        }
        console.log("Сумма четных чисел:", sum);
        console.log("Ваше число суммируется включительно");

        break;

    case 3:

        let num2 = +prompt("Введите число:");
        while (num2 <= 0 || isNaN(num2)) {
            num2 = +prompt("Ошибка! Введите число больше 0:");
        }
        let power = +prompt("Введите степень:");
        while (power <= 0 || isNaN(power)) {
            power = +prompt("Ошибка! Введите число больше 0:");
        }
        let result = 1;
        for (let i = 1; i <= power; i++) {
            result *= num2;
        }
        alert(result);

        break;

    case 4:

        let steps = +prompt('Количество ступеней лесенки: ');
        while (steps <= 0 || isNaN(steps)) {
            steps = +prompt("Ошибка! Введите число больше 0:");
        }
        let s1 = prompt('1/3 Символ лесенки (начало): ');           // РЕКОМЕНДУЮ СТАВИТЬ '8'
        let s2 = prompt('2/3 Символ лесенки (наращивается): ');     // РЕКОМЕНДУЮ СТАВИТЬ '='
        let s3 = prompt('3/3 Символ лесенки (конец): ');            // РЕКОМЕНДУЮ СТАВИТЬ 'э'
        let st = "";
        for (let i = 1; i <= steps; i++) {
            st += s2;
            console.log(s1 + st + s3);
        }
        alert('Откройте консоль')

        break;

    default:
        alert('Выберите задание от 1 до 4');
}