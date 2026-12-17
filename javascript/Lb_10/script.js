// Лабораторная работа 10. Оператор spread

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

// 1. Оператор spread в JavaScript
lesson('1. Оператор spread в JavaScript');
// Задание 1
task('intro', 1, function (box) {
	let arr = [1, 2, 3, 4, 5];
	function func(num1, num2, num3, num4, num5) {
		return num1 + num2 + num3 + num4 + num5;
	}
	console.log(func(...arr));
});

// 2. Использование spread в JavaScript
lesson('2. Использование spread в JavaScript');
// Задание 1
task('advanced-examples', 1, function (box) {
	function func(n1, n2, n3, n4, n5, n6, n7, n8) {
		return (n1 + n2 + n3 + n4) * (n5 + n6 + n7 + n8);
	}
	console.log(func(1, ...[2, 3, 4], 5, ...[6], ...[7, 8]));
});

// 3. Экстремальные значения массива через spread в JavaScript
lesson('3. Экстремальные значения массива через spread в JavaScript');
// Задание 1
task('extreme-array-values', 1, function (box) {
	let arr = [4, -2, 5, 19, -130, 0, 10];
	console.log(Math.min(...arr));
	console.log(Math.max(...arr));
});

// 4. Оператор spread и слияние массивов
lesson('4. Оператор spread и слияние массивов');
// Задание 1
task('array-merging', 1, function (box) {
	let arr1 = [1, 2, 3];
	let arr2 = [4, 5, 6];
	let arr = ['a', ...arr1, 'b', 'c', ...arr2];
	console.log(arr);
});

// Задание 2
task('array-merging', 2, function (box) {
	let arr1 = [1, 2, 3];
	let arr = ['a', ...arr1, ...arr1, 'b', 'c'];
	console.log(arr);
});

// Задание 3
task('array-merging', 3, function (box) {
	let arr1 = [1, 2, 3];
	let arr2 = [...arr1, 4, 5, 6];
	let arr = ['a', 'b', 'c', ...arr2];
	console.log(arr);
});

// Задание 4
task('array-merging', 4, function (box) {
	let arr1 = [1, 2, 3];
	let arr2 = [...arr1, 4, 5, 6];
	let arr3 = [...arr2, 7, 8, 9];
	let arr = [0, ...arr3];
	console.log(arr);
});

// Задание 5
task('array-merging', 5, function (box) {
	let arr1 = [1, 2, 3];
	let arr2 = [...arr1];
	console.log(arr2);
});

// 5. Оператор spread для строк в JavaScript
lesson('5. Оператор spread для строк в JavaScript');
// Задание 1
task('strings-splitting', 1, function (box) {
	let arr = [...'12345'];
	console.log(arr);
});

// Задание 2
task('strings-splitting', 2, function (box) {
	let arr = ['a', ...'12345'];
	console.log(arr);
});

// Задание 3
task('strings-splitting', 3, function (box) {
	let arr = [...'12345', ...'56789'];
	console.log(arr);
});

// Задание 4
task('strings-splitting', 4, function (box) {
	let arr1 = ['a', 'b', 'c'];
	let arr2 = [...arr1, ...'12345'];
	console.log(arr2);
});
