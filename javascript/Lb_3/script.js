// Лабораторная работа 3. Объекты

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

// 1. Объекты в JavaScript
lesson('1. Объекты в JavaScript');
// Задание 1
task('intro', 1, function (box) {
	let week = {
		1: 'понедельник',
		2: 'вторник',
		3: 'среда',
		4: 'четверг',
		5: 'пятница',
		6: 'суббота',
		7: 'воскресенье',
	};
	console.log(week[1]);
	console.log(week[2]);
	console.log(week[3]);
	console.log(week[4]);
	console.log(week[5]);
	console.log(week[6]);
	console.log(week[7]);
});

// 2. Вывод всего объекта в JavaScript
lesson('2. Вывод всего объекта в JavaScript');
// Задание 1
task('entire-object-display', 1, function (box) {
	let months = {
		1: 'январь',   2: 'февраль',  3: 'март',
		4: 'апрель',   5: 'май',      6: 'июнь',
		7: 'июль',     8: 'август',   9: 'сентябрь',
		10: 'октябрь', 11: 'ноябрь',  12: 'декабрь',
	};
	console.log(months);
	console.log('Объект с месяцами выведен в консоль (F12)');
});

// 3. Строковые ключи объектов в JavaScript
lesson('3. Строковые ключи объектов в JavaScript');
// Задание 1
task('string-keys', 1, function (box) {
	let user = {
		name: 'Саид',
		surname: 'Сейдаметов',
		patronymic: 'Русланович',
	};
	console.log(user.surname + ' ' + user.name + ' ' + user.patronymic);
});

// 4. Свойства объектов в JavaScript
lesson('4. Свойства объектов в JavaScript');
// Задание 1
task('properties', 1, function (box) {
	let date = {
		year: 2026,
		month: 9,
		day: 21,
	};
	console.log(date.year + '-' + date.month + '-' + date.day);
});

// 5. Ограничения на ключи объектов в JavaScript
lesson('5. Ограничения на ключи объектов в JavaScript');
// Задание 1
task('keys-restrictions', 1, function (box) {
	let obj = {'1a': 1, b2: 2, 'c-c': 3, 'd 4': 4, e5: 5};
	console.log('Кавычки обязательны для ключей: 1a, c-c, d 4');
});

// Задание 2
task('keys-restrictions', 2, function (box) {
	let obj = {'1a': 1, b2: 2, 'c-c': 3, 'd 4': 4, e5: 5};
	console.log(obj['1a']);
	console.log(obj.b2);
	console.log(obj['c-c']);
	console.log(obj['d 4']);
	console.log(obj.e5);
});

// 6. Изменение элементов объектов в JavaScript
lesson('6. Изменение элементов объектов в JavaScript');
// Задание 1
task('elements-changing', 1, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	obj.x = obj.x ** 2;
	obj.y = obj.y ** 2;
	obj.z = obj.z ** 2;
	console.log(obj.x + ', ' + obj.y + ', ' + obj.z);
});

// 7. Добавление элементов в объекты в JavaScript
lesson('7. Добавление элементов в объекты в JavaScript');
// Задание 1
task('elements-adding', 1, function (box) {
	let obj = {};
	obj.x = 1;
	obj.y = 2;
	obj.z = 3;
	console.log(obj.x + ', ' + obj.y + ', ' + obj.z);
});

// 8. Неупорядоченность объектов в JavaScript
lesson('8. Неупорядоченность объектов в JavaScript');
// Задание 1
task('disorder', 1, function (box) {
	let obj1 = {x: 1, y: 2, z: 3};
	let obj2 = {z: 3, y: 2, x: 1};
	console.log(obj1.x + ', ' + obj1.y + ', ' + obj1.z);
	console.log(obj2.x + ', ' + obj2.y + ', ' + obj2.z);
});

// 9. Массив ключей объекта в JavaScript
lesson('9. Массив ключей объекта в JavaScript');
// Задание 1
task('keys-array', 1, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	console.log(Object.keys(obj));
});

// 10. Длина объекта в JavaScript
lesson('10. Длина объекта в JavaScript');
// Задание 1
task('length', 1, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	console.log(Object.keys(obj).length);
});

// 11. Ключи объектов из переменных в JavaScript
lesson('11. Ключи объектов из переменных в JavaScript');
// Задание 1
task('vars-keys', 1, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	let key = 'y';
	console.log(obj[key]);
});

// 12. Ошибка обращения к элементу по ключу в JavaScript
lesson('12. Ошибка обращения к элементу по ключу в JavaScript');
// Задание 1
task('element-accessing-mistake', 1, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	console.log(obj['x']);
});

// Задание 2
task('element-accessing-mistake', 2, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	let key = 'x';
	console.log(obj[key]);
});

// 13. Ошибка обращения к свойству объекта в JavaScript
lesson('13. Ошибка обращения к свойству объекта в JavaScript');
// Задание 1
task('property-accessing-mistake', 1, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	let prop = 'x';
	console.log(obj[prop]);
});

// Задание 2
task('property-accessing-mistake', 2, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	let prop = 'x';
	console.log(obj[prop]);
});

// 14. Вычисляемые свойства в JavaScript
lesson('14. Вычисляемые свойства в JavaScript');
// Задание 1
task('computed-properties', 1, function (box) {
	let key = 'x';
	let obj = {[key]: 1, y: 2, z: 3};
	console.log(Object.keys(obj));
});

// Задание 2
task('computed-properties', 2, function (box) {
	let key1 = 'x';
	let key2 = 'y';
	let key3 = 'z';
	let obj = {[key1]: 1, [key2]: 2, [key3]: 3};
	console.log(Object.keys(obj));
});

// 15. Оператор in в JavaScript
lesson('15. Оператор in в JavaScript');
// Задание 1
task('operator-in', 1, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	console.log('x' in obj);
	console.log('w' in obj);
});

// 16. Оператор delete в JavaScript
lesson('16. Оператор delete в JavaScript');
// Задание 1
task('operator-delete', 1, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	delete obj.x;
	console.log('x' in obj);
});

// 17. Типизация объектов в JavaScript
lesson('17. Типизация объектов в JavaScript');
// Задание 1
task('typing', 1, function (box) {
	console.log(typeof {x: 1, y: 2, z: 3});
});

// Задание 2
task('typing', 2, function (box) {
	console.log(typeof {});
});

// Задание 3
task('typing', 3, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	console.log(typeof obj);
});

// Задание 4
task('typing', 4, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	console.log(typeof obj['x']);
});

// 18. Массивы как объекты в JavaScript
lesson('18. Массивы как объекты в JavaScript');
// Задание 1
task('arrays-as-objects', 1, function (box) {
	console.log(typeof {x: 1, y: 2, z: 3});
});

// Задание 2
task('arrays-as-objects', 2, function (box) {
	console.log(typeof [1, 2, 3]);
});

// Задание 3
task('arrays-as-objects', 3, function (box) {
	let arr = [1, 2, 3];
	console.log(typeof arr);
});

// Задание 4
task('arrays-as-objects', 4, function (box) {
	let arr = [1, 2, 3];
	console.log(typeof arr[0]);
});

// Задание 5
task('arrays-as-objects', 5, function (box) {
	let arr = ['1', '2', '3'];
	console.log(typeof arr[0]);
});

// 19. Отличаем массивы от объектов в JavaScript
lesson('19. Отличаем массивы от объектов в JavaScript');
// Задание 1
task('differ-arrays-objects', 1, function (box) {
	console.log(Array.isArray([1, 2, 3]));
});

// Задание 2
task('differ-arrays-objects', 2, function (box) {
	console.log(Array.isArray({x: 1, y: 2, z: 3}));
});

// 20. Объекты и примитивы в JavaScript
lesson('20. Объекты и примитивы в JavaScript');
// Задание 1
task('objects-primitives', 1, function (box) {
	let test = {x: 1, y: 2, z: 3};
	console.log(test);
	console.log('Тип: object. Это объект, не примитив');
});

// Задание 2
task('objects-primitives', 2, function (box) {
	let test = {x: 1, y: 2, z: 3};
	console.log(test.x);
	console.log('Тип: number. Это примитив');
});

// Задание 3
task('objects-primitives', 3, function (box) {
	let test = [1, 2, 3];
	console.log(test);
	console.log('Тип: object (массив). Это не примитив');
});

// Задание 4
task('objects-primitives', 4, function (box) {
	let test = [1, 2, 3];
	console.log(test[1]);
	console.log('Тип: number. Это примитив');
});

// Задание 5
task('objects-primitives', 5, function (box) {
	let test1 = [1, 2, 3];
	let test2 = 1;
	console.log(test1);
	console.log('Тип: object (массив). Это не примитив');
});

// Задание 6
task('objects-primitives', 6, function (box) {
	let test1 = [1, 2, 3];
	let test2 = 1;
	console.log(test1[test2]);
	console.log('Тип: number. Это примитив');
});

// Задание 7
task('objects-primitives', 7, function (box) {
	console.log('number — числа');
	console.log('string — строки');
	console.log('boolean — true и false');
	console.log('null — пустое значение');
	console.log('undefined — значение не задано');
	console.log('symbol — уникальные значения');
	console.log('bigint — очень большие числа');
});

// 21. Передача объектов по ссылке в JavaScript
lesson('21. Передача объектов по ссылке в JavaScript');
// Задание 1
task('passing-by-reference', 1, function (box) {
	let arr1 = [1, 2, 3];
	let arr2 = arr1;
	arr1[0] = 'a';
	console.log(arr2);
});

// Задание 2
task('passing-by-reference', 2, function (box) {
	let arr1 = [1, 2, 3];
	let arr2 = arr1;
	arr1[0] = 'a';
	arr2[1] = 'b';
	console.log(arr1);
});

// Задание 3
task('passing-by-reference', 3, function (box) {
	let arr1 = [1, 2, 3];
	let arr2 = arr1;
	arr1[0] = 'a';
	arr2[0] = 'b';
	console.log(arr2);
});

// 22. Константы с массивами или объектами в JavaScript
lesson('22. Константы с массивами или объектами в JavaScript');
// Задание 1
task('constants', 1, function (box) {
	const arr = ['a', 'b', 'c'];
	arr[1] = '!';
	console.log(arr);
});

// Задание 2
task('constants', 2, function (box) {
	const arr = ['a', 'b', 'c'];
	try {
		arr = [1, 2, 3];
	} catch (e) {
		console.log('Ошибка: ' + e.message);
	}
});

// Задание 3
task('constants', 3, function (box) {
	const arr = ['a', 'b', 'c'];
	try {
		arr = ['a', 'b', 'c'];
	} catch (e) {
		console.log('Ошибка: ' + e.message);
	}
});

// 23. Подход программирования через константы в JavaScript
lesson('23. Подход программирования через константы в JavaScript');
// Задание 1
task('constants-programming-way', 1, function (box) {
	const arr = [1, 2, 3, 4, 5];
	const res = arr[1] + arr[2];
	console.log(res);
});

// 24. Поиск ошибок в коде с объектами JavaScript
lesson('24. Поиск ошибок в коде с объектами JavaScript');
// Задание 1
task('mistakes', 1, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	console.log(obj['x']);
});

// Задание 2
task('mistakes', 2, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	let key = 'x';
	console.log(obj[key]);
});

// Задание 3
task('mistakes', 3, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	let sum = obj['x'] + obj['y'] + obj['z'];
	console.log(sum);
});

// Задание 4
task('mistakes', 4, function (box) {
	let obj = {x: 1, y: 2, z: 3};
	console.log(Object.keys(obj).length);
});
