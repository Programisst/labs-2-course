// Строгий режим
'use strict';

// Первая программа
{
	console.log('Привет, мир!');
}

// Подключение файла, несколько файлов, кеширование
// (файл подключён в index.html: <script src="script.js?v=2"></script>)
{
	console.log('script.js подключён');
}

// Комментарии
{
	// однострочный комментарий
	/* многострочный
	   комментарий */
	console.log('комментарии не выполняются');
}

// Переменные: использование, несколько переменных, изменение
{
	let num = 123;
	console.log(num); // 123
	let a = 1, b = 2, c = 3;
	console.log(a, b, c); // 1 2 3
	a = 10;
	a = 20;
	console.log(a); // 20
}

// Математические операции, приоритет, скобки
{
	console.log(1 + 2 + 3); // 6
	let a = 10, b = 2;
	console.log(a + b, a - b, a * b, a / b); // 12 8 20 5
	console.log(10 + 5, (10 - 5) + 7); // 15 12
	console.log(5 + 5 * 3, 5 + 5 * 3 + 3); // 20 23
	console.log(8 / 2 + 2, 8 + 2 / 2); // 6 9
	console.log(8 / 2 * 2, 8 * 4 / 2 / 2); // 8 8
	console.log((2 + 3) * (2 + 3), (2 + 3) * 2 + 3); // 25 13
	console.log(2 * (2 + 4 * (3 + 1))); // 40
	console.log(2 * 8 / 4, (2 * 8) / 4, 2 * (8 / 4)); // 4 4 4
}

// Дроби, отрицательные числа, остаток от деления
{
	console.log(1.5 + 0.75); // 2.25
	let a = 25;
	console.log(-100, a * -1); // -100 -25
	console.log(13 % 5); // 3
}

// Возведение в степень и его приоритет
{
	console.log(2 ** 10); // 1024
	console.log(3 * 2 ** 3, (3 * 2) ** 3); // 24 216
	console.log(3 * 2 ** (3 + 1), 2 ** 3 * 3); // 48 24
	console.log(3 * 2 ** 3 * 3); // 72
}

// Строки, сложение строк, длина строки
{
	let name = 'Саид', surname = 'Сейдаметов';
	console.log(name + ' ' + surname);
	console.log('!!!');
	console.log('java' + 'script'); // javascript
	console.log('hello' + ' ' + 'world'); // hello world
	console.log('Привет'.length); // 6
}

// Шаблонные строки и многострочность
{
	let str1 = 'xxx', str2 = 'yyy';
	console.log(`aaa ${str1} bbb ${str2} ccc`); // aaa xxx bbb yyy ccc
	console.log(`a
b
c`);
}

// undefined, null, true и false, NaN, Infinity
{
	let a;
	console.log(a, null); // undefined null
	console.log(true, false);
	console.log('abc' * 'def'); // NaN
	console.log(10 / 0, -10 / 0); // Infinity -Infinity
}

// Консоль: вывод и типы данных
{
	console.log(123);
	console.log(1, 2, 3);
	console.log('текст', true, null, undefined);
}

// Ошибки в консоли
{
	try {
		console.log(notDefined);
	} catch (e) {
		console.error(e.message); // notDefined is not defined
	}
}

// Константы
{
	const PI = 3.14;
	let radius = 10;
	console.log(2 * PI * radius); // 62.800000000000004
}

// Автоматическое преобразование типов
{
	console.log('5' + '2', '5' + 2, 5 + '2', 5 + 2); // 52 52 52 7
	console.log('5' * '2', '5' - '2', '5' / '2', '5' % '2'); // 10 3 2.5 1
	console.log('5s' * '2', '5s' + '2'); // NaN 5s2
	console.log((-'5') + (-'2')); // -7
	console.log('5' * 1 + '2' * 1, '5' * '1' + '2' * '1'); // 7 7
	console.log('' + 3 + 1); // 31
}

// Преобразование к числу, выделение чисел
{
	console.log(Number('10') + Number('20')); // 30
	console.log(Number('2') + Number('3'), 2 + Number('3'), '2' + Number('3')); // 5 5 23
	let a = '2', b = '3';
	console.log(+a + +b); // 5
	console.log(parseInt('5px') + parseInt('6px')); // 11
	console.log(parseFloat('5.5px') + parseFloat('6.25px') + 'px'); // 11.75px
}

// Преобразование к строке
{
	console.log(String(5) + String(2)); // 52
	console.log(String(12345).length); // 5
	console.log(String(123).length + String(4567).length); // 7
}

// Преобразование логического типа
{
	console.log(true + 3, true + true, true - true, true + false); // 4 2 0 1
	console.log('1' + true, String(true) + 1); // 1true true1
	console.log(String(true) + Number(true)); // true1
}

// Преобразование к логическому типу
{
	console.log(Boolean(3), Boolean(0), Boolean(-1), Boolean(-0), Boolean(+0)); // true false true false false
	console.log(Boolean('abc'), Boolean(''), Boolean('0')); // true false true
	console.log(Boolean(true), Boolean(false), Boolean('true'), Boolean('false')); // true false true true
	console.log(Boolean(null), Boolean('null'), Boolean(undefined), Boolean('undefined')); // false true false true
	console.log(Boolean(NaN), Boolean('NaN'), Boolean(3 * 'abc')); // false true false
	console.log(Boolean(Infinity), Boolean(1 / 0)); // true true
}

// Символы строки, последний символ
{
	let str = 'abcde';
	console.log(str[0], str[2], str[4]); // a c e
	console.log(str[4] + str[3] + str[2] + str[1] + str[0]); // edcba
	let num = 2;
	console.log(str[num]); // c
	console.log(str[str.length - 1], str[str.length - 2], str[str.length - 3]); // e d c
}

// Строки с цифрами, цифры числа
{
	let str = String(12345);
	console.log(+str[0] + +str[1] + +str[2] + +str[3] + +str[4]); // 15
	console.log(str[0] * str[1] * str[2] * str[3] * str[4]); // 120
	console.log(str[4] + str[3] + str[2] + str[1] + str[0]); // 54321
}

// Изменение переменной, сокращённые операции, инкремент
{
	let num = 1;
	num = num + 1;
	num = num + 1;
	console.log(num); // 3
	num = 47;
	num += 7;
	num -= 18;
	num *= 10;
	num /= 15;
	console.log(num); // 24
	num = 10;
	num++;
	num++;
	num--;
	console.log(num); // 11
}

// Префиксный и постфиксный тип
{
	let num = 3;
	console.log(++num); // 4
	num = 3;
	console.log(num++); // 3
	let num1 = 3;
	let num2 = ++num1;
	console.log(num1, num2); // 4 4
	num1 = 3;
	num2 = num1--;
	console.log(num1, num2); // 2 3
}

// Неточные вычисления
{
	console.log(0.1 * 0.2); // 0.020000000000000004
	console.log(0.3 - 0.1); // 0.19999999999999998
}

// Функция prompt (значения заданы вручную, prompt возвращает строку)
{
	let age = '20'; // prompt('Сколько вам лет?')
	console.log('Ваш возраст: ' + age);
	let num1 = '3', num2 = '4';
	console.log(num1 + num2, Number(num1) + Number(num2)); // 34 7
	let a = 5, b = 3;
	console.log(a * a, 2 * (a + b)); // 25 16
}

// Вывод текста в документ
{
	let str = 'text';
	document.write('Какой-нибудь текст<br>');
	document.write('<i>Курсивный текст</i><br>');
	document.write(str + '<br>');
	document.write('1<br>2<br>3<br>4<br>5<br>');
}

// Поиск ошибок в коде (исправленные варианты)
{
	let num1 = 1, num2 = 2;
	console.log('сумма: ' + (num1 + num2)); // сумма: 3
	let num = '123';
	console.log(+num[0] + +num[1] + +num[2]); // 6
	let str = String(123);
	console.log(str[0], str.length, str[str.length - 1]); // 1 3 3
	console.log(24 * 60 * 60); // 86400
	console.log(Number('123') + Number('456')); // 579
}

// Практика на операции
{
	console.log(24 * 60 * 60); // 86400 секунд в сутках
	console.log(24 * 60 * 60 * 30); // 2592000 секунд в месяце
	console.log(24 * 60 * 60 * 365); // 31536000 секунд в году
	console.log(24 * 60, 24 * 60 * 365); // 1440 525600 минут
	console.log(1024 * 1024); // 1048576 байт в мегабайте
	console.log(1024 * 1024 * 1024); // 1073741824 байт в гигабайте
	console.log(1024 * 1024 * 1024 * 1024); // 1099511627776 байт в терабайте
}

// Практика на формулы
{
	let r = 10;
	console.log(Math.PI * r ** 2); // 314.159... площадь круга
	let a = 5, b = 3;
	console.log(a ** 2, a * b, 2 * (a + b)); // 25 15 16
	console.log(25 * 9 / 5 + 32); // 77 (градусы Цельсия в Фаренгейты)
	console.log((77 - 32) * 5 / 9); // 25 (обратно)
}
