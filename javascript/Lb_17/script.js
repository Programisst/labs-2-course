// Лабораторная работа 17. Модули через замыкания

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

// 1. Передача параметров в модуль через замыкания в JavaScript
lesson('1. Передача параметров в модуль через замыкания в JavaScript');
// Задание 1
(function () {
	let box = getBox('passing-parameters-1');
	;(function (button, inputs, output) {
		button.onclick = function () {
			let sum = 0;
			for (let inp of inputs) {
				sum += Number(inp.value);
			}
			output(sum);
		};
	})(box.querySelector('#btn'), box.querySelectorAll('input[type="text"]'), console.log);
	console.log('Нажмите кнопку');
})();

// 2. Экспорт переменных и функций в модулях через замыкания в JavaScript
lesson('2. Экспорт переменных и функций в модулях через замыкания в JavaScript');
// Задание 1
task('variables-functions-export', 1, function (box) {
	let str1;
	let func1;
	let func2;
	;(function () {
		let s1 = 'переменная модуля';
		let s2 = 'переменная модуля';
		let s3 = 'переменная модуля';
		function f1() { console.log('функция модуля 1'); }
		function f2() { console.log('функция модуля 2'); }
		function f3() { console.log('функция модуля 3'); }
		str1 = s1;
		func1 = f1;
		func2 = f2;
	})();
	console.log('Экспортированная переменная: ' + str1);
	func1();
	func2();
});

// 3. Экспорт объекта в модулях через замыкания в JavaScript
lesson('3. Экспорт объекта в модулях через замыкания в JavaScript');
// Задание 1
task('variables-functions-export-object', 1, function (box) {
	let module;
	;(function () {
		let str1 = 'module variable';
		let str2 = 'module variable';
		let str3 = 'module variable';
		function func1() { console.log('функция 1'); }
		function func2() { console.log('функция 2'); }
		function func3() { console.log('функция 3'); }
		function func4() { console.log('функция 4'); }
		function func5() { console.log('функция 5'); }
		module = {
			func1: func1,
			func2: func2,
			func3: func3,
			func4: func4,
			func5: func5,
			str1: str1,
			str2: str2,
		};
	})();
	console.log('Переменные: ' + module.str1 + ', ' + module.str2);
	module.func1();
	module.func5();
});

// 4. Библиотеки через замыкания в JavaScript
lesson('4. Библиотеки через замыкания в JavaScript');
// Задание 1
task('libraries', 1, function (box) {
	let lib;
	;(function () {
		function sum(arr, pow) {
			let res = 0;
			for (let elem of arr) {
				res += elem ** pow;
			}
			return res;
		}
		function avg1(arr) { return sum(arr, 1) / arr.length; }
		function avg2(arr) { return sum(arr, 2) / arr.length; }
		function avg3(arr) { return sum(arr, 3) / arr.length; }
		lib = {avg1: avg1, avg2: avg2, avg3: avg3};
	})();
	let arr = [1, 2, 3, 4];
	console.log('avg1: ' + lib.avg1(arr));
	console.log('avg2: ' + lib.avg2(arr));
	console.log('avg3: ' + lib.avg3(arr));
	console.log('sum доступна снаружи: ' + (typeof sum === 'function'));
});

// Задание 2
task('libraries', 2, function (box) {
	let _;
	;(function () {
		_ = {
			first: function (arr) { return arr[0]; },
			last: function (arr) { return arr[arr.length - 1]; },
			uniq: function (arr) {
				let res = [];
				for (let elem of arr) {
					if (!res.includes(elem)) res.push(elem);
				}
				return res;
			},
			sum: function (arr) {
				let res = 0;
				for (let elem of arr) res += elem;
				return res;
			},
			avg: function (arr) { return this.sum(arr) / arr.length; },
			max: function (arr) { return Math.max(...arr); },
			min: function (arr) { return Math.min(...arr); },
			reverse: function (arr) { return [...arr].reverse(); },
		};
	})();
	let arr = [3, 1, 4, 1, 5];
	console.log('first: ' + _.first(arr));
	console.log('last: ' + _.last(arr));
	console.log('uniq: ' + _.uniq(arr));
	console.log('sum: ' + _.sum(arr));
	console.log('avg: ' + _.avg(arr));
	console.log('max: ' + _.max(arr));
	console.log('min: ' + _.min(arr));
	console.log('reverse: ' + _.reverse(arr));
});
