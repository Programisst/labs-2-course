// Лабораторная работа 12. Деструктуризация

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

// 1. Деструктуризация массивов в JavaScript
lesson('1. Деструктуризация массивов в JavaScript');
// Задание 1
task('arrays-intro', 1, function (box) {
	let arr = ['John', 'Smit', 'development', 'programmer', 2000];
	let [name, surname, department, position, salary] = arr;
	console.log(name);
	console.log(surname);
	console.log(department);
	console.log(position);
	console.log(salary);
});

// 2. Деструктуризация массива из функции в JavaScript
lesson('2. Деструктуризация массива из функции в JavaScript');
// Задание 1
task('arrays-function-result', 1, function (box) {
	function func() {
		return ['John', 'Smit', 'development', 'programmer', 2000];
	}
	let [name, surname, department, position, salary] = func();
	console.log(name + ' ' + surname + ', ' + position);
});

// 3. Пропуск элементов массива при деструктуризации в JavaScript
lesson('3. Пропуск элементов массива при деструктуризации в JavaScript');
// Задание 1
task('arrays-skip-elements', 1, function (box) {
	let arr = ['John', 'Smit', 'development', 'programmer', 2000];
	let [, , department, position] = arr;
	console.log(department);
	console.log(position);
});

// 4. Остаток массива при деструктуризации в JavaScript
lesson('4. Остаток массива при деструктуризации в JavaScript');
// Задание 1
task('arrays-rest', 1, function (box) {
	let arr = ['John', 'Smit', 'development', 'programmer', 2000];
	let [name, surname, ...info] = arr;
	console.log(name);
	console.log(surname);
	console.log(info);
});

// 5. Значения по умолчанию при деструктуризации массива в JavaScript
lesson('5. Значения по умолчанию при деструктуризации массива в JavaScript');
// Задание 1
task('arrays-default-values', 1, function (box) {
	let arr = ['John', 'Smit', 'development', 'programmer'];
	let [name, surname, department, position, salary = 1000] = arr;
	console.log(position);
	console.log(salary);
});

// 6. Функции по умолчанию при деструктуризации массива в JavaScript
lesson('6. Функции по умолчанию при деструктуризации массива в JavaScript');
// Задание 1
task('arrays-functions-default-values', 1, function (box) {
	function getMonth() {
		return (new Date).getMonth() + 1;
	}
	function getYear() {
		return (new Date).getFullYear();
	}
	let arr = [];
	let [day = 1, month = getMonth(), year = getYear()] = arr;
	console.log('День: ' + day);
	console.log('Месяц: ' + month);
	console.log('Год: ' + year);
});

// 7. Деструктуризация объектов в JavaScript
lesson('7. Деструктуризация объектов в JavaScript');
// Задание 1
task('objects-intro', 1, function (box) {
	let options = {
		color: 'red',
		width: 400,
		height: 500,
	};
	let {color, width, height} = options;
	console.log(color);
	console.log(width);
	console.log(height);
});

// 8. Имена переменных при деструктуризации объектов в JavaScript
lesson('8. Имена переменных при деструктуризации объектов в JavaScript');
// Задание 1
task('objects-variables-names', 1, function (box) {
	let options = {
		color: 'red',
		width: 400,
		height: 500,
	};
	let {color: c, width: w, height: h} = options;
	console.log(c);
	console.log(w);
	console.log(h);
});

// 9. Значения по умолчанию при деструктуризации объектов в JavaScript
lesson('9. Значения по умолчанию при деструктуризации объектов в JavaScript');
// Задание 1
task('objects-default-values', 1, function (box) {
	let options = {
		width: 400,
		height: 500,
	};
	let {color = 'black', width, height} = options;
	console.log(color);
	console.log(width);
	console.log(height);
});

// 10. Переменные и значения по умолчанию в JavaScript
lesson('10. Переменные и значения по умолчанию в JavaScript');
// Задание 1
task('objects-variables-default-values', 1, function (box) {
	let options = {
		width: 400,
		height: 500,
	};
	let {color: c = 'black', width: w, height: h} = options;
	console.log(c);
	console.log(w);
	console.log(h);
});

// 11. Деструктуризация параметров функций в JavaScript
lesson('11. Деструктуризация параметров функций в JavaScript');
// Задание 1
task('function-parameters', 1, function (box) {
	function func([name, surname, department, position, salary]) {
		console.log(name + ' ' + surname);
		console.log(department + ', ' + position + ', ' + salary);
	}
	func(['John', 'Smit', 'development', 'programmer', 2000]);
});

// Задание 2
task('function-parameters', 2, function (box) {
	function func([name, surname, ...info]) {
		console.log(name + ' ' + surname);
		console.log('Остальное: ' + info);
	}
	func(['John', 'Smit', 'development', 'programmer', 2000]);
});

// Задание 3
task('function-parameters', 3, function (box) {
	function func([name, surname, department, position = 'intern']) {
		console.log(name + ' ' + surname + ', ' + position);
	}
	func(['John', 'Smit', 'development']);
});

// Задание 4
task('function-parameters', 4, function (box) {
	function func(department, [name, surname], [year, month, day]) {
		console.log(name + ' ' + surname);
		console.log('Отдел: ' + department);
		console.log('Принят: ' + day + '.' + month + '.' + year);
	}
	func('development', ['John', 'Smit'], [2019, 12, 30]);
});

// 12. Деструктуризация oбъектов параметров функций в JavaScript
lesson('12. Деструктуризация oбъектов параметров функций в JavaScript');
// Задание 1
task('function-parameters-objects', 1, function (box) {
	function func({color, width, height}) {
		console.log(color);
		console.log(width);
		console.log(height);
	}
	func({color: 'red', width: 400, height: 500});
});

// Задание 2
task('function-parameters-objects', 2, function (box) {
	function func({width, height, color = 'black'}) {
		console.log(color);
		console.log(width);
		console.log(height);
	}
	func({width: 400, height: 500});
});
