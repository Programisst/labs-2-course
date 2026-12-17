// Лабораторная работа 13. Время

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

// 1. Работа с объектом Date в JavaScript
lesson('1. Работа с объектом Date в JavaScript');
// Задание 1
task('object-Date', 1, function (box) {
	let date = new Date();
	console.log(date.getDate());
});

// Задание 2
task('object-Date', 2, function (box) {
	let date = new Date();
	console.log(date.getMonth() + 1);
});

// Задание 3
task('object-Date', 3, function (box) {
	let date = new Date();
	console.log(date.getFullYear());
});

// 2. Форматирование даты в JavaScript
lesson('2. Форматирование даты в JavaScript');
// Задание 1
task('formatting', 1, function (box) {
	function addZero(num) {
		if (num >= 0 && num <= 9) {
			return '0' + num;
		} else {
			return num;
		}
	}
	let date = new Date();
	let time = addZero(date.getHours()) + ':'
	         + addZero(date.getMinutes()) + ':'
	         + addZero(date.getSeconds());
	let day = addZero(date.getDate()) + '.'
	        + addZero(date.getMonth() + 1) + '.'
	        + date.getFullYear();
	console.log(time + ' ' + day);
});

// 3. Смена формата даты в JavaScript
lesson('3. Смена формата даты в JavaScript');
// Задание 1
task('format-changing', 1, function (box) {
	let str = '2025-09-21';
	let [year, month, day] = str.split('-');
	console.log(day + '.' + month + '.' + year);
});

// 4. Получения дня недели на JavaScript
lesson('4. Получения дня недели на JavaScript');
// Задание 1
task('weekday-getting', 1, function (box) {
	let date = new Date();
	console.log(date.getDay());
});

// Задание 2
task('weekday-getting', 2, function (box) {
	let day = new Date().getDay();
	if (day === 0 || day === 6) {
		console.log('Выходной день');
	} else {
		console.log('Рабочий день');
	}
});

// Задание 3
task('weekday-getting', 3, function (box) {
	let day = new Date().getDay();
	let left = day === 0 ? 0 : 7 - day;
	console.log('До воскресенья дней: ' + left);
});

// 5. Вывод частей даты словом в JavaScript
lesson('5. Вывод частей даты словом в JavaScript');
// Задание 1
task('word-output', 1, function (box) {
	let months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн',
	              'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
	let date = new Date();
	console.log(months[date.getMonth()]);
});

// 6. Установка времени в объекте Date в JavaScript
lesson('6. Установка времени в объекте Date в JavaScript');
// Задание 1
task('time-setting', 1, function (box) {
	let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
	            'четверг', 'пятница', 'суббота'];
	let birthday = new Date(2004, 2, 15);
	console.log(days[birthday.getDay()]);
});

// 7. Получение времени в формате timestamp в JavaScript
lesson('7. Получение времени в формате timestamp в JavaScript');
// Задание 1
task('timestamp-format', 1, function (box) {
	let date = new Date(2025, 0, 1);
	console.log(date.getTime());
});

// 8. Разность между датами в формате timestamp в JavaScript
lesson('8. Разность между датами в формате timestamp в JavaScript');
// Задание 1
task('timestamp-difference', 1, function (box) {
	let date1 = new Date(1988, 2, 1);
	let date2 = new Date(2000, 0, 10);
	let days = (date2.getTime() - date1.getTime()) / (1000 * 60 * 60 * 24);
	console.log(Math.round(days));
});

// Задание 2
task('timestamp-difference', 2, function (box) {
	let birthday = new Date(2004, 2, 15);
	let now = new Date();
	let months = (now.getTime() - birthday.getTime())
	           / (1000 * 60 * 60 * 24 * 30.4);
	console.log('Месяцев прошло: ' + Math.floor(months));
});

// 9. Разница между объектами с датой в JavaScript
lesson('9. Разница между объектами с датой в JavaScript');
// Задание 1
task('objects-difference', 1, function (box) {
	let date1 = new Date(2000, 8, 1);
	let date2 = new Date(2010, 1, 15);
	console.log(date2 - date1);
});

// Задание 2
task('objects-difference', 2, function (box) {
	let date1 = new Date(2000, 8, 1);
	let date2 = new Date(2010, 1, 15);
	console.log(Math.round((date2 - date1) / (1000 * 60 * 60 * 24)));
});

// Задание 3
task('objects-difference', 3, function (box) {
	let date1 = new Date(2000, 8, 1);
	let date2 = new Date(2010, 1, 15);
	let days = (date2 - date1) / (1000 * 60 * 60 * 24);
	console.log(Math.floor(days / 30.4));
});

// Задание 4
task('objects-difference', 4, function (box) {
	let date1 = new Date(2000, 8, 1);
	let date2 = new Date(2010, 1, 15);
	let days = (date2 - date1) / (1000 * 60 * 60 * 24);
	console.log(Math.floor(days / 365));
});

// 10. Автоматическая корректировка дат в JavaScript
lesson('10. Автоматическая корректировка дат в JavaScript');
// Задание 1
task('auto-adjustment', 1, function (box) {
	let date = new Date(2018, 1, 35);
	console.log(date.toDateString());
});

// Задание 2
task('auto-adjustment', 2, function (box) {
	let date = new Date(2018, 15, 1);
	console.log(date.toDateString());
});

// Задание 3
task('auto-adjustment', 3, function (box) {
	let date = new Date(2018, 3, 31);
	console.log(date.toDateString());
});

// Задание 4
task('auto-adjustment', 4, function (box) {
	let date = new Date(2018, 1, 31);
	console.log(date.toDateString());
});

// Задание 5
task('auto-adjustment', 5, function (box) {
	let date = new Date(2018, 12, 33);
	console.log(date.toDateString());
});

// Задание 6
task('auto-adjustment', 6, function (box) {
	let date = new Date(2018, 33, 33);
	console.log(date.toDateString());
});

// Задание 7
task('auto-adjustment', 7, function (box) {
	let date = new Date(2018, 5, 0);
	console.log(date.toDateString());
});

// Задание 8
task('auto-adjustment', 8, function (box) {
	let date = new Date(2018, 0, 0);
	console.log(date.toDateString());
});

// Задание 9
task('auto-adjustment', 9, function (box) {
	let date = new Date(2018, -12, -33);
	console.log(date.toDateString());
});

// Задание 10
task('auto-adjustment', 10, function (box) {
	let date = new Date(2018, 0, 1, 23, 0, 60);
	console.log(date.toString());
});

// Задание 11
task('auto-adjustment', 11, function (box) {
	let date = new Date(2018, 0, 1, 23, 60, 0);
	console.log(date.toString());
});

// Задание 12
task('auto-adjustment', 12, function (box) {
	let date = new Date(2018, 0, 1, 100, 100, 100);
	console.log(date.toString());
});

// 11. Нахождение последнего дня месяца в JavaScript
lesson('11. Нахождение последнего дня месяца в JavaScript');
// Задание 1
task('month-last-day', 1, function (box) {
	function getLastDay(month, year) {
		return new Date(year, month, 0).getDate();
	}
	console.log(getLastDay(3, 2020));
	console.log(getLastDay(2, 2020));
	console.log(getLastDay(2, 2021));
});

// Задание 2
task('month-last-day', 2, function (box) {
	let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
	            'четверг', 'пятница', 'суббота'];
	let date = new Date(2025, 5, 0);
	console.log(date.getDate() + ' мая 2025 — ' + days[date.getDay()]);
});

// 12. Определение високосного года в JavaScript
lesson('12. Определение високосного года в JavaScript');
// Задание 1
task('leap-year', 1, function (box) {
	function isLeap(year) {
		return new Date(year, 1, 29).getDate() === 29;
	}
	console.log(isLeap(2024));
	console.log(isLeap(2023));
	console.log(isLeap(2000));
	console.log(isLeap(1900));
});

// 13. Проверка корректности даты в JavaScript
lesson('13. Проверка корректности даты в JavaScript');
// Задание 1
task('correctness', 1, function (box) {
	function checkDate(year, month, day) {
		let date = new Date(year, month, day);
		return date.getFullYear() === year
		    && date.getMonth() === month
		    && date.getDate() === day;
	}
	console.log(checkDate(2025, 0, 31));
	console.log(checkDate(2025, 0, 32));
});

// 14. Получение дня текущего года в JavaScript
lesson('14. Получение дня текущего года в JavaScript');
// Задание 1
task('moments-day-current-year', 1, function (box) {
	let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
	            'четверг', 'пятница', 'суббота'];
	let year = new Date().getFullYear();
	let date = new Date(year, 11, 31);
	console.log(days[date.getDay()]);
});

// 15. День следующего или предыдущего месяца
lesson('15. День следующего или предыдущего месяца');
// Задание 1
task('moments-day-current-month', 1, function (box) {
	let date = new Date(2025, -1, 15);
	console.log(date.toDateString());
	console.log('Проблемы нет: месяц -1 стал декабрём прошлого года');
});

// Задание 2
task('moments-day-current-month', 2, function (box) {
	let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
	            'четверг', 'пятница', 'суббота'];
	let now = new Date();
	let date = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
	console.log(date.toDateString() + ' — ' + days[date.getDay()]);
});

// 16. День следующего или предыдущего года
lesson('16. День следующего или предыдущего года');
// Задание 1
task('moments-day-sibling-year', 1, function (box) {
	let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
	            'четверг', 'пятница', 'суббота'];
	let year = new Date().getFullYear() + 1;
	let date = new Date(year, 11, 31);
	console.log(days[date.getDay()]);
});

// Задание 2
task('moments-day-sibling-year', 2, function (box) {
	let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
	            'четверг', 'пятница', 'суббота'];
	let now = new Date();
	let date = new Date(now.getFullYear() + 1, now.getMonth(), now.getDate());
	console.log(date.toDateString() + ' — ' + days[date.getDay()]);
});

// Задание 3
task('moments-day-sibling-year', 3, function (box) {
	let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
	            'четверг', 'пятница', 'суббота'];
	let now = new Date();
	let date = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
	console.log(date.toDateString() + ' — ' + days[date.getDay()]);
});

// 17. Разность моментов
lesson('17. Разность моментов');
// Задание 1
task('moments-difference-points', 1, function (box) {
	let year = new Date().getFullYear();
	let date1 = new Date(year, 0, 1);
	let date2 = new Date(year, 8, 10);
	console.log(Math.round((date2 - date1) / (1000 * 60 * 60 * 24)) + ' дней');
});

// Задание 2
task('moments-difference-points', 2, function (box) {
	let now = new Date();
	let date1 = new Date(now.getFullYear(), now.getMonth(), 20);
	let date2 = new Date(now.getFullYear(), now.getMonth() + 1, 10);
	console.log(Math.round((date2 - date1) / (1000 * 60 * 60 * 24)) + ' дней');
});

// 18. Момент времени дня
lesson('18. Момент времени дня');
// Задание 1
task('moments-points-day', 1, function (box) {
	let now = new Date();
	let noon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 12, 0, 0);
	console.log(Math.floor((now - noon) / (1000 * 60 * 60)) + ' часов');
});

// 19. Начало дня в JavaScript
lesson('19. Начало дня в JavaScript');
// Задание 1
task('moments-day-beginning', 1, function (box) {
	let now = new Date();
	let start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	console.log(Math.floor((now - start) / (1000 * 60 * 60)) + ' часов прошло');
});

// 20. Конец дня в JavaScript
lesson('20. Конец дня в JavaScript');
// Задание 1
task('moments-day-end', 1, function (box) {
	let now = new Date();
	let end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
	console.log(Math.floor((end - now) / (1000 * 60 * 60)) + ' часов осталось');
});

// 21. Циклическая проверка моментов времени в JavaScript
lesson('21. Циклическая проверка моментов времени в JavaScript');
// Задание 1
task('moments-loop-check', 1, function (box) {
	let current = new Date().getFullYear();
	let count = 0;
	for (let year = 2000; year <= current; year++) {
		let day = new Date(year, 0, 1).getDay();
		if (day === 0 || day === 6) {
			count++;
		}
	}
	console.log('1 января попадало на выходной ' + count + ' раз');
});

// 22. Практика на получение моментов времени в JavaScript
lesson('22. Практика на получение моментов времени в JavaScript');
// Задание 1
task('moments-practucum', 1, function (box) {
	let now = new Date();
	let start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	console.log(Math.floor((now - start) / 1000) + ' секунд');
});

// Задание 2
task('moments-practucum', 2, function (box) {
	let now = new Date();
	let end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
	console.log(Math.floor((end - now) / 1000) + ' секунд');
});

// Задание 3
task('moments-practucum', 3, function (box) {
	let now = new Date();
	let newYear = new Date(now.getFullYear() + 1, 0, 1);
	console.log(Math.ceil((newYear - now) / (1000 * 60 * 60 * 24)) + ' дней');
});

// Задание 4
task('moments-practucum', 4, function (box) {
	let year = new Date().getFullYear();
	let count = 0;
	for (let month = 0; month < 12; month++) {
		if (new Date(year, month, 13).getDay() === 5) {
			count++;
		}
	}
	console.log('Пятниц 13-е в ' + year + ' году: ' + count);
});

// Задание 5
task('moments-practucum', 5, function (box) {
	let now = new Date();
	let date = new Date(now.getFullYear(), now.getMonth() - 3, 1);
	console.log(date.getFullYear());
});

// Задание 6
task('moments-practucum', 6, function (box) {
	let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
	            'четверг', 'пятница', 'суббота'];
	let now = new Date();
	let last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
	console.log(last.getDate() + ' число — ' + days[last.getDay()]);
});

// Задание 7
task('moments-practucum', 7, function (box) {
	let year = new Date().getFullYear();
	let leap = new Date(year, 1, 29).getDate() === 29;
	console.log(year + ' год високосный: ' + leap);
});

// Задание 8
task('moments-practucum', 8, function (box) {
	function isLeap(year) {
		return new Date(year, 1, 29).getDate() === 29;
	}
	let year = new Date().getFullYear() - 1;
	while (!isLeap(year)) {
		year--;
	}
	console.log('Предыдущий високосный год: ' + year);
});

// Задание 9
task('moments-practucum', 9, function (box) {
	function isLeap(year) {
		return new Date(year, 1, 29).getDate() === 29;
	}
	let year = new Date().getFullYear() + 1;
	while (!isLeap(year)) {
		year++;
	}
	console.log('Следующий високосный год: ' + year);
});

// 23. Строковое сравнение дат на JavaScript
lesson('23. Строковое сравнение дат на JavaScript');
// Задание 1
task('string-comparison', 1, function (box) {
	let date1 = '2020-11-30';
	let date2 = '2020-12-01';
	if (date1 > date2) {
		console.log(date1 + ' больше');
	} else if (date1 < date2) {
		console.log(date2 + ' больше');
	} else {
		console.log('Даты равны');
	}
});

// 24. Сравнение даты без года в JavaScript
lesson('24. Сравнение даты без года в JavaScript');
// Задание 1
task('comparison-without-year', 1, function (box) {
	let date1 = '09-21';
	let date2 = '09-23';
	if (date1 > date2) {
		console.log(date1 + ' больше');
	} else if (date1 < date2) {
		console.log(date2 + ' больше');
	} else {
		console.log('Даты равны');
	}
});

// 25. Попадание даты в промежуток
lesson('25. Попадание даты в промежуток');
// Задание 1
task('interval-hitting', 1, function (box) {
	function getZodiac(date) {
		let signs = [
			['01-20', 'Водолей'], ['02-19', 'Рыбы'],   ['03-21', 'Овен'],
			['04-20', 'Телец'],   ['05-21', 'Близнецы'], ['06-21', 'Рак'],
			['07-23', 'Лев'],     ['08-23', 'Дева'],   ['09-23', 'Весы'],
			['10-23', 'Скорпион'], ['11-22', 'Стрелец'], ['12-22', 'Козерог'],
		];
		for (let i = signs.length - 1; i >= 0; i--) {
			if (date >= signs[i][0]) {
				return signs[i][1];
			}
		}
		return 'Козерог';
	}
	console.log('03-21 — ' + getZodiac('03-21'));
	console.log('01-10 — ' + getZodiac('01-10'));
	console.log('09-21 — ' + getZodiac('09-21'));
});

// 26. Сравнение объектов с датами в JavaScript
lesson('26. Сравнение объектов с датами в JavaScript');
// Задание 1
task('objects-comparing', 1, function (box) {
	let now = new Date();
	let noon = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
	if (now > noon) {
		console.log('Полдень уже был');
	} else {
		console.log('Полдень ещё не наступил');
	}
});

// Задание 2
task('objects-comparing', 2, function (box) {
	let now = new Date();
	let middle = new Date(now.getFullYear(), now.getMonth(), 15);
	if (now > middle) {
		console.log('Половина месяца прошла');
	} else {
		console.log('Половина месяца ещё не прошла');
	}
});
