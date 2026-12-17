// Лабораторная работа 2. Массивы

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

// 1. Массивы в JavaScript
lesson('1. Массивы в JavaScript');
// Задание 1
task('intro', 1, function (box) {
	let arr = [1, 2, 3];
	console.log(arr);
	console.log(arr);
});

// Задание 2
task('intro', 2, function (box) {
	let arr = ['a', 'b', 'c'];
	console.log(arr);
	console.log(arr);
});

// 2. Получение элементов массивов в JavaScript
lesson('2. Получение элементов массивов в JavaScript');
// Задание 1
task('elements-getting', 1, function (box) {
	let arr = [1, 2, 3];
	console.log(arr[0]);
	console.log(arr[1]);
	console.log(arr[2]);
});

// Задание 2
task('elements-getting', 2, function (box) {
	let arr = [1, 2, 3];
	console.log(arr[0]);
	console.log(arr[1]);
	console.log(arr[2]);
});

// Задание 3
task('elements-getting', 3, function (box) {
	let arr = [1, 2, 3];
	console.log(arr[0] + arr[1] + arr[2]);
});

// Задание 4
task('elements-getting', 4, function (box) {
	let arr = ['a', 'b', 'c', 'd'];
	console.log(arr[0] + '+' + arr[1] + '+' + arr[2] + '+' + arr[3]);
});

// 3. Длина массива в JavaScript
lesson('3. Длина массива в JavaScript');
// Задание 1
task('length', 1, function (box) {
	let arr = [1, 2, 3, 4, 5];
	console.log(arr.length);
});

// Задание 2
task('length', 2, function (box) {
	let arr = [1, 2, 3, 4, 5];
	console.log(arr[arr.length - 1]);
});

// 4. Изменение элементов массива в JavaScript
lesson('4. Изменение элементов массива в JavaScript');
// Задание 1
task('elements-changing', 1, function (box) {
	let arr = ['a', 'b', 'c'];
	arr[0] = 1;
	arr[1] = 2;
	arr[2] = 3;
	console.log(arr);
});

// 5. Перезапись элементов массива в JavaScript
lesson('5. Перезапись элементов массива в JavaScript');
// Задание 1
task('elements-rewriting', 1, function (box) {
	let arr = [1, 2, 3];
	arr[0] = arr[0] + 3;
	arr[1] = arr[1] + 3;
	arr[2] = arr[2] + 3;
	console.log(arr);
});

// 6. Инкремент и декремент элементов массива в JavaScript
lesson('6. Инкремент и декремент элементов массива в JavaScript');
// Задание 1
task('elements-incrementation', 1, function (box) {
	let arr = [1, 2, 3];
	arr[0]++;
	arr[1]++;
	arr[2]++;
	console.log(arr);
});

// 7. Добавление элементов по ключам JavaScript
lesson('7. Добавление элементов по ключам JavaScript');
// Задание 1
task('elements-keys-adding', 1, function (box) {
	let arr = [];
	arr[0] = 1;
	arr[1] = 2;
	arr[2] = 3;
	console.log(arr);
});

// Задание 2
task('elements-keys-adding', 2, function (box) {
	let arr = [1, 2, 3];
	arr[3] = 4;
	arr[4] = 5;
	console.log(arr);
});

// 8. Разреженные массивы в JavaScript
lesson('8. Разреженные массивы в JavaScript');
// Задание 1
task('sparse-arrays', 1, function (box) {
	let arr = [];
	arr[3] = 'a';
	arr[8] = 'b';
	console.log(arr.length);
});

// 9. Добавление элементов через push в JavaScript
lesson('9. Добавление элементов через push в JavaScript');
// Задание 1
task('elements-push-adding', 1, function (box) {
	let arr = [];
	arr.push(1);
	arr.push(2);
	arr.push(3);
	console.log(arr);
});

// Задание 2
task('elements-push-adding', 2, function (box) {
	let arr = [1, 2, 3];
	arr.push(4, 5);
	console.log(arr);
});

// 10. Ключи массивов из переменных в JavaScript
lesson('10. Ключи массивов из переменных в JavaScript');
// Задание 1
task('vars-keys', 1, function (box) {
	let arr = ['a', 'b', 'c'];
	let key = 2;
	console.log(arr[key]);
});

// Задание 2
task('vars-keys', 2, function (box) {
	let arr = [1, 2, 3, 4, 5];
	let key1 = 1;
	let key2 = 2;
	console.log(arr[key1] + arr[key2]);
});

// 11. Оператор delete в массивах в JavaScript
lesson('11. Оператор delete в массивах в JavaScript');
// Задание 1
task('operator-delete', 1, function (box) {
	let arr = ['a', 'b', 'c', 'd', 'e'];
	delete arr[1];
	delete arr[3];
	console.log(arr);
	console.log(arr.length);
});

// 12. Поиск ошибок в коде с массивами JavaScript
lesson('12. Поиск ошибок в коде с массивами JavaScript');
// Задание 1
task('mistakes', 1, function (box) {
	let arr = [1, 2, 3, 4, 5];
	console.log(arr[arr.length - 1]);
});

// Задание 2
task('mistakes', 2, function (box) {
	let arr = [1, 2, 3, 4, 5];
	console.log(arr[0] + arr[1] + arr[2] + arr[3] + arr[4]);
});

// Задание 3
task('mistakes', 3, function (box) {
	let arr = [1, 2, 3, 4, 5];
	console.log(arr.length);
});

// Задание 4
task('mistakes', 4, function (box) {
	let arr = [1, 2, 3, 4, 5];
	console.log(arr.length);
});
