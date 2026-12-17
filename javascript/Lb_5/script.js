// Лабораторная работа 5. Циклы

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

// 1. Перебор массива циклом for-of в JavaScript
lesson('1. Перебор массива циклом for-of в JavaScript');
// Задание 1
task('for-of', 1, function (box) {
	let arr = ['a', 'b', 'c', 'd', 'e'];
	for (let elem of arr) {
		console.log(elem);
	}
});

// 2. Перебор объекта циклом for-in в JavaScript
lesson('2. Перебор объекта циклом for-in в JavaScript');
// Задание 1
task('for-in', 1, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	for (let key in obj) {
		console.log(key);
	}
});

// Задание 2
task('for-in', 2, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	for (let key in obj) {
		console.log(obj[key]);
	}
});

// 3. Цикл while в JavaScript
lesson('3. Цикл while в JavaScript');
// Задание 1
task('while', 1, function (box) {
	let i = 1;
	while (i <= 100) {
		console.log(i);
		i++;
	}
});

// Задание 2
task('while', 2, function (box) {
	let i = 11;
	while (i <= 33) {
		console.log(i);
		i++;
	}
});

// Задание 3
task('while', 3, function (box) {
	let i = 100;
	while (i >= 1) {
		console.log(i);
		i--;
	}
});

// Задание 4
task('while', 4, function (box) {
	let num = 1;
	let count = 0;
	while (num <= 1000) {
		num = num * 3;
		count++;
	}
	console.log('Получилось число: ' + num);
	console.log('Количество итераций: ' + count);
});

// 4. Цикл for JavaScript
lesson('4. Цикл for JavaScript');
// Задание 1
task('for', 1, function (box) {
	for (let i = 1; i <= 100; i++) {
		console.log(i);
	}
});

// Задание 2
task('for', 2, function (box) {
	for (let i = 11; i <= 33; i++) {
		console.log(i);
	}
});

// Задание 3
task('for', 3, function (box) {
	for (let i = 0; i <= 100; i += 2) {
		console.log(i);
	}
});

// Задание 4
task('for', 4, function (box) {
	for (let i = 1; i <= 99; i += 2) {
		console.log(i);
	}
});

// Задание 5
task('for', 5, function (box) {
	for (let i = 100; i >= 0; i--) {
		console.log(i);
	}
});

// 5. Цикл for для массивов в JavaScript
lesson('5. Цикл for для массивов в JavaScript');
// Задание 1
task('array-for', 1, function (box) {
	let arr = ['a', 'b', 'c', 'd', 'e'];
	for (let i = 0; i < arr.length; i++) {
		console.log(arr[i]);
	}
});

// Задание 2
task('array-for', 2, function (box) {
	let arr = ['a', 'b', 'c', 'd', 'e'];
	for (let i = 1; i < arr.length - 1; i++) {
		console.log(arr[i]);
	}
});

// Задание 3
task('array-for', 3, function (box) {
	let arr = ['a', 'b', 'c', 'd', 'e'];
	for (let i = arr.length - 1; i >= 0; i--) {
		console.log(arr[i]);
	}
});

// Задание 4
task('array-for', 4, function (box) {
	let arr = ['a', 'b', 'c', 'd', 'e'];
	for (let i = 0; i < arr.length; i++) {
		console.log(arr[i]);
	}
});

// 6. Условия в циклах в JavaScript
lesson('6. Условия в циклах в JavaScript');
// Задание 1
task('conditions', 1, function (box) {
	let arr = [2, 5, 9, 15, 1, 4];
	for (let elem of arr) {
		if (elem > 3 && elem < 10) {
			console.log(elem);
		}
	}
});

// Задание 2
task('conditions', 2, function (box) {
	let obj = {a: 1, b: 2, c: 3, d: 4, e: 5};
	for (let key in obj) {
		if (obj[key] % 2 !== 0) {
			console.log(obj[key]);
		}
	}
});

// 7. Накопление чисел в циклах JavaScript
lesson('7. Накопление чисел в циклах JavaScript');
// Задание 1
task('numbers-accumulation', 1, function (box) {
	let sum = 0;
	for (let i = 2; i <= 100; i += 2) {
		sum += i;
	}
	console.log(sum);
});

// Задание 2
task('numbers-accumulation', 2, function (box) {
	let sum = 0;
	for (let i = 1; i <= 99; i += 2) {
		sum += i;
	}
	console.log(sum);
});

// Задание 3
task('numbers-accumulation', 3, function (box) {
	let result = 1;
	for (let i = 1; i <= 20; i++) {
		result *= i;
	}
	console.log(result);
});

// 8. Накопление элементов массивов в циклах JavaScript
lesson('8. Накопление элементов массивов в циклах JavaScript');
// Задание 1
task('array-elements-accumulation', 1, function (box) {
	let arr = [2, 5, 9, 3, 1, 4];
	let sum = 0;
	for (let elem of arr) {
		sum += elem;
	}
	console.log(sum);
});

// Задание 2
task('array-elements-accumulation', 2, function (box) {
	let arr = [2, 5, 9, 3, 1, 4];
	let sum = 0;
	for (let elem of arr) {
		if (elem % 2 === 0) {
			sum += elem;
		}
	}
	console.log(sum);
});

// Задание 3
task('array-elements-accumulation', 3, function (box) {
	let arr = [2, 5, 9, 3, 1, 4];
	let sum = 0;
	for (let elem of arr) {
		sum += elem ** 2;
	}
	console.log(sum);
});

// Задание 4
task('array-elements-accumulation', 4, function (box) {
	let arr = [2, 5, 9, 3, 1, 4];
	let result = 1;
	for (let elem of arr) {
		result *= elem;
	}
	console.log(result);
});

// 9. Формирование строк через циклы в JavaScript
lesson('9. Формирование строк через циклы в JavaScript');
// Задание 1
task('string-forming', 1, function (box) {
	let str = '';
	for (let i = 1; i <= 5; i++) {
		str += '-';
	}
	console.log(str);
});

// Задание 2
task('string-forming', 2, function (box) {
	let str = '';
	for (let i = 1; i <= 9; i++) {
		str += i;
	}
	console.log(str);
});

// Задание 3
task('string-forming', 3, function (box) {
	let str = '';
	for (let i = 9; i >= 1; i--) {
		str += i;
	}
	console.log(str);
});

// Задание 4
task('string-forming', 4, function (box) {
	let str = '';
	for (let i = 1; i <= 9; i++) {
		str += '-' + i;
	}
	str += '-';
	console.log(str);
});

// 10. Цифры числа при переборе циклом JavaScript
lesson('10. Цифры числа при переборе циклом JavaScript');
// Задание 1
task('numbers-digits', 1, function (box) {
	for (let i = 10; i <= 30; i++) {
		console.log(String(i)[0]);
	}
});

// Задание 2
task('numbers-digits', 2, function (box) {
	for (let i = 10; i <= 30; i++) {
		let str = String(i);
		console.log(i + ' -> ' + (+str[0] + +str[1]));
	}
});

// Задание 3
task('numbers-digits', 3, function (box) {
	for (let i = 10; i <= 200; i++) {
		if (String(i)[0] === '1') {
			console.log(i);
		}
	}
});

// Задание 4
task('numbers-digits', 4, function (box) {
	for (let i = 10; i <= 200; i++) {
		let str = String(i);
		if (+str[0] + +str[1] === 5) {
			console.log(i);
		}
	}
});

// 11. Необязательность скобок в циклах в JavaScript
lesson('11. Необязательность скобок в циклах в JavaScript');
// Задание 1
task('braces-optionality', 1, function (box) {
	let arr = [1, 2, 3, 4, 5];
	for (let elem of arr) console.log(elem);
});

// 12. Проблема необязательности скобок в циклах в JavaScript
lesson('12. Проблема необязательности скобок в циклах в JavaScript');
// Задание 1
task('braces-optionality-problem', 1, function (box) {
	let arr = [1, 2, 3, 4, 5];
	console.log('Цикл отработает вхолостую, а обращение к elem');
	console.log('вне цикла вызовет ошибку: elem is not defined');
	for (let elem of arr) console.log(elem);
});

// 13. Инструкция break в JavaScript
lesson('13. Инструкция break в JavaScript');
// Задание 1
task('break', 1, function (box) {
	let arr = [5, 8, 3, 0, 9, 1];
	for (let elem of arr) {
		if (elem === 0) {
			break;
		}
		console.log(elem);
	}
});

// Задание 2
task('break', 2, function (box) {
	let arr = [5, 8, 3, -2, 9, 1];
	let sum = 0;
	for (let elem of arr) {
		if (elem < 0) {
			break;
		}
		sum += elem;
	}
	console.log(sum);
});

// Задание 3
task('break', 3, function (box) {
	let arr = [5, 8, 3, 1, 3];
	for (let i = 0; i < arr.length; i++) {
		if (arr[i] === 3) {
			console.log('Позиция: ' + i);
			break;
		}
	}
});

// Задание 4
task('break', 4, function (box) {
	let sum = 0;
	let count = 0;
	for (let i = 1; ; i++) {
		sum += i;
		count++;
		if (sum > 100) {
			break;
		}
	}
	console.log('Сложено чисел: ' + count);
	console.log('Сумма: ' + sum);
});

// 14. Инструкция continue в JavaScript
lesson('14. Инструкция continue в JavaScript');
// Задание 1
task('continue', 1, function (box) {
	for (let i = 1; i <= 100; i++) {
		if (i % 2 !== 0) {
			continue;
		}
		console.log(i);
	}
});

// 15. Вложенные циклы в JavaScript
lesson('15. Вложенные циклы в JavaScript');
// Задание 1
task('nested', 1, function (box) {
	let str = '';
	for (let i = 1; i <= 9; i++) {
		for (let j = 1; j <= 3; j++) {
			str += i;
		}
	}
	console.log(str);
});

// Задание 2
task('nested', 2, function (box) {
	let str = '';
	for (let i = 1; i <= 3; i++) {
		for (let j = 1; j <= 3; j++) {
			str += i + '' + j + ' ';
		}
	}
	console.log(str.trim());
});

// 16. Заполнение массива в JavaScript
lesson('16. Заполнение массива в JavaScript');
// Задание 1
task('arrays-filling', 1, function (box) {
	let arr = [];
	for (let i = 1; i <= 10; i++) {
		arr.push(i);
	}
	console.log(arr);
});

// Задание 2
task('arrays-filling', 2, function (box) {
	let arr = [];
	for (let i = 1; i <= 10; i++) {
		arr.push('x');
	}
	console.log(arr);
});

// Задание 3
task('arrays-filling', 3, function (box) {
	let arr = [3, -5, 8, -1, 0, 7];
	let res = [];
	for (let elem of arr) {
		if (elem > 0) {
			res.push(elem);
		}
	}
	console.log(res);
});

// 17. Изменение массива в цикле JavaScript
lesson('17. Изменение массива в цикле JavaScript');
// Задание 1
task('arrays-changing', 1, function (box) {
	let arr = [1, 2, 3, 4, 5];
	for (let i = 0; i < arr.length; i++) {
		arr[i] = arr[i] ** 2;
	}
	console.log(arr);
});

// Задание 2
task('arrays-changing', 2, function (box) {
	let arr = [1, 2, 3, 4, 5];
	for (let i = 0; i < arr.length; i++) {
		arr[i] = arr[i] - 1;
	}
	console.log(arr);
});

// Задание 3
task('arrays-changing', 3, function (box) {
	let arr = [1, 2, 3, 4, 5];
	for (let i = 0; i < arr.length; i++) {
		arr[i] = arr[i] + 10;
	}
	console.log(arr);
});

// 18. Заполнение объектов через цикл в JavaScript
lesson('18. Заполнение объектов через цикл в JavaScript');
// Задание 1
task('objects-filling', 1, function (box) {
	let arr1 = ['a', 'b', 'c', 'd', 'e'];
	let arr2 = [1, 2, 3, 4, 5];
	let obj = {};
	for (let i = 0; i < arr1.length; i++) {
		obj[arr1[i]] = arr2[i];
	}
	console.log(JSON.stringify(obj));
});

// Задание 2
task('objects-filling', 2, function (box) {
	let obj = {a: 1, b: 2, c: 3, d: 4, e: 5};
	let res = {};
	for (let key in obj) {
		if (obj[key] % 2 === 0) {
			res[key] = obj[key];
		}
	}
	console.log(JSON.stringify(res));
});

// Задание 3
task('objects-filling', 3, function (box) {
	let obj = {a: 1, b: 2, c: 3, d: 4, e: 5};
	let res = {};
	for (let key in obj) {
		res[obj[key]] = key;
	}
	console.log(JSON.stringify(res));
});

// 19. Изменение объектов через цикл в JavaScript
lesson('19. Изменение объектов через цикл в JavaScript');
// Задание 1
task('objects-changing', 1, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	for (let key in obj) {
		obj[key] = obj[key] ** 2;
	}
	console.log(JSON.stringify(obj));
});

// Задание 2
task('objects-changing', 2, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	for (let key in obj) {
		obj[key] = obj[key] + 1;
	}
	console.log(JSON.stringify(obj));
});

// 20. Работа с флагами в JavaScript
lesson('20. Работа с флагами в JavaScript');
// Задание 1
task('flags', 1, function (box) {
	let arr = ['a', 'b', 'c', 'd', 'e'];
	let found = false;
	for (let elem of arr) {
		if (elem === 'c') {
			found = true;
			break;
		}
	}
	if (found) { console.log('+++'); } else { console.log('---'); }
});

// Задание 2
task('flags', 2, function (box) {
	let num = 13;
	let prime = true;
	if (num < 2) {
		prime = false;
	}
	for (let i = 2; i < num; i++) {
		if (num % i === 0) {
			prime = false;
			break;
		}
	}
	if (prime) {
		console.log(num + ' — простое число');
	} else {
		console.log(num + ' — не простое число');
	}
});

// 21. Советы по написанию кода циклов в JavaScript
lesson('21. Советы по написанию кода циклов в JavaScript');
// Задание 1
task('coding', 1, function (box) {
	let arr = [10, 20, 30, 40, 21, 32, 51];
	let sum = 0;
	for (let elem of arr) {
		let first = String(elem)[0];
		if (first === '1' || first === '2') {
			sum += elem;
		}
	}
	console.log(sum);
});

// 22. Советы по отладке кода на примере циклов в JavaScript
lesson('22. Советы по отладке кода на примере циклов в JavaScript');
// Задание 1
task('debugging', 1, function (box) {
	let obj = {a: 10, b: 20, c: 30, d: 40, e: 50};
	let sum = 0;
	for (let key in obj) {
		let first = String(obj[key])[0];
		if (first === '1' || first === '2') {
			sum += obj[key];
		}
	}
	console.log(sum);
});

// 23. Поиск ошибок в коде с циклами JavaScript
lesson('23. Поиск ошибок в коде с циклами JavaScript');
// Задание 1
task('mistakes', 1, function (box) {
	for (let i = 0; i <= 10; i++) {
		console.log(i);
	}
});

// Задание 2
task('mistakes', 2, function (box) {
	for (let i = 10; i >= 0; i--) {
		console.log(i);
	}
});

// Задание 3
task('mistakes', 3, function (box) {
	for (let i = 10; i >= 0; i--) {
		console.log(i);
	}
});

// Задание 4
task('mistakes', 4, function (box) {
	let i = 0;
	while (i <= 10) {
		console.log(i);
		i++;
	}
});

// Задание 5
task('mistakes', 5, function (box) {
	let res = 0;
	for (let i = 1; i <= 10; i++) {
		res += i;
	}
	console.log(res);
});

// Задание 6
task('mistakes', 6, function (box) {
	let res = 1;
	for (let i = 1; i <= 10; i++) {
		res *= i;
	}
	console.log(res);
});

// Задание 7
task('mistakes', 7, function (box) {
	let arr = ['1', '2', '3', '4', '5'];
	let sum = 0;
	for (let elem of arr) {
		sum += +elem;
	}
	console.log(sum);
});

// Задание 8
task('mistakes', 8, function (box) {
	let arr = ['1', '2', '3', '4', '5'];
	let sum = 0;
	for (let elem of arr) {
		sum += +elem;
	}
	console.log(sum);
});

// Задание 9
task('mistakes', 9, function (box) {
	let arr = ['1', '2', '3', '4', '5'];
	let sum = 0;
	for (let elem of arr) {
		sum += +elem;
	}
	console.log(sum);
});

// Задание 10
task('mistakes', 10, function (box) {
	let arr = ['1', '2', '3', '4', '5'];
	let sum = 0;
	for (let i = 0; i < arr.length; i++) {
		sum += +arr[i];
	}
	console.log(sum);
});

// Задание 11
task('mistakes', 11, function (box) {
	let arr = ['1', '2', '3', '4', '5'];
	let sum = 0;
	for (let i = 0; i < arr.length; i++) {
		sum += +arr[i];
	}
	console.log(sum);
});

// Задание 12
task('mistakes', 12, function (box) {
	let arr = ['1', '2', '3', '4', '5'];
	let sum = 0;
	for (let i = 0; i < arr.length; i++) {
		sum += +arr[i];
	}
	console.log(sum);
});

// Задание 13
task('mistakes', 13, function (box) {
	let arr = [1, 2, 3, 4, 5];
	for (let i = 0; i < arr.length; i++) {
		arr[i] = arr[i] ** 2;
	}
	console.log(arr);
});

// Задание 14
task('mistakes', 14, function (box) {
	let arr = [];
	for (let i = 1; i <= 5; i++) {
		arr.push(i);
	}
	console.log(arr);
});

// Задание 15
task('mistakes', 15, function (box) {
	let obj = {a: 1, b: 2, c: 3};
	let sum = 0;
	for (let key in obj) {
		sum += obj[key];
	}
	console.log(sum);
});

// Задание 16
task('mistakes', 16, function (box) {
	let obj = {a: 1, b: 2, c: 3};
	let sum = 0;
	for (let key in obj) {
		sum += obj[key];
	}
	console.log(sum);
});

// Задание 17
task('mistakes', 17, function (box) {
	let arr = [1, 2, 3, 4, 5];
	let res = '---';
	for (let elem of arr) {
		if (elem === 3) {
			res = '+++';
			break;
		}
	}
	console.log(res);
});

// Задание 18
task('mistakes', 18, function (box) {
	let arr = [];
	for (let i = 1; i <= 5; i++) {
		arr.push(i);
	}
	console.log(arr);
});

// Задание 19
task('mistakes', 19, function (box) {
	let arr = [1, 2, 3, 4, 5];
	let res = false;
	for (let elem of arr) {
		if (elem === 3) {
			res = true;
			break;
		}
	}
	console.log(res);
});

// Задание 20
task('mistakes', 20, function (box) {
	let arr = [1, 2, 3, 4, 5];
	for (let elem of arr) {
		if (elem % 2 === 0) {
			console.log(elem);
		}
	}
});

// Задание 21
task('mistakes', 21, function (box) {
	let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
	let res = [];
	for (let elem of arr) {
		if (elem % 2 !== 0) {
			res.push(elem);
		}
	}
	console.log(res);
});

// 24. Отработка циклов JavaScript
lesson('24. Отработка циклов JavaScript');
// Задание 1
task('practicum', 1, function (box) {
	for (let i = 1; i <= 100; i++) {
		console.log(i);
	}
});

// Задание 2
task('practicum', 2, function (box) {
	for (let i = 100; i >= 1; i--) {
		console.log(i);
	}
});

// Задание 3
task('practicum', 3, function (box) {
	for (let i = 2; i <= 100; i += 2) {
		console.log(i);
	}
});

// Задание 4
task('practicum', 4, function (box) {
	let arr = [];
	for (let i = 1; i <= 10; i++) {
		arr.push('x');
	}
	console.log(arr);
});

// Задание 5
task('practicum', 5, function (box) {
	let arr = [];
	for (let i = 1; i <= 10; i++) {
		arr.push(i);
	}
	console.log(arr);
});

// Задание 6
task('practicum', 6, function (box) {
	let arr = [3, -5, 12, 8, 0, 7];
	for (let elem of arr) {
		if (elem > 0 && elem < 10) {
			console.log(elem);
		}
	}
});

// Задание 7
task('practicum', 7, function (box) {
	let arr = [1, 3, 5, 7];
	let found = false;
	for (let elem of arr) {
		if (elem === 5) {
			found = true;
			break;
		}
	}
	console.log(found ? 'Элемент 5 есть' : 'Элемента 5 нет');
});

// Задание 8
task('practicum', 8, function (box) {
	let arr = [2, 5, 9, 3, 1, 4];
	let sum = 0;
	for (let elem of arr) {
		sum += elem;
	}
	console.log(sum);
});

// Задание 9
task('practicum', 9, function (box) {
	let arr = [2, 5, 9, 3, 1, 4];
	let sum = 0;
	for (let elem of arr) {
		sum += elem ** 2;
	}
	console.log(sum);
});

// Задание 10
task('practicum', 10, function (box) {
	let arr = [2, 5, 9, 3, 1, 4];
	let sum = 0;
	for (let elem of arr) {
		sum += elem;
	}
	console.log(sum / arr.length);
});

// Задание 11
task('practicum', 11, function (box) {
	let num = 5;
	let result = 1;
	for (let i = 1; i <= num; i++) {
		result *= i;
	}
	console.log(result);
});

// Задание 12
task('practicum', 12, function (box) {
	let arr = [];
	for (let i = 10; i >= 1; i--) {
		arr.push(i);
	}
	console.log(arr);
});

// Задание 13
task('practicum', 13, function (box) {
	let arr = [3, -5, 8, -1, 7];
	let sum = 0;
	for (let elem of arr) {
		if (elem > 0) {
			sum += elem;
		}
	}
	console.log(sum);
});

// Задание 14
task('practicum', 14, function (box) {
	let arr = [10, 20, 30, 50, 235, 3000];
	for (let elem of arr) {
		let first = String(elem)[0];
		if (first === '1' || first === '2' || first === '5') {
			console.log(elem);
		}
	}
});

// Задание 15
task('practicum', 15, function (box) {
	let arr = [1, 2, 3, 4, 5];
	for (let i = arr.length - 1; i >= 0; i--) {
		console.log(arr[i]);
	}
});

// Задание 16
task('practicum', 16, function (box) {
	let arr = [0, 5, 2, 9, 4];
	for (let i = 0; i < arr.length; i++) {
		if (arr[i] === i) {
			console.log('Номер ' + i + ': значение ' + arr[i]);
		}
	}
});

// Задание 17
(function () {
	let box = getBox('practicum-17');
	document.getElementById('practicum-btn17').onclick = function () {
		let win = window.open('', '_blank');
		let arr = [1, 2, 3, 4, 5];
		for (let i = 0; i < arr.length; i++) {
			win.document.write(arr[i] + '<br>');
		}
	};
})();

// Задание 18
(function () {
	let box = getBox('practicum-18');
	document.getElementById('practicum-btn18').onclick = function () {
		let win = window.open('', '_blank');
		let arr = [1, 2, 3, 4, 5];
		for (let i = 0; i < arr.length; i++) {
			win.document.write('<p>' + arr[i] + '</p>');
		}
	};
})();

// Задание 19
(function () {
	let box = getBox('practicum-19');
	document.getElementById('practicum-btn19').onclick = function () {
		let win = window.open('', '_blank');
		let days = ['понедельник', 'вторник', 'среда', 'четверг',
		            'пятница', 'суббота', 'воскресенье'];
		for (let i = 0; i < days.length; i++) {
			if (i >= 5) {
				win.document.write('<b>' + days[i] + '</b><br>');
			} else {
				win.document.write(days[i] + '<br>');
			}
		}
	};
})();

// Задание 20
(function () {
	let box = getBox('practicum-20');
	document.getElementById('practicum-btn20').onclick = function () {
		let win = window.open('', '_blank');
		let days = ['понедельник', 'вторник', 'среда', 'четверг',
		            'пятница', 'суббота', 'воскресенье'];
		let day = 2;
		for (let i = 0; i < days.length; i++) {
			if (i === day) {
				win.document.write('<i>' + days[i] + '</i><br>');
			} else {
				win.document.write(days[i] + '<br>');
			}
		}
	};
})();

// Задание 21
task('practicum', 21, function (box) {
	let obj = {
		employee1: 100, employee2: 200, employee3: 300,
		employee4: 400, employee5: 500, employee6: 600,
		employee7: 700,
	};
	for (let key in obj) {
		obj[key] = obj[key] * 1.1;
	}
	console.log(JSON.stringify(obj));
});

// Задание 22
task('practicum', 22, function (box) {
	let obj = {
		employee1: 100, employee2: 200, employee3: 300,
		employee4: 400, employee5: 500, employee6: 600,
		employee7: 700,
	};
	for (let key in obj) {
		if (obj[key] <= 400) {
			obj[key] = obj[key] * 1.1;
		}
	}
	console.log(JSON.stringify(obj));
});

// Задание 23
task('practicum', 23, function (box) {
	let arr1 = [1, 2, 3, 4, 5];
	let arr2 = [6, 7, 8, 9, 10];
	let obj = {};
	for (let i = 0; i < arr1.length; i++) {
		obj[arr1[i]] = arr2[i];
	}
	console.log(JSON.stringify(obj));
});

// Задание 24
task('practicum', 24, function (box) {
	let obj = {1: 6, 2: 7, 3: 8, 4: 9, 5: 10};
	let sumKeys = 0;
	let sumValues = 0;
	for (let key in obj) {
		sumKeys += +key;
		sumValues += obj[key];
	}
	console.log(sumKeys + ' / ' + sumValues + ' = ' + (sumKeys / sumValues));
});

// Задание 25
task('practicum', 25, function (box) {
	let obj = {a: 1, b: 2, c: 3, d: 4, e: 5};
	let keys = [];
	let values = [];
	for (let key in obj) {
		keys.push(key);
		values.push(obj[key]);
	}
	console.log(keys);
	console.log(values);
});

// Задание 26
task('practicum', 26, function (box) {
	let obj = {1: 125, 2: 225, 3: 128, 4: 356, 5: 145, 6: 281, 7: 452};
	let res = [];
	for (let key in obj) {
		let first = String(obj[key])[0];
		if (first === '1' || first === '2') {
			res.push(obj[key]);
		}
	}
	console.log(res);
});

// Задание 27
task('practicum', 27, function (box) {
	let arr = ['a', 'b', 'c', 'd', 'e'];
	let obj = {};
	for (let i = 0; i < arr.length; i++) {
		obj[i + 1] = arr[i];
	}
	console.log(JSON.stringify(obj));
});

// Задание 28
task('practicum', 28, function (box) {
	let arr = ['a', 'b', 'c', 'd', 'e'];
	let obj = {};
	for (let i = 0; i < arr.length; i++) {
		obj[arr[i]] = i + 1;
	}
	console.log(JSON.stringify(obj));
});
