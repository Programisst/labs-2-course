// Лабораторная работа 11. Оператор rest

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

// 1. Функция, находящая сумму чисел с помощью операторов rest и spread в JavaScript
lesson('1. Функция, находящая сумму чисел с помощью операторов rest и spread в JavaScript');
// Задание 1
task('digits-sum', 1, function (box) {
	function getAverage(...nums) {
		let sum = 0;
		for (let num of nums) {
			sum += num;
		}
		return sum / nums.length;
	}
	console.log(getAverage(1, 2, 3));
	console.log(getAverage(2, 4, 6, 8));
	console.log(getAverage(10, 20, 30, 40, 50));
});
