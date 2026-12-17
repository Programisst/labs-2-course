// Лабораторная работа 9. Перебирающие методы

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

// 1. Метод map для перебора массива в JavaScript
lesson('1. Метод map для перебора массива в JavaScript');
// Задание 1
task('map', 1, function (box) {
	let arr = [4, 9, 16, 25];
	let res = arr.map(function (elem) {
		return Math.sqrt(elem);
	});
	console.log(res);
});

// Задание 2
task('map', 2, function (box) {
	let arr = ['abc', 'def', 'ghi'];
	let res = arr.map(function (elem) {
		return elem + '!';
	});
	console.log(res);
});

// Задание 3
task('map', 3, function (box) {
	let arr = ['abc', 'def'];
	let res = arr.map(function (elem) {
		return elem.split('').reverse().join('');
	});
	console.log(res);
});

// Задание 4
task('map', 4, function (box) {
	let arr = ['123', '456', '789'];
	let res = arr.map(function (elem) {
		return elem.split('').map(Number);
	});
	console.log(JSON.stringify(res));
});

// Задание 5
task('map', 5, function (box) {
	let arr = [1, 2, 3, 4];
	let res = arr.map(function (elem, i) {
		return elem * i;
	});
	console.log(res);
});

// 2. Метод forEach для перебора массива в JavaScript
lesson('2. Метод forEach для перебора массива в JavaScript');
// Задание 1
task('forEach', 1, function (box) {
	let arr = [1, 2, 3, 4];
	let sum = 0;
	arr.forEach(function (elem) {
		sum += elem ** 2;
	});
	console.log(sum);
});

// 3. Метод filter для фильтрации массива в JavaScript
lesson('3. Метод filter для фильтрации массива в JavaScript');
// Задание 1
task('filter', 1, function (box) {
	let arr = [-3, 5, -1, 8, 0];
	let res = arr.filter(function (elem) {
		return elem > 0;
	});
	console.log(res);
});

// Задание 2
task('filter', 2, function (box) {
	let arr = [-3, 5, -1, 8, 0];
	let res = arr.filter(function (elem) {
		return elem < 0;
	});
	console.log(res);
});

// Задание 3
task('filter', 3, function (box) {
	let arr = [-3, 5, 12, 8, 0];
	let res = arr.filter(function (elem) {
		return elem > 0 && elem < 10;
	});
	console.log(res);
});

// Задание 4
task('filter', 4, function (box) {
	let arr = ['abc', 'abcdef', 'ab', 'abcdefgh'];
	let res = arr.filter(function (elem) {
		return elem.length > 5;
	});
	console.log(res);
});

// Задание 5
task('filter', 5, function (box) {
	let arr = [10, 20, 30, 40];
	let res = arr.filter(function (elem, i) {
		return elem * i < 30;
	});
	console.log(res);
});

// Задание 6
task('filter', 6, function (box) {
	let arr = [1, 2, [3, 4], 5, [6, 7]];
	let res = arr.filter(function (elem) {
		return !Array.isArray(elem);
	});
	console.log(res);
});

// 4. Метод every для проверки массива в JavaScript
lesson('4. Метод every для проверки массива в JavaScript');
// Задание 1
task('every', 1, function (box) {
	let arr = [1, 2, 3, 4];
	console.log(arr.every(function (elem) {
		return elem > 0;
	}));
});

// Задание 2
task('every', 2, function (box) {
	let arr = [10, 20, 5, 4];
	console.log(arr.every(function (elem, i) {
		return elem * i < 30;
	}));
});

// 5. Метод some для проверки массива в JavaScript
lesson('5. Метод some для проверки массива в JavaScript');
// Задание 1
task('some', 1, function (box) {
	let arr = [-3, -1, 5, -8];
	console.log(arr.some(function (elem) {
		return elem > 0;
	}));
});

// Задание 2
task('some', 2, function (box) {
	let arr = [10, 20, 30, 40];
	console.log(arr.some(function (elem, i) {
		return elem * i > 30;
	}));
});
