// Лабораторная работа 15. Контекст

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

// 1. Потеря контекста в JavaScript
lesson('1. Потеря контекста в JavaScript');
// Задание 1
(function () {
	let box = getBox('context-losing-1');
	let elem = box.querySelector('#elem');
	elem.addEventListener('blur', parent);
	function parent() {
		console.log('В parent: ' + this.value);
		child();
		function child() {
			try {
				console.log('В child: ' + this.value);
			} catch (e) {
				console.log('В child ошибка: контекст потерян');
			}
		}
	}
	console.log('Щёлкните по полю и уберите фокус');
})();

// 2. Контекст через переменную в JavaScript
lesson('2. Контекст через переменную в JavaScript');
// Задание 1
(function () {
	let box = getBox('variable-solution-1');
	let elem = box.querySelector('#elem');
	elem.addEventListener('blur', func);
	function func() {
		let self = this;
		console.log(square());
		function square() {
			return self.value * self.value;
		}
	}
	console.log('Введите число и уберите фокус');
})();

// 3. Контекст через параметр в JavaScript
lesson('3. Контекст через параметр в JavaScript');
// Задание 1
(function () {
	let box = getBox('passing-parameter-solution-1');
	let elem = box.querySelector('#elem');
	elem.addEventListener('blur', func);
	function func() {
		console.log(square(this));
		function square(el) {
			return el.value * el.value;
		}
	}
	console.log('Введите число и уберите фокус');
})();

// 4. Контекст через стрелочную функцию в JavaScript
lesson('4. Контекст через стрелочную функцию в JavaScript');
// Задание 1
(function () {
	let box = getBox('arrow-function-solution-1');
	let elem = box.querySelector('#elem');
	elem.addEventListener('blur', func);
	function func() {
		let square = () => this.value * this.value;
		console.log(square());
	}
	console.log('Введите число и уберите фокус');
})();

// 5. Привязывание контекста через метод call в JavaScript
lesson('5. Привязывание контекста через метод call в JavaScript');
// Задание 1
task('call-method', 1, function (box) {
	function func() {
		console.log(this.value);
	}
	func.call(box.querySelector('#elem1'));
	func.call(box.querySelector('#elem2'));
	func.call(box.querySelector('#elem3'));
});

// 6. Метод call с параметрами в JavaScript
lesson('6. Метод call с параметрами в JavaScript');
// Задание 1
task('call-method-parameters', 1, function (box) {
	let elem = box.querySelector('#elem');
	function func(surname, name) {
		console.log(this.value + ', ' + name + ' ' + surname);
	}
	func.call(elem, 'Smit', 'John');
});

// 7. Привязывание контекста через метод apply в JavaScript
lesson('7. Привязывание контекста через метод apply в JavaScript');
// Задание 1
task('apply-method', 1, function (box) {
	let elem = box.querySelector('#elem');
	function func(surname, name) {
		console.log(this.value + ', ' + surname + ' ' + name);
	}
	func.apply(elem, ['John', 'Smit']);
});

// 8. Привязывание контекста через метод bind в JavaScript
lesson('8. Привязывание контекста через метод bind в JavaScript');
// Задание 1
task('bind-method', 1, function (box) {
	let elem = box.querySelector('#elem');
	function func(name, surname) {
		console.log(this.value + ', ' + name + ' ' + surname);
	}
	func = func.bind(elem);
	func('John', 'Smit');
});
