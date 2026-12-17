// Лабораторная работа 7. Стандартные методы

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

// 1. Степень и корень в JavaScript
lesson('1. Степень и корень в JavaScript');
// Задание 1
task('math-powering', 1, function (box) {
	console.log(Math.pow(2, 10));
	console.log(2 ** 10);
});

// Задание 2
task('math-powering', 2, function (box) {
	console.log(Math.sqrt(245));
});

// Задание 3
task('math-powering', 3, function (box) {
	let arr = [4, 2, 5, 19, 13, 0, 10];
	let sum = 0;
	for (let i = 0; i < arr.length; i++) {
		sum += arr[i] ** 3;
	}
	console.log('Сумма кубов: ' + sum);
	console.log('Корень: ' + Math.sqrt(sum));
});

// 2. Функции округления в JavaScript
lesson('2. Функции округления в JavaScript');
// Задание 1
task('math-rounding', 1, function (box) {
	let root = Math.sqrt(379);
	console.log('Точное значение: ' + root);
	console.log('До целых: ' + Math.round(root));
	console.log('До десятых: ' + root.toFixed(1));
	console.log('До сотых: ' + root.toFixed(2));
});

// Задание 2
task('math-rounding', 2, function (box) {
	let root = Math.sqrt(587);
	let obj = {
		floor: Math.floor(root),
		ceil: Math.ceil(root),
	};
	console.log('Точное значение: ' + root);
	console.log(JSON.stringify(obj));
});

// 3. Экстремальные числа в JavaScript
lesson('3. Экстремальные числа в JavaScript');
// Задание 1
task('math-extremum', 1, function (box) {
	console.log('Минимум: ' + Math.min(4, -2, 5, 19, -130, 0, 10));
	console.log('Максимум: ' + Math.max(4, -2, 5, 19, -130, 0, 10));
});

// 4. Рандом в JavaScript
lesson('4. Рандом в JavaScript');
// Задание 1
task('math-random', 1, function (box) {
	let num = Math.floor(Math.random() * 100) + 1;
	console.log(num);
});

// Задание 2
task('math-random', 2, function (box) {
	let arr = [];
	for (let i = 0; i < 10; i++) {
		arr.push(Math.floor(Math.random() * 100) + 1);
	}
	console.log(arr);
});

// 5. Модули в JavaScript
lesson('5. Модули в JavaScript');
// Задание 1
task('math-abs', 1, function (box) {
	let a = 5;
	let b = 12;
	console.log(Math.abs(a - b));
});

// 6. Регистр символов в JavaScript
lesson('6. Регистр символов в JavaScript');
// Задание 1
task('string-case', 1, function (box) {
	let str = 'js';
	console.log(str.toUpperCase());
});

// Задание 2
task('string-case', 2, function (box) {
	let str = 'JS';
	console.log(str.toLowerCase());
});

// 7. Вырезание строк в в JavaScript
lesson('7. Вырезание строк в в JavaScript');
// Задание 1
task('string-cutting', 1, function (box) {
	let str = 'i study javascript';
	console.log(str.substr(2, 5));
	console.log(str.substring(2, 7));
	console.log(str.slice(2, 7));
	console.log(str.substr(8, 10));
	console.log(str.substring(8, 18));
	console.log(str.slice(8, 18));
});

// 8. Поиск по строкам в JavaScript
lesson('8. Поиск по строкам в JavaScript');
// Задание 1
task('string-searching', 1, function (box) {
	let str = 'http://code.mu';
	if (str.startsWith('http://')) {
		console.log('Строка начинается на http://');
	} else {
		console.log('Строка начинается иначе');
	}
});

// Задание 2
task('string-searching', 2, function (box) {
	let str = 'index.html';
	if (str.endsWith('.html')) {
		console.log('Строка заканчивается на .html');
	} else {
		console.log('Строка заканчивается иначе');
	}
});

// 9. Замена частей строки в JavaScript
lesson('9. Замена частей строки в JavaScript');
// Задание 1
task('string-replacing', 1, function (box) {
	let str = '1-2-3-4-5';
	console.log(str.replaceAll('-', '.'));
});

// 10. Разбиение строк в JavaScript
lesson('10. Разбиение строк в JavaScript');
// Задание 1
task('string-splitting', 1, function (box) {
	let str = '1-2-3-4-5';
	console.log(str.split('-'));
});

// Задание 2
task('string-splitting', 2, function (box) {
	let str = '12345';
	console.log(str.split(''));
});

// Задание 3
task('string-splitting', 3, function (box) {
	let arr = [1, 2, 3, 4, 5];
	console.log(arr.join('-'));
});

// 11. Граничные элементы в JavaScript
lesson('11. Граничные элементы в JavaScript');
// Задание 1
task('array-boundary-elements', 1, function (box) {
	let arr = [1, 2, 3];
	console.log(arr[0]);
});

// Задание 2
task('array-boundary-elements', 2, function (box) {
	let arr = [1, 2, 3];
	console.log(arr[arr.length - 1]);
});

// Задание 3
task('array-boundary-elements', 3, function (box) {
	let arr = [1, 2, 3];
	arr.push(4, 5, 6);
	console.log(arr);
});

// Задание 4
task('array-boundary-elements', 4, function (box) {
	let arr = [1, 2, 3];
	arr.unshift(4, 5, 6);
	console.log(arr);
});

// 12. Части массивов в JavaScript
lesson('12. Части массивов в JavaScript');
// Задание 1
task('array-parts', 1, function (box) {
	let arr = [1, 2, 3, 4, 5];
	console.log(arr.slice(0, 3));
});

// Задание 2
task('array-parts', 2, function (box) {
	let arr = [1, 2, 3, 4, 5];
	let res = arr.slice(3);
	console.log(res);
});

// 13. Вырезание массивов в JavaScript
lesson('13. Вырезание массивов в JavaScript');
// Задание 1
task('array-cutting', 1, function (box) {
	let arr = [1, 2, 3, 4, 5];
	arr.splice(1, 2);
	console.log(arr);
});

// Задание 2
task('array-cutting', 2, function (box) {
	let arr = [1, 2, 3, 4, 5];
	arr.splice(3, 0, 'a', 'b', 'c');
	console.log(arr);
});

// Задание 3
task('array-cutting', 3, function (box) {
	let arr = [1, 2, 3, 4, 5];
	arr.splice(5, 0, 'e');
	arr.splice(4, 0, 'c');
	arr.splice(1, 0, 'a', 'b');
	console.log(arr);
});

// 14. Поиск по массивам в JavaScript
lesson('14. Поиск по массивам в JavaScript');
// Задание 1
task('array-searching', 1, function (box) {
	let arr = [1, 2, 3, 4, 5];
	if (arr.includes(3)) {
		console.log('Число 3 есть в массиве');
	} else {
		console.log('Числа 3 в массиве нет');
	}
});

// 15. Массив ключей объекта в JavaScript
lesson('15. Массив ключей объекта в JavaScript');
// Задание 1
task('object-Object.keys', 1, function (box) {
	let obj = {a: 1, b: 2, c: 3};
	console.log(Object.keys(obj));
});

// 16. Поиск ошибок в коде со стандартными методами JavaScript
lesson('16. Поиск ошибок в коде со стандартными методами JavaScript');
// Задание 1
task('mistakes', 1, function (box) {
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
});

// Задание 2
task('mistakes', 2, function (box) {
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
});

// Задание 3
task('mistakes', 3, function (box) {
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
});

// Задание 4
task('mistakes', 4, function (box) {
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
});

// Задание 5
task('mistakes', 5, function (box) {
	let num = 12345;
	let arr = String(num).split('');
	let prod = 1;
	for (let digit of arr) {
		prod *= Number(digit);
	}
	console.log(prod);
});
