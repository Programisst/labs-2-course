// Лабораторная работа 8. Функции

function getBox(id) {
	return document.querySelector('[data-demo="' + id + '"]') || document;
}

function lesson(title) {
	console.log('%c' + title, 'font-weight: bold; font-size: 13px; color: #4ea1ff');
}

function task(lesson, n, run) {
	console.group('Задание ' + n);
	run(getBox(lesson + '-' + n));
	console.groupEnd();
}

// 1. Основы работы с пользовательскими функциями в JavaScript
lesson('1. Основы работы с пользовательскими функциями в JavaScript');
// Задание 1
task('basis-intro', 1, function (box) {
	function showName() {
		console.log('Саид');
	}
	showName();
});

// Задание 2
task('basis-intro', 2, function (box) {
	function showSum() {
		let sum = 0;
		for (let i = 1; i <= 100; i++) {
			sum += i;
		}
		console.log(sum);
	}
	showSum();
});

// 2. Параметры функций в JavaScript
lesson('2. Параметры функций в JavaScript');
// Задание 1
task('basis-parameters', 1, function (box) {
	function cube(num) {
		console.log(num ** 3);
	}
	cube(3);
	cube(5);
});

// Задание 2
task('basis-parameters', 2, function (box) {
	function checkSign(num) {
		if (num > 0) {
			console.log('+++');
		} else {
			console.log('---');
		}
	}
	checkSign(5);
	checkSign(-5);
});

// 3. Несколько параметров функций в JavaScript
lesson('3. Несколько параметров функций в JavaScript');
// Задание 1
task('basis-several-parameters', 1, function (box) {
	function sum(num1, num2, num3) {
		console.log(num1 + num2 + num3);
	}
	sum(1, 2, 3);
});

// 4. Параметры-переменные функций в JavaScript
lesson('4. Параметры-переменные функций в JavaScript');
// Задание 1
task('basis-parameters-variables', 1, function (box) {
	function func(num1, num2, num3) {
		console.log(num1 + num2 + num3);
	}
	let param1 = 1;
	let param2 = 2;
	let param3 = 3;
	func(param1, param2, param3);
});

// 5. Необязательные параметры в JavaScript
lesson('5. Необязательные параметры в JavaScript');
// Задание 1
task('basis-optional-parameters', 1, function (box) {
	function func(num = 5) {
		console.log(num * num);
	}
	func(2);
	func(3);
	func();
});

// Задание 2
task('basis-optional-parameters', 2, function (box) {
	function func(num1 = 0, num2 = 0) {
		console.log(num1 + num2);
	}
	func(2, 3);
	func(3);
	func();
});

// 6. Инструкция return в JavaScript
lesson('6. Инструкция return в JavaScript');
// Задание 1
task('basis-return', 1, function (box) {
	function cube(num) {
		return num ** 3;
	}
	let res = cube(3);
	console.log(res);
});

// Задание 2
task('basis-return', 2, function (box) {
	function sqrt(num) {
		return Math.sqrt(num);
	}
	let res = sqrt(3) + sqrt(4);
	console.log(res);
});

// 7. Последовательный вызов функций в JavaScript
lesson('7. Последовательный вызов функций в JavaScript');
// Задание 1
task('basis-sequential-calling', 1, function (box) {
	function sqrt(num) {
		return Math.sqrt(num);
	}
	function round(num) {
		return num.toFixed(3);
	}
	console.log(round(sqrt(2)));
});

// Задание 2
task('basis-sequential-calling', 2, function (box) {
	function sqrt(num) {
		return Math.sqrt(num);
	}
	function sum(num1, num2, num3) {
		return num1 + num2 + num3;
	}
	console.log(sum(sqrt(2), sqrt(3), sqrt(4)));
});

// Задание 3
task('basis-sequential-calling', 3, function (box) {
	function sqrt(num) {
		return Math.sqrt(num);
	}
	function sum(num1, num2, num3) {
		return num1 + num2 + num3;
	}
	function round(num) {
		return num.toFixed(3);
	}
	let res = round(sum(sqrt(2), sqrt(3), sqrt(4)));
	console.log(res);
});

// 8. Toнкое место return в JavaScript
lesson('8. Toнкое место return в JavaScript');
// Задание 1
task('basis-return-nuance', 1, function (box) {
	function func(num) {
		return num;
		let res = num ** 2;
		return res;
	}
	console.log(func(3));
	console.log('Причина: return завершает функцию сразу');
});

// Задание 2
task('basis-return-nuance', 2, function (box) {
	function func(num) {
		if (num <= 0) {
			return Math.abs(num);
		} else {
			return num ** 2;
		}
	}
	console.log(func(10));
	console.log(func(-5));
});

// Задание 3
task('basis-return-nuance', 3, function (box) {
	function func(num) {
		if (num <= 0) {
			return Math.abs(num);
		}
		return num ** 2;
	}
	console.log(func(10));
	console.log(func(-5));
});

// 9. Цикл и return в JavaScript
lesson('9. Цикл и return в JavaScript');
// Задание 1
task('basis-return-loop', 1, function (box) {
	function func(num) {
		let sum = 0;
		for (let i = 1; i <= num; i++) {
			sum += i;
		}
		return sum;
	}
	console.log(func(5));
});

// 10. Применение return в циклах в JavaScript
lesson('10. Применение return в циклах в JavaScript');
// Задание 1
task('basis-return-loop-applying', 1, function (box) {
	function func(num) {
		let count = 0;
		while (num >= 10) {
			num = num / 2;
			count++;
		}
		return count;
	}
	console.log(func(100));
});

// 11. Прием работы с return в JavaScript
lesson('11. Прием работы с return в JavaScript');
// Задание 1
task('basis-return-trick', 1, function (box) {
	function func(num1, num2) {
		if (num1 > 0 && num2 > 0) {
			return num1 * num2;
		}
		return num1 - num2;
	}
	console.log(func(3, 4));
});

// 12. Флаги в функциях JavaScript
lesson('12. Флаги в функциях JavaScript');
// Задание 1
task('basis-flags', 1, function (box) {
	function allEven(arr) {
		for (let elem of arr) {
			if (elem % 2 !== 0) {
				return false;
			}
		}
		return true;
	}
	console.log(allEven([2, 4, 6]));
	console.log(allEven([2, 3, 6]));
});

// Задание 2
task('basis-flags', 2, function (box) {
	function allOddDigits(num) {
		let str = String(num);
		for (let digit of str) {
			if (+digit % 2 === 0) {
				return false;
			}
		}
		return true;
	}
	console.log(allOddDigits(1357));
	console.log(allOddDigits(1358));
});

// Задание 3
task('basis-flags', 3, function (box) {
	function hasDoubles(arr) {
		for (let i = 0; i < arr.length - 1; i++) {
			if (arr[i] === arr[i + 1]) {
				return true;
			}
		}
		return false;
	}
	console.log(hasDoubles([1, 2, 2, 3]));
	console.log(hasDoubles([1, 2, 3, 4]));
});

// 13. Логические операторы без if в функциях JavaScript
lesson('13. Логические операторы без if в функциях JavaScript');
// Задание 1
task('basis-logical-operators', 1, function (box) {
	function func(a, b) {
		return a == b;
	}
	console.log(func(3, 3));
	console.log(func(3, 4));
});

// Задание 2
task('basis-logical-operators', 2, function (box) {
	function func(a, b) {
		return a != b;
	}
	console.log(func(3, 4));
});

// Задание 3
task('basis-logical-operators', 3, function (box) {
	function func(a, b) {
		return a + b >= 10;
	}
	console.log(func(5, 5));
	console.log(func(3, 4));
});

// Задание 4
task('basis-logical-operators', 4, function (box) {
	function func(num) {
		return num >= 0;
	}
	console.log(func(5));
	console.log(func(-5));
});

// 14. Советы по созданию функций в JavaScript
lesson('14. Советы по созданию функций в JavaScript');
// Задание 1
task('basis-advices', 1, function (box) {
	function getAverage(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res / arr.length;
	}
	console.log(getAverage([2, 4, 6]));
});

// Задание 2
task('basis-advices', 2, function (box) {
	function getSum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	function func(arr1, arr2) {
		return getSum(arr1) / getSum(arr2);
	}
	console.log(func([1, 2, 3], [1, 2, 3]));
});

// Задание 3
task('basis-advices', 3, function (box) {
	function getProduct(arr) {
		let res = 1;
		for (let elem of arr) {
			res *= elem;
		}
		return res;
	}
	console.log(getProduct([2, 3, 4]));
});

// 15. Поиск ошибок в коде с функциями JavaScript
lesson('15. Поиск ошибок в коде с функциями JavaScript');
// Задание 1
task('basis-mistakes', 1, function (box) {
	function func1() {
		return 3;
	}
	function func2() {
		return 5;
	}
	console.log(func1() + func2());
});

// Задание 2
task('basis-mistakes', 2, function (box) {
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	console.log(sum([1, 2, 3, 4, 5]));
});

// Задание 3
task('basis-mistakes', 3, function (box) {
	let arr = [1, 2, 3, 4, 5];
	function func(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		console.log(res);
	}
	func(arr);
});

// Задание 4
task('basis-mistakes', 4, function (box) {
	function func1() {
		return 3;
	}
	function func2() {
		return 5;
	}
	console.log(func1() + func2());
});

// Задание 5
task('basis-mistakes', 5, function (box) {
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	let result = sum([1, 2, 3, 4, 5]);
	console.log(result);
});

// Задание 6
task('basis-mistakes', 6, function (box) {
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	let res = sum([1, 2, 3, 4, 5]);
	console.log(res);
});

// Задание 7
task('basis-mistakes', 7, function (box) {
	function add(num) {
		if (num <= 9) {
			return '0' + num;
		}
		return num;
	}
	console.log(add(5));
	console.log(add(15));
});

// Задание 8
task('basis-mistakes', 8, function (box) {
	let arr = [1, 2, 3, 4, 5];
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	let result = sum(arr);
	console.log(result);
});

// Задание 9
task('basis-mistakes', 9, function (box) {
	function getDigitsSum(num) {
		let arr = String(num).split('');
		let sum = 0;
		for (let elem of arr) {
			sum += Number(elem);
		}
		return sum;
	}
	console.log(getDigitsSum(12345));
});

// Задание 10
task('basis-mistakes', 10, function (box) {
	function isPrime(num) {
		if (num < 2) {
			return false;
		}
		for (let i = 2; i < num; i++) {
			if (num % i === 0) {
				return false;
			}
		}
		return true;
	}
	console.log(isPrime(13));
	console.log(isPrime(12));
});

// 16. Практика на функции JavaScript
lesson('16. Практика на функции JavaScript');
// Задание 1
task('basis-practicum', 1, function (box) {
	function getDivisors(num) {
		let res = [];
		for (let i = 1; i <= num; i++) {
			if (num % i === 0) {
				res.push(i);
			}
		}
		return res;
	}
	console.log(getDivisors(12));
});

// Задание 2
task('basis-practicum', 2, function (box) {
	function getCommonDivisors(num1, num2) {
		let res = [];
		let max = Math.min(num1, num2);
		for (let i = 1; i <= max; i++) {
			if (num1 % i === 0 && num2 % i === 0) {
				res.push(i);
			}
		}
		return res;
	}
	console.log(getCommonDivisors(12, 18));
});

// Задание 3
task('basis-practicum', 3, function (box) {
	function getDigitsSum(num) {
		let sum = 0;
		for (let digit of String(num)) {
			sum += Number(digit);
		}
		return sum;
	}
	console.log(getDigitsSum(12345));
});

// Задание 4
task('basis-practicum', 4, function (box) {
	function getWeekDay() {
		let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
		            'четверг', 'пятница', 'суббота'];
		return days[new Date().getDay()];
	}
	console.log(getWeekDay());
});

// Задание 5
task('basis-practicum', 5, function (box) {
	function getWeekDay(date) {
		let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
		            'четверг', 'пятница', 'суббота'];
		return days[date.getDay()];
	}
	console.log(getWeekDay(new Date('2026-09-21')));
});

// Задание 6
task('basis-practicum', 6, function (box) {
	function secondsToDays(seconds) {
		return Math.floor(seconds / 86400);
	}
	console.log(secondsToDays(200000));
});

// Задание 7
task('basis-practicum', 7, function (box) {
	function isLeapYear(year) {
		return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
	}
	console.log(isLeapYear(2024));
	console.log(isLeapYear(2023));
	console.log(isLeapYear(2000));
});

// Задание 8
task('basis-practicum', 8, function (box) {
	function isPrime(num) {
		if (num < 2) {
			return false;
		}
		for (let i = 2; i < num; i++) {
			if (num % i === 0) {
				return false;
			}
		}
		return true;
	}
	console.log(isPrime(13));
	console.log(isPrime(12));
});

// 17. Глобальные переменные в функциях в JavaScript
lesson('17. Глобальные переменные в функциях в JavaScript');
// Задание 1
task('variables-global', 1, function (box) {
	let num = 5;
	function func() {
		console.log(num);
	}
	func();
});

// Задание 2
task('variables-global', 2, function (box) {
	let num = 10;
	function func1() {
		console.log('func1: ' + num);
	}
	function func2() {
		console.log('func2: ' + num);
	}
	func1();
	func2();
});

// Задание 3
task('variables-global', 3, function (box) {
	let arr = [1, 2, 3, 4, 5];
	function getSum() {
		let sum = 0;
		for (let elem of arr) {
			sum += elem;
		}
		return sum;
	}
	console.log(getSum());
});

// 18. Локальные переменные в функциях в JavaScript
lesson('18. Локальные переменные в функциях в JavaScript');
// Задание 1
task('variables-local', 1, function (box) {
	function func() {
		let num = 5;
		console.log('Внутри функции: ' + num);
	}
	func();
	try {
		console.log(num);
	} catch (e) {
		console.log('Снаружи: ' + e.message);
	}
});

// Задание 2
task('variables-local', 2, function (box) {
	function func() {
		let count = 0;
		count++;
		return count;
	}
	console.log(func());
	console.log(func());
});

// 19. Одинаковые имена переменных в функциях в JavaScript
lesson('19. Одинаковые имена переменных в функциях в JavaScript');
// Задание 1
task('variables-names-coincidence', 1, function (box) {
	let num = 1;
	function func() {
		let num = 2;
		console.log('Внутри функции: ' + num);
	}
	func();
	console.log('Снаружи: ' + num);
});

// Задание 2
task('variables-names-coincidence', 2, function (box) {
	let str = 'глобальная';
	function func() {
		let str = 'локальная';
		return str;
	}
	console.log(func());
	console.log(str);
});

// 20. Изменение глобальных переменных в JavaScript
lesson('20. Изменение глобальных переменных в JavaScript');
// Задание 1
task('variables-global-variables-changing', 1, function (box) {
	let num = 1;
	function func() {
		num = 2;
	}
	func();
	console.log(num);
});

// Задание 2
task('variables-global-variables-changing', 2, function (box) {
	let num = 1;
	function func() {
		num = 2;
	}
	console.log(num);
});

// Задание 3
task('variables-global-variables-changing', 3, function (box) {
	let num = 1;
	function func() {
		let num = 2;
	}
	func();
	console.log(num);
});

// Задание 4
task('variables-global-variables-changing', 4, function (box) {
	let num = 1;
	function func() {
		let num = 2;
	}
	console.log(num);
	func();
});

// Задание 5
task('variables-global-variables-changing', 5, function (box) {
	let num = 1;
	function func() {
		num = 2;
	}
	console.log(num);
	func();
});

// Задание 6
task('variables-global-variables-changing', 6, function (box) {
	let num = 1;
	function func() {
		num++;
	}
	func();
	func();
	func();
	console.log(num);
});

// Задание 7
task('variables-global-variables-changing', 7, function (box) {
	function func() {
		num = 2;
	}
	let num = 1;
	console.log(num);
	func();
});

// Задание 8
task('variables-global-variables-changing', 8, function (box) {
	function func() {
		num = 2;
	}
	let num = 1;
	func();
	console.log(num);
});

// 21. Глобальные переменные и параметры функций в JavaScript
lesson('21. Глобальные переменные и параметры функций в JavaScript');
// Задание 1
task('variables-global-variables-and-parameters', 1, function (box) {
	function func(localNum) {
		console.log(localNum);
	}
	func(1);
});

// Задание 2
task('variables-global-variables-and-parameters', 2, function (box) {
	function func(localNum) {
		console.log(localNum);
	}
	let num = 1;
	func(num);
});

// Задание 3
task('variables-global-variables-and-parameters', 3, function (box) {
	function func(localNum) {
		console.log(localNum);
	}
	let num = 1;
	func(num);
	num = 2;
});

// Задание 4
task('variables-global-variables-and-parameters', 4, function (box) {
	let num = 1;
	function func(localNum) {
		console.log(localNum);
	}
	num = 2;
	func(num);
});

// Задание 5
task('variables-global-variables-and-parameters', 5, function (box) {
	function func(localNum) {
		localNum = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
});

// Задание 6
task('variables-global-variables-and-parameters', 6, function (box) {
	function func(localNum) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
});

// Задание 7
task('variables-global-variables-and-parameters', 7, function (box) {
	function func(localNum) {
		let num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
});

// 22. Совпадение имен с параметрами в JavaScript
lesson('22. Совпадение имен с параметрами в JavaScript');
// Задание 1
task('variables-parameters-names-coincidence', 1, function (box) {
	function func(num) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
});

// Задание 2
task('variables-parameters-names-coincidence', 2, function (box) {
	function func() {
		num = 2;
	}
	let num = 1;
	func();
	console.log(num);
});

// Задание 3
task('variables-parameters-names-coincidence', 3, function (box) {
	function func() {
		let num = 2;
	}
	let num = 1;
	func();
	console.log(num);
});

// 23. Параметры-объекты JavaScript
lesson('23. Параметры-объекты JavaScript');
// Задание 1
task('variables-parameters-objects', 1, function (box) {
	function func(obj) {
		obj.a = '!';
	}
	let obj = {a: 1, b: 2, c: 3};
	func(obj);
	console.log(JSON.stringify(obj));
});

// Задание 2
task('variables-parameters-objects', 2, function (box) {
	function func(arg) {
		arg = '!';
	}
	let obj = {a: 1, b: 2, c: 3};
	func(obj.a);
	console.log(JSON.stringify(obj));
});

// Задание 3
task('variables-parameters-objects', 3, function (box) {
	function func(obj) {
		obj = '!';
	}
	let obj = {a: 1, b: 2, c: 3};
	func(obj.a);
	console.log(JSON.stringify(obj));
});

// Задание 4
task('variables-parameters-objects', 4, function (box) {
	function func(arr) {
		arr.splice(1, 1);
	}
	let arr = [1, 2, 3];
	func(arr);
	console.log(arr);
});

// Задание 5
task('variables-parameters-objects', 5, function (box) {
	function func(arr) {
		arr.slice(1, 1);
	}
	let arr = [1, 2, 3];
	func(arr);
	console.log(arr);
});

// Задание 6
task('variables-parameters-objects', 6, function (box) {
	function func(arr) {
		let newArr = arr;
		newArr[0] = '!';
	}
	let arr = [1, 2, 3];
	func(arr);
	console.log(arr);
});

// 24. Исходный код функции и ее результат в JavaScript
lesson('24. Исходный код функции и ее результат в JavaScript');
// Задание 1
task('types-function-code-result', 1, function (box) {
	function func() {
		return 5;
	}
	console.log(String(func));
	console.log(func());
});

// 25. Функция как переменная в JavaScript
lesson('25. Функция как переменная в JavaScript');
// Задание 1
task('types-function-as-variable', 1, function (box) {
	function func() {
		return 'какая-то строка';
	}
	console.log('Функция создана');
});

// Задание 2
task('types-function-as-variable', 2, function (box) {
	function func() {
		return 'какая-то строка';
	}
	console.log(func());
});

// Задание 3
task('types-function-as-variable', 3, function (box) {
	function func() {
		return 'какая-то строка';
	}
	console.log(String(func));
});

// Задание 4
task('types-function-as-variable', 4, function (box) {
	function func() {
		return 'какая-то строка';
	}
	let f = func;
	f = 123;
	console.log(f);
});

// 26. Запись функции в другую переменную в JavaScript
lesson('26. Запись функции в другую переменную в JavaScript');
// Задание 1
task('types-function-to-variable', 1, function (box) {
	function func1() {
		return 3;
	}
	console.log(func1());
});

// Задание 2
task('types-function-to-variable', 2, function (box) {
	function func1() {
		return 3;
	}
	let func2 = func1;
	console.log(func2());
});

// Задание 3
task('types-function-to-variable', 3, function (box) {
	function func1() {
		return 3;
	}
	let func2 = func1;
	console.log(func1() + func2());
});

// 27. Присваивание функций в переменные в JavaScript
lesson('27. Присваивание функций в переменные в JavaScript');
// Задание 1
task('types-function-variable-assigning', 1, function (box) {
	let func1 = function () {
		return 1;
	};
	console.log(func1());
});

// Задание 2
task('types-function-variable-assigning', 2, function (box) {
	let func2 = function () {
		return 2;
	};
	console.log(func2());
});

// Задание 3
task('types-function-variable-assigning', 3, function (box) {
	let func1 = function () {
		return 1;
	};
	let func2 = function () {
		return 2;
	};
	console.log(func1() + func2());
});

// 28. Function expression и Function declaration в JavaScript
lesson('28. Function expression и Function declaration в JavaScript');
// Задание 1
task('types-declaration-types', 1, function (box) {
	function func() {
		console.log('!');
	}
	func();
	console.log('Это Function Declaration');
});

// Задание 2
task('types-declaration-types', 2, function (box) {
	let func = function () {
		console.log('!');
	};
	func();
	console.log('Это Function Expression');
});

// 29. Разница объявлений функции
lesson('29. Разница объявлений функции');
// Задание 1
task('types-declaration-types-difference', 1, function (box) {
	func();
	function func() {
		console.log('Функция вызвана выше своего объявления');
	}
});

// Задание 2
task('types-declaration-types-difference', 2, function (box) {
	try {
		func();
	} catch (e) {
		console.log('Ошибка: ' + e.message);
	}
	let func = function () {
		console.log('!');
	};
});

// 30. Toчка с запятой при объявлении функций в JavaScript
lesson('30. Toчка с запятой при объявлении функций в JavaScript');
// Задание 1
task('types-declaration-types-semicolon', 1, function (box) {
	let func1 = function () { console.log('!') };
	let func2 = function () {
		console.log('!')
	};
	function func3() {
		console.log('!')
	}
	console.log('Точки с запятой расставлены после func1 и func2');
});

// 31. Нюансы функциональных выражений в JavaScript
lesson('31. Нюансы функциональных выражений в JavaScript');
// Задание 1
task('types-expressions-nuances', 1, function (box) {
	console.log('Function Declaration');
});

// Задание 2
task('types-expressions-nuances', 2, function (box) {
	console.log('Function Expression');
});

// Задание 3
task('types-expressions-nuances', 3, function (box) {
	console.log('Function Expression');
});

// Задание 4
task('types-expressions-nuances', 4, function (box) {
	console.log('Function Expression');
});

// Задание 5
task('types-expressions-nuances', 5, function (box) {
	console.log('Function Expression');
});

// Задание 6
task('types-expressions-nuances', 6, function (box) {
	console.log('Function Expression');
});

// Задание 7
task('types-expressions-nuances', 7, function (box) {
	console.log('Function Expression');
});

// Задание 8
task('types-expressions-nuances', 8, function (box) {
	console.log('Function Expression');
});

// 32. Как проверить тип функции в JavaScript
lesson('32. Как проверить тип функции в JavaScript');
// Задание 1
task('types-declaration-type-check', 1, function (box) {
	console.log('Function Expression');
});

// Задание 2
task('types-declaration-type-check', 2, function (box) {
	console.log('Function Expression');
});

// Задание 3
task('types-declaration-type-check', 3, function (box) {
	console.log('Function Expression');
});

// Задание 4
task('types-declaration-type-check', 4, function (box) {
	console.log('Function Declaration');
});

// 33. Выражение слева функции в JavaScript
lesson('33. Выражение слева функции в JavaScript');
// Задание 1
task('types-left-expression', 1, function (box) {
	console.log('Function Expression');
});

// Задание 2
task('types-left-expression', 2, function (box) {
	console.log('Function Declaration');
});

// Задание 3
task('types-left-expression', 3, function (box) {
	console.log('Function Expression');
});

// Задание 4
task('types-left-expression', 4, function (box) {
	console.log('Function Expression');
});

// Задание 5
task('types-left-expression', 5, function (box) {
	console.log('Function Expression');
});

// 34. Выражение справа функции в JavaScript
lesson('34. Выражение справа функции в JavaScript');
// Задание 1
task('types-right-expression', 1, function (box) {
	console.log('Function Declaration');
});

// Задание 2
task('types-right-expression', 2, function (box) {
	console.log('Function Declaration');
});

// Задание 3
task('types-right-expression', 3, function (box) {
	console.log('Function Expression');
});

// Задание 4
task('types-right-expression', 4, function (box) {
	console.log('Function Expression');
});

// Задание 5
task('types-right-expression', 5, function (box) {
	console.log('Function Expression');
});

// Задание 6
task('types-right-expression', 6, function (box) {
	console.log('Function Declaration');
});

// 35. Массив с анонимными функциями в JavaScript
lesson('35. Массив с анонимными функциями в JavaScript');
// Задание 1
task('types-anonymous-functions-array', 1, function (box) {
	let arr = [
		function () { return 1; },
		function () { return 2; },
		function () { return 3; },
	];
	console.log('Массив с тремя функциями создан');
});

// Задание 2
task('types-anonymous-functions-array', 2, function (box) {
	let arr = [
		function () { return 1; },
		function () { return 2; },
		function () { return 3; },
	];
	console.log(arr[2]());
});

// Задание 3
task('types-anonymous-functions-array', 3, function (box) {
	let arr = [
		function () { return 1; },
		function () { return 2; },
		function () { return 3; },
	];
	console.log(arr[0]() + arr[1]() + arr[2]());
});

// Задание 4
task('types-anonymous-functions-array', 4, function (box) {
	let arr = [
		function () { return 1; },
		function () { return 2; },
		function () { return 3; },
	];
	for (let func of arr) {
		console.log(func());
	}
});

// 36. Объект с анонимными функциями в JavaScript
lesson('36. Объект с анонимными функциями в JavaScript');
// Задание 1
task('types-anonymous-functions-object', 1, function (box) {
	let obj = {
		first: function () { return 1; },
		second: function () { return 2; },
		third: function () { return 3; },
	};
	console.log(obj.first() + obj.second() + obj.third());
});

// Задание 2
task('types-anonymous-functions-object', 2, function (box) {
	let obj = {
		first: function () { return 1; },
		second: function () { return 2; },
		third: function () { return 3; },
	};
	for (let key in obj) {
		console.log(obj[key]());
	}
});

// 37. Применение объекта с функциями в JavaScript
lesson('37. Применение объекта с функциями в JavaScript');
// Задание 1
task('types-anonymous-functions-object-applying', 1, function (box) {
	let calc = {
		sum: function (arr) {
			let res = 0;
			for (let elem of arr) res += elem;
			return res;
		},
		squaresSum: function (arr) {
			let res = 0;
			for (let elem of arr) res += elem ** 2;
			return res;
		},
		product: function (arr) {
			let res = 1;
			for (let elem of arr) res *= elem;
			return res;
		},
	};
	let arr = [1, 2, 3, 4];
	console.log('Сумма: ' + calc.sum(arr));
	console.log('Сумма квадратов: ' + calc.squaresSum(arr));
	console.log('Произведение: ' + calc.product(arr));
});

// 38. Передача функций параметрами в JavaScript
lesson('38. Передача функций параметрами в JavaScript');
// Задание 1
task('nested-functions-as-parameters', 1, function (box) {
	function test(func1, func2, func3) {
		console.log(func1() + func2() + func3());
	}
	test(
		function () { return 1; },
		function () { return 2; },
		function () { return 3; }
	);
});

// 39. Именованные функции-параметры в JavaScript
lesson('39. Именованные функции-параметры в JavaScript');
// Задание 1
task('nested-named-functions-parameters', 1, function (box) {
	function test(func1, func2, func3) {
		return func1() + func2() + func3();
	}
	console.log(test(
		function () { return 1; },
		function () { return 2; },
		function () { return 3; }
	));
});

// Задание 2
task('nested-named-functions-parameters', 2, function (box) {
	function test(func1, func2, func3) {
		return func1() + func2() + func3();
	}
	function func1() { return 1; }
	function func2() { return 2; }
	function func3() { return 3; }
	console.log(test(func1, func2, func3));
});

// Задание 3
task('nested-named-functions-parameters', 3, function (box) {
	function test(func1, func2, func3) {
		return func1() + func2() + func3();
	}
	let func1 = function () { return 1; };
	let func2 = function () { return 2; };
	let func3 = function () { return 3; };
	console.log(test(func1, func2, func3));
});

// 40. Параметры передаваемых функций в JavaScript
lesson('40. Параметры передаваемых функций в JavaScript');
// Задание 1
task('nested-passing-functions-parameters', 1, function (box) {
	function test(func) {
		console.log(func(3));
	}
	test(function (num) {
		return num ** 3;
	});
});

// Задание 2
task('nested-passing-functions-parameters', 2, function (box) {
	function test(func) {
		console.log(func(3));
	}
	function func(num) {
		return num ** 3;
	}
	test(func);
});

// Задание 3
task('nested-passing-functions-parameters', 3, function (box) {
	function test(func) {
		console.log(func(3));
	}
	let func = function (num) {
		return num ** 3;
	};
	test(func);
});

// Задание 4
task('nested-passing-functions-parameters', 4, function (box) {
	function test(func) {
		console.log(func(2, 3));
	}
	test(function (num1, num2) {
		return num1 + num2;
	});
});

// 41. Передача числа параметром в JavaScript
lesson('41. Передача числа параметром в JavaScript');
// Задание 1
task('nested-number-as-parameter', 1, function (box) {
	function test(num, func1, func2) {
		return func1(num) + func2(num);
	}
	console.log(test(
		3,
		function (n) { return n ** 2; },
		function (n) { return n ** 3; }
	));
});

// 42. Применение передачи функции параметром в JavaScript
lesson('42. Применение передачи функции параметром в JavaScript');
// Задание 1
task('nested-passing-functions-applying', 1, function (box) {
	function test(arr, func) {
		let res = [];
		for (let elem of arr) {
			res.push(func(elem));
		}
		return res;
	}
	console.log(test([1, 2, 3], function (n) { return n * 2; }));
});

// Задание 2
task('nested-passing-functions-applying', 2, function (box) {
	function test(arr, func) {
		let res = [];
		for (let elem of arr) {
			res.push(func(elem));
		}
		return res;
	}
	console.log(test([1, 2, 3, 4], function (n) { return n ** 3; }));
});

// 43. Вложенные функции в JavaScript
lesson('43. Вложенные функции в JavaScript');
// Задание 1
task('nested-inner-functions', 1, function (box) {
	function func(num1, num2) {
		function square(n) {
			return n ** 2;
		}
		function cube(n) {
			return n ** 3;
		}
		return square(num1) + cube(num2);
	}
	console.log(func(2, 3));
});

// 44. Область видимости вложенных функций в JavaScript
lesson('44. Область видимости вложенных функций в JavaScript');
// Задание 1
task('nested-inner-functions-scope', 1, function (box) {
	function test() {
		let num = 1;
		function func() {
			console.log(num);
		}
		func();
	}
	test();
});

// Задание 2
task('nested-inner-functions-scope', 2, function (box) {
	function test() {
		let num = 1;
		function func() {
			console.log(num);
		}
	}
	test();
	console.log('Ничего не выведется: func не вызвана');
});

// Задание 3
task('nested-inner-functions-scope', 3, function (box) {
	function test() {
		let num = 1;
		function func() {
			console.log(num);
		}
		func();
	}
	console.log('Ничего не выведется: test не вызвана');
});

// Задание 4
task('nested-inner-functions-scope', 4, function (box) {
	function test() {
		let num;
		function func() {
			console.log(num);
		}
		num = 1;
		func();
		num = 2;
		func();
	}
	test();
});

// 45. Параметры внешней функции в JavaScript
lesson('45. Параметры внешней функции в JavaScript');
// Задание 1
task('nested-outer-function-parameters', 1, function (box) {
	function test(num1, num2) {
		function func() {
			console.log(num1 + num2);
		}
		func();
	}
	test(1, 2);
});

// Задание 2
task('nested-outer-function-parameters', 2, function (box) {
	function test(num1, num2) {
		function func() {
			console.log(num1 + num2);
		}
		num1 = 2;
		func();
	}
	test(1, 2);
});

// 46. Параметры внешней и внутренней функций в JavaScript
lesson('46. Параметры внешней и внутренней функций в JavaScript');
// Задание 1
task('nested-outer-inner-parameters', 1, function (box) {
	function test(num) {
		function func(localNum) {
			console.log(localNum);
		}
		func(num);
	}
	test(1);
});

// Задание 2
task('nested-outer-inner-parameters', 2, function (box) {
	function test(num) {
		function func(localNum) {
			console.log(localNum);
		}
		func(num + 1);
	}
	test(1);
});

// Задание 3
task('nested-outer-inner-parameters', 3, function (box) {
	function test(num) {
		function func(localNum) {
			console.log(num);
		}
		func(num + 1);
	}
	test(1);
});

// Задание 4
task('nested-outer-inner-parameters', 4, function (box) {
	function test(num) {
		function func(localNum) {
			localNum = 2;
		}
		func(num);
		console.log(num);
	}
	test(1);
});

// Задание 5
task('nested-outer-inner-parameters', 5, function (box) {
	function test(num) {
		function func(localNum) {
			localNum = 2;
		}
		func(num);
		try {
			console.log(localNum);
		} catch (e) {
			console.log('Ошибка: ' + e.message);
		}
	}
	test(1);
});

// Задание 6
task('nested-outer-inner-parameters', 6, function (box) {
	function test(num) {
		function func(localNum) {
			num = 2;
		}
		func(num);
		console.log(num);
	}
	test(1);
});

// 47. Одноименные параметры в JavaScript
lesson('47. Одноименные параметры в JavaScript');
// Задание 1
task('nested-same-name-parameters', 1, function (box) {
	function test(num) {
		function func(num) {
			console.log(num);
		}
		func(num);
	}
	test(1);
});

// Задание 2
task('nested-same-name-parameters', 2, function (box) {
	function test(num) {
		function func(num) {
			num = 2;
		}
		func(num);
		console.log(num);
	}
	test(1);
});

// Задание 3
task('nested-same-name-parameters', 3, function (box) {
	function test(num) {
		function func(num) {
			console.log(num);
		}
		num = 2;
		func(num);
	}
	test(1);
});

// Задание 4
task('nested-same-name-parameters', 4, function (box) {
	function test(num) {
		function func(num) {
			console.log(num);
		}
		func(num);
		num = 2;
	}
	test(1);
});

// 48. Функция, возвращающая функцию в JavaScript
lesson('48. Функция, возвращающая функцию в JavaScript');
// Задание 1
task('nested-function-returning-function', 1, function (box) {
	function func1() {
		return function () {
			return 1;
		};
	}
	function func2() {
		return function () {
			return 2;
		};
	}
	console.log(func1()() + func2()());
});

// 49. Любой уровень вложенности в JavaScript
lesson('49. Любой уровень вложенности в JavaScript');
// Задание 1
task('nested-any-level-nesting', 1, function (box) {
	function func() {
		return function () {
			return function () {
				return function () {
					return function () {
						return '!';
					};
				};
			};
		};
	}
	console.log(func()()()()());
});

// 50. Параметры возвращаемой функции в JavaScript
lesson('50. Параметры возвращаемой функции в JavaScript');
// Задание 1
task('nested-returning-function-parameters', 1, function (box) {
	function func(a) {
		return function (b) {
			return function (c) {
				return a + b + c;
			};
		};
	}
	console.log(func(2)(3)(4));
});

// Задание 2
task('nested-returning-function-parameters', 2, function (box) {
	function func(a) {
		return function (b) {
			return function (c) {
				return function (d) {
					return function () {
						return [a, b, c, d];
					};
				};
			};
		};
	}
	console.log(func(2)(3)(4)(5)());
});

// 51. Функции-коллбэки в JavaScript
lesson('51. Функции-коллбэки в JavaScript');
// Задание 1
task('nested-callbacks', 1, function (box) {
	function each(arr, callback) {
		for (let i = 0; i < arr.length; i++) {
			arr[i] = callback(arr[i]);
		}
		return arr;
	}
	let arr = [1, 2, 3, 4];
	console.log(each(arr, function (elem) {
		return elem * 2;
	}));
});

// Задание 2
task('nested-callbacks', 2, function (box) {
	function each(arr, callback) {
		for (let i = 0; i < arr.length; i++) {
			arr[i] = callback(arr[i]);
		}
		return arr;
	}
	let arr = ['abc', 'def'];
	console.log(each(arr, function (str) {
		return str.split('').reverse().join('');
	}));
});

// Задание 3
task('nested-callbacks', 3, function (box) {
	function each(arr, callback) {
		for (let i = 0; i < arr.length; i++) {
			arr[i] = callback(arr[i]);
		}
		return arr;
	}
	let arr = ['abc', 'def'];
	console.log(each(arr, function (str) {
		return str[0].toUpperCase() + str.slice(1);
	}));
});

// 52. Нюансы коллбэков в JavaScript
lesson('52. Нюансы коллбэков в JavaScript');
// Задание 1
task('nested-callbacks-nuances', 1, function (box) {
	function each(arr, callback) {
		for (let i = 0; i < arr.length; i++) {
			arr[i] = callback(arr[i]);
		}
		return arr;
	}
	function cube(num) {
		return num ** 3;
	}
	console.log(each([1, 2, 3], cube));
});

// 53. Применение стрелочных функций в JavaScript
lesson('53. Применение стрелочных функций в JavaScript');
// Задание 1
task('nested-arrow-functions-applying', 1, function (box) {
	function filter(arr, callback) {
		let res = [];
		for (let elem of arr) {
			if (callback(elem)) res.push(elem);
		}
		return res;
	}
	let result = filter([-2, -1, 0, 1, 2], elem => elem > 0);
	console.log(result);
});

// 54. Применение лексического окружения функций в JavaScript
lesson('54. Применение лексического окружения функций в JavaScript');
// Задание 1
task('closures-lexical-environment-applying', 1, function (box) {
	function test() {
		let num1 = 1;
		let num2 = 2;
		return function () {
			return num1 + num2;
		};
	}
	let func = test();
	console.log(func());
});

// Задание 2
task('closures-lexical-environment-applying', 2, function (box) {
	function test() {
		let num1 = 1;
		let num2 = 2;
		return function () {
			return num1 + num2;
		};
	}
	console.log(test()());
});

// Задание 3
task('closures-lexical-environment-applying', 3, function (box) {
	function test() {
		let num1 = 1;
		return function () {
			return num1 + num2;
		};
	}
	let num2 = 2;
	let func = test();
	console.log(func());
});

// Задание 4
task('closures-lexical-environment-applying', 4, function (box) {
	function test() {
		let num = 1;
		return function () {
			return num;
		};
	}
	let num = 2;
	let func = test();
	console.log(func());
});

// 55. Счетчик на замыканиях в JavaScript
lesson('55. Счетчик на замыканиях в JavaScript');
// Задание 1
task('closures-counter', 1, function (box) {
	function makeCounter() {
		let count = 0;
		return function () {
			count++;
			return count;
		};
	}
	let counter = makeCounter();
	console.log(counter());
	console.log(counter());
	console.log(counter());
});

// Задание 2
task('closures-counter', 2, function (box) {
	function makeCounter() {
		let num = 10;
		return function () {
			num--;
			console.log(num);
		};
	}
	let counter = makeCounter();
	counter();
	counter();
	counter();
});

// Задание 3
task('closures-counter', 3, function (box) {
	function makeCounter() {
		let num = 3;
		return function () {
			if (num > 0) {
				num--;
				console.log(num);
			} else {
				console.log('Отсчёт окончен');
			}
		};
	}
	let counter = makeCounter();
	counter();
	counter();
	counter();
	counter();
});

// 56. Локальная переменная счетчика в JavaScript
lesson('56. Локальная переменная счетчика в JavaScript');
// Задание 1
task('closures-counter-nuance-local', 1, function (box) {
	function func() {
		let num = 0;
		return function () {
			console.log(num);
			num++;
		};
	}
	func()();
	func()();
	func()();
});

// Задание 2
task('closures-counter-nuance-local', 2, function (box) {
	function func() {
		let num = 0;
		return function () {
			console.log(num);
			num++;
		};
	}
	let test = func;
	test()();
	test()();
	test()();
});

// 57. Глобальная переменная счетчика в JavaScript
lesson('57. Глобальная переменная счетчика в JavaScript');
// Задание 1
task('closures-counter-nuance-global', 1, function (box) {
	let counter = 0;
	function test() {
		return function () {
			console.log(counter);
			counter++;
		};
	}
	let func = test;
	let func1 = func();
	let func2 = func();
	func1();
	func2();
	func1();
});

// Задание 2
task('closures-counter-nuance-global', 2, function (box) {
	function test() {
		let counter = 0;
		return function () {
			return function () {
				console.log(counter);
				counter++;
			};
		};
	}
	let func = test()();
	let func1 = func;
	let func2 = func;
	func1();
	func2();
	func1();
});

// Задание 3
task('closures-counter-nuance-global', 3, function (box) {
	function test() {
		let counter = 0;
		return function () {
			return function () {
				console.log(counter);
				counter++;
			};
		};
	}
	let func = test();
	let func1 = func();
	let func2 = func();
	func1();
	func2();
	func1();
});

// 58. Вызов функции на месте в JavaScript
lesson('58. Вызов функции на месте в JavaScript');
// Задание 1
task('IIFE-intro', 1, function (box) {
	!function () {
		console.log('!');
	}();
});

// Задание 2
task('IIFE-intro', 2, function (box) {
	console.log('Будет ошибка: Function statements require a function name');
	console.log('Нужно поставить перед function знак ! или обернуть в скобки');
});

// 59. Присваивание функции в переменную в JavaScript
lesson('59. Присваивание функции в переменную в JavaScript');
// Задание 1
task('IIFE-assignment-to-variable', 1, function (box) {
	let result = function () {
		return '!';
	}();
	console.log(result);
});

// Задание 2
task('IIFE-assignment-to-variable', 2, function (box) {
	let result = function () {
		return '!';
	};
	console.log(typeof result);
});

// Задание 3
task('IIFE-assignment-to-variable', 3, function (box) {
	let result = function () {
		return '!';
	};
	console.log(result());
});

// 60. Применение вызова функции на месте в JavaScript
lesson('60. Применение вызова функции на месте в JavaScript');
// Задание 1
task('IIFE-applying', 1, function (box) {
	let result = function () { return 1; }() + function () { return 2; }();
	console.log(result);
});

// 61. Круглые скобки в IIFE в JavaScript
lesson('61. Круглые скобки в IIFE в JavaScript');
// Задание 1
task('IIFE-round-brackets', 1, function (box) {
	let result = (function () {
		return '!';
	}());
	console.log(result);
});

// Задание 2
task('IIFE-round-brackets', 2, function (box) {
	let result = (function () {
		return '!';
	})();
	console.log(result);
});

// Задание 3
task('IIFE-round-brackets', 3, function (box) {
	let result = (function () {
		return '!';
	});
	console.log(typeof result);
});

// Задание 4
task('IIFE-round-brackets', 4, function (box) {
	let result = (function () {
		return '!';
	});
	console.log(result());
});

// 62. Параметры функции при вызове на месте в JavaScript
lesson('62. Параметры функции при вызове на месте в JavaScript');
// Задание 1
task('IIFE-parameters', 1, function (box) {
	(function (num1, num2) {
		console.log(num1 + num2);
	})(1, 2);
});

// 63. Множественные вызовы IIFE в JavaScript
lesson('63. Множественные вызовы IIFE в JavaScript');
// Задание 1
task('IIFE-multiple-calling', 1, function (box) {
	(function () {
		return function () {
			return function () {
				console.log('!');
			};
		};
	})()();
});

// Задание 2
task('IIFE-multiple-calling', 2, function (box) {
	(function (a) {
		return function (b) {
			console.log(a + b);
		};
	})(1)(2);
});

// Задание 3
task('IIFE-multiple-calling', 3, function (box) {
	(function (a) {
		return function (b) {
			return function (c) {
				console.log(a + b + c);
			};
		};
	})(1)(2)(3);
});

// 64. Toчка с запятой для безопасности в IIFE
lesson('64. Toчка с запятой для безопасности в IIFE');
// Задание 1
task('IIFE-protective-semicolon', 1, function (box) {
	let str = 'str';
	(function () {
		console.log(1);
	})();
});

// Задание 2
task('IIFE-protective-semicolon', 2, function (box) {
	console.log("Ошибка: str is not a function");
	console.log('Причина: пропущена точка с запятой после let str = \'str\'');
});

// 65. Замыкания и вызов функции на месте в JavaScript
lesson('65. Замыкания и вызов функции на месте в JavaScript');
// Задание 1
task('IIFE-closures', 1, function (box) {
	let counter = (function () {
		let count = 0;
		return function () {
			count++;
			return count;
		};
	})();
	console.log(counter());
	console.log(counter());
	console.log(counter());
});

// Задание 2
task('IIFE-closures', 2, function (box) {
	let counter = (function () {
		let count = 0;
		return function () {
			count++;
			if (count > 5) count = 1;
			return count;
		};
	})();
	for (let i = 0; i < 7; i++) {
		console.log(counter());
	}
});

// 66. Пример с параметром через рекурсию в JavaScript
lesson('66. Пример с параметром через рекурсию в JavaScript');
// Задание 1
task('recursion-example-parameter', 1, function (box) {
	let arr = [1, 2, 3, 4, 5];
	function show(arr, i = 0) {
		if (i >= arr.length) {
			return;
		}
		console.log(arr[i]);
		show(arr, i + 1);
	}
	show(arr);
});

// 67. Сумма элементов массива при рекурсии в JavaScript
lesson('67. Сумма элементов массива при рекурсии в JavaScript');
// Задание 1
task('recursion-array-sum', 1, function (box) {
	let arr = [1, 2, 3, 4, 5];
	function sumSquares(arr, i = 0) {
		if (i >= arr.length) {
			return 0;
		}
		return arr[i] ** 2 + sumSquares(arr, i + 1);
	}
	console.log(sumSquares(arr));
});

// 68. Рекурсия и многомерные структуры в JavaScript
lesson('68. Рекурсия и многомерные структуры в JavaScript');
// Задание 1
task('recursion-multi-structures', 1, function (box) {
	let obj = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};
	function showAll(obj) {
		for (let key in obj) {
			if (typeof obj[key] === 'object') {
				showAll(obj[key]);
			} else {
				console.log(obj[key]);
			}
		}
	}
	showAll(obj);
});

// Задание 2
task('recursion-multi-structures', 2, function (box) {
	let arr = [1, [2, 7, 8], [3, 4, [5, [6, 7]]]];
	function flatten(arr, res = []) {
		for (let elem of arr) {
			if (Array.isArray(elem)) {
				flatten(elem, res);
			} else {
				res.push(elem);
			}
		}
		return res;
	}
	console.log(flatten(arr));
});

// 69. Сумма элементов массива через рекурсию в JavaScript
lesson('69. Сумма элементов массива через рекурсию в JavaScript');
// Задание 1
task('recursion-structures-sum', 1, function (box) {
	let obj = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};
	function getSum(obj) {
		let sum = 0;
		for (let key in obj) {
			if (typeof obj[key] === 'object') {
				sum += getSum(obj[key]);
			} else {
				sum += obj[key];
			}
		}
		return sum;
	}
	console.log(getSum(obj));
});

// Задание 2
task('recursion-structures-sum', 2, function (box) {
	let arr = ['a', ['b', 'c', 'd'], ['e', 'f', ['g', ['j', 'k']]]];
	function join(arr) {
		let str = '';
		for (let elem of arr) {
			if (Array.isArray(elem)) {
				str += join(elem);
			} else {
				str += elem;
			}
		}
		return str;
	}
	console.log(join(arr));
});

// 70. Манипуляции с элементами в JavaScript
lesson('70. Манипуляции с элементами в JavaScript');
// Задание 1
task('recursion-structures-manipulations', 1, function (box) {
	let arr = [1, [2, 7, 8], [3, 4], [5, [6, 7]]];
	function squareAll(arr) {
		for (let i = 0; i < arr.length; i++) {
			if (Array.isArray(arr[i])) {
				squareAll(arr[i]);
			} else {
				arr[i] = arr[i] ** 2;
			}
		}
		return arr;
	}
	console.log(JSON.stringify(squareAll(arr)));
});
