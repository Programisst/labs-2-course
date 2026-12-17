// Лабораторная работа 4. Условия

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

// 1. Операторы больше и меньше в JavaScript
lesson('1. Операторы больше и меньше в JavaScript');
// Задание 1
task('less-more-operators', 1, function (box) {
	let test = 15;
	if (test > 10) {
		console.log('test больше 10');
	} else {
		console.log('test не больше 10');
	}
});

// Задание 2
task('less-more-operators', 2, function (box) {
	let test = 5;
	if (test < 10) {
		console.log('test меньше 10');
	} else {
		console.log('test не меньше 10');
	}
});

// Задание 3
task('less-more-operators', 3, function (box) {
	let test = 10;
	if (test >= 10) {
		console.log('test больше или равна 10');
	} else {
		console.log('test меньше 10');
	}
});

// Задание 4
task('less-more-operators', 4, function (box) {
	let test = 10;
	if (test <= 10) {
		console.log('test меньше или равна 10');
	} else {
		console.log('test больше 10');
	}
});

// 2. Проверка на равенство в JavaScript
lesson('2. Проверка на равенство в JavaScript');
// Задание 1
task('equality-checking', 1, function (box) {
	let test = 10;
	if (test == 10) {
		console.log('test равна 10');
	} else {
		console.log('test не равна 10');
	}
});

// 3. Проверка на неравенство в JavaScript
lesson('3. Проверка на неравенство в JavaScript');
// Задание 1
task('inequality-checking', 1, function (box) {
	let test = 5;
	if (test != 10) {
		console.log('test не равна 10');
	} else {
		console.log('test равна 10');
	}
});

// 4. Сравнение переменных в JavaScript
lesson('4. Сравнение переменных в JavaScript');
// Задание 1
task('variables-comparison', 1, function (box) {
	let test1 = 10;
	let test2 = 20;
	if (test1 > test2) {
		console.log('test1 больше');
	} else {
		console.log('test2 больше');
	}
});

// Задание 2
task('variables-comparison', 2, function (box) {
	let test1 = 10;
	let test2 = 10;
	if (test1 == test2) {
		console.log('Значения равны');
	} else {
		console.log('Значения не равны');
	}
});

// 5. Равенство строк в JavaScript
lesson('5. Равенство строк в JavaScript');
// Задание 1
task('strings-equality', 1, function (box) {
	let test1 = 'abc';
	let test2 = 'abc';
	if (test1 == test2) {
		console.log('Строки равны');
	} else {
		console.log('Строки не равны');
	}
});

// 6. Равенство строк и чисел в JavaScript
lesson('6. Равенство строк и чисел в JavaScript');
// Задание 1
task('strings-numbers-equality', 1, function (box) {
	let test1 = '123';
	let test2 = 123;
	if (test1 == test2) {
		console.log('Значения равны');
	} else {
		console.log('Значения не равны');
	}
});

// 7. Равенство по значению и типу в JavaScript
lesson('7. Равенство по значению и типу в JavaScript');
// Задание 1
task('values-types-equality', 1, function (box) {
	let test1 = '3';
	let test2 = '3';
	if (test1 == test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 2
task('values-types-equality', 2, function (box) {
	let test1 = '3';
	let test2 = '3';
	if (test1 === test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 3
task('values-types-equality', 3, function (box) {
	let test1 = 3;
	let test2 = '3';
	if (test1 == test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 4
task('values-types-equality', 4, function (box) {
	let test1 = 3;
	let test2 = '3';
	if (test1 === test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 5
task('values-types-equality', 5, function (box) {
	let test1 = 3;
	let test2 = 3;
	if (test1 === test2) { console.log('+++'); } else { console.log('---'); }
});

// 8. Неравенство по значению и типу в JavaScript
lesson('8. Неравенство по значению и типу в JavaScript');
// Задание 1
task('values-types-inequality', 1, function (box) {
	let test1 = '3';
	let test2 = '3';
	if (test1 != test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 2
task('values-types-inequality', 2, function (box) {
	let test1 = '3';
	let test2 = '3';
	if (test1 !== test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 3
task('values-types-inequality', 3, function (box) {
	let test1 = 3;
	let test2 = '3';
	if (test1 != test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 4
task('values-types-inequality', 4, function (box) {
	let test1 = 3;
	let test2 = '3';
	if (test1 !== test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 5
task('values-types-inequality', 5, function (box) {
	let test1 = 3;
	let test2 = 2;
	if (test1 !== test2) { console.log('+++'); } else { console.log('---'); }
});

// 9. Логическое И в JavaScript
lesson('9. Логическое И в JavaScript');
// Задание 1
task('logical-and', 1, function (box) {
	let num = 3;
	if (num > 0 && num < 5) {
		console.log('num больше нуля и меньше 5');
	} else {
		console.log('Условие не выполнено');
	}
});

// Задание 2
task('logical-and', 2, function (box) {
	let num = 15;
	if (num >= 10 && num <= 20) {
		console.log('num в промежутке от 10 до 20');
	} else {
		console.log('num вне промежутка');
	}
});

// Задание 3
task('logical-and', 3, function (box) {
	let num1 = 1;
	let num2 = 3;
	if (num1 <= 1 && num2 >= 3) {
		console.log('Оба условия выполнены');
	} else {
		console.log('Условие не выполнено');
	}
});

// 10. Логическое ИЛИ в JavaScript
lesson('10. Логическое ИЛИ в JavaScript');
// Задание 1
task('logical-or', 1, function (box) {
	let num1 = -10;
	let num2 = -10;
	if (num1 >= 0 || num2 >= 0) { console.log('+++'); } else { console.log('---'); }
});

// Задание 2
task('logical-or', 2, function (box) {
	let num1 = 0;
	let num2 = 0;
	if (num1 >= 0 || num2 >= 0) { console.log('+++'); } else { console.log('---'); }
});

// Задание 3
task('logical-or', 3, function (box) {
	let num1 = 0;
	let num2 = 5;
	if (num1 >= 0 || num2 >= 0) { console.log('+++'); } else { console.log('---'); }
});

// Задание 4
task('logical-or', 4, function (box) {
	let num1 = 5;
	let num2 = 5;
	if (num1 >= 0 || num2 >= 0) { console.log('+++'); } else { console.log('---'); }
});

// Задание 5
task('logical-or', 5, function (box) {
	let num1 = -5;
	let num2 = 15;
	if (num1 >= 0 || num2 >= 0) { console.log('+++'); } else { console.log('---'); }
});

// Задание 6
task('logical-or', 6, function (box) {
	let num = 1;
	if (num == 0 || num == 1) { console.log('+++'); } else { console.log('---'); }
});

// Задание 7
task('logical-or', 7, function (box) {
	let num = 2;
	if (num == 0 || num == 1) { console.log('+++'); } else { console.log('---'); }
});

// Задание 8
task('logical-or', 8, function (box) {
	let num = 2;
	if (num == 0 || num == 1 || num == 2) { console.log('+++'); } else { console.log('---'); }
});

// 11. Приоритет логических операторов в JavaScript
lesson('11. Приоритет логических операторов в JavaScript');
// Задание 1
task('logical-operators-priority', 1, function (box) {
	let num = 3;
	if (num == 0 || num > 1 && num < 5) { console.log('+++'); } else { console.log('---'); }
	console.log('Порядок: сначала И, потом ИЛИ');
});

// 12. Группировка условий в JavaScript
lesson('12. Группировка условий в JavaScript');
// Задание 1
task('conditions-grouping', 1, function (box) {
	let num = 3;
	if ((num > 5 && num < 10) || num == 20) { console.log('+++'); } else { console.log('---'); }
});

// Задание 2
task('conditions-grouping', 2, function (box) {
	let num = 3;
	if (num > 5 || (num > 0 && num < 3)) { console.log('+++'); } else { console.log('---'); }
});

// Задание 3
task('conditions-grouping', 3, function (box) {
	let num = 3;
	if (num == 9 || (num > 10 && num < 20) || (num > 20 && num < 30)) { console.log('+++'); } else { console.log('---'); }
});

// 13. Инвертирование логических выражений в JavaScript
lesson('13. Инвертирование логических выражений в JavaScript');
// Задание 1
task('logical-statements-inverting', 1, function (box) {
	let num1 = -5;
	let num2 = 20;
	if (!(num1 >= 0 || num2 <= 10)) { console.log('+++'); } else { console.log('---'); }
	console.log('Инвертированный вид: num1 < 0 && num2 > 10');
});

// 14. Условия с булевыми значениями в JavaScript
lesson('14. Условия с булевыми значениями в JavaScript');
// Задание 1
task('boolean-values-conditions', 1, function (box) {
	let test = true;
	if (test == true) {
		console.log('test равна true');
	} else {
		console.log('test не равна true');
	}
});

// Задание 2
task('boolean-values-conditions', 2, function (box) {
	let test = false;
	if (test == false) {
		console.log('test равна false');
	} else {
		console.log('test не равна false');
	}
});

// 15. Сравнение значений с булевым типом в JavaScript
lesson('15. Сравнение значений с булевым типом в JavaScript');
// Задание 1
task('comparison-with-boolean', 1, function (box) {
	console.log("пустая строка ''");
	console.log('число 0');
	console.log('null');
	console.log('undefined');
	console.log('NaN');
	console.log('');
	console.log('Всё остальное даёт true');
});

// Задание 2
task('comparison-with-boolean', 2, function (box) {
	let test = 1;
	if (test == true) { console.log('+++'); } else { console.log('---'); }
});

// Задание 3
task('comparison-with-boolean', 3, function (box) {
	let test = 0;
	if (test == true) { console.log('+++'); } else { console.log('---'); }
});

// Задание 4
task('comparison-with-boolean', 4, function (box) {
	let test = 1;
	if (test == false) { console.log('+++'); } else { console.log('---'); }
});

// Задание 5
task('comparison-with-boolean', 5, function (box) {
	let test = 1;
	if (test != true) { console.log('+++'); } else { console.log('---'); }
});

// Задание 6
task('comparison-with-boolean', 6, function (box) {
	let test = '';
	if (test == false) { console.log('+++'); } else { console.log('---'); }
});

// Задание 7
task('comparison-with-boolean', 7, function (box) {
	let test;
	if (test == true) { console.log('+++'); } else { console.log('---'); }
});

// Задание 8
task('comparison-with-boolean', 8, function (box) {
	let test = 3 * 'a';
	if (test == true) { console.log('+++'); } else { console.log('---'); }
});

// 16. Сокращенная форма проверки на истину в JavaScript
lesson('16. Сокращенная форма проверки на истину в JavaScript');
// Задание 1
task('shorthand-true-checking', 1, function (box) {
	let test = true;
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// 17. Сокращенная форма проверки на ложь в JavaScript
lesson('17. Сокращенная форма проверки на ложь в JavaScript');
// Задание 1
task('shorthand-false-checking', 1, function (box) {
	let test = true;
	if (!test) { console.log('+++'); } else { console.log('---'); }
});

// Задание 2
task('shorthand-false-checking', 2, function (box) {
	let test = true;
	if (!test) { console.log('+++'); } else { console.log('---'); }
});

// Задание 3
task('shorthand-false-checking', 3, function (box) {
	let test = true;
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// 18. Общая сокращенная форма проверки в JavaScript
lesson('18. Общая сокращенная форма проверки в JavaScript');
// Задание 1
task('shorthand-checking', 1, function (box) {
	let test = 3;
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// Задание 2
task('shorthand-checking', 2, function (box) {
	let test = 'abc';
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// Задание 3
task('shorthand-checking', 3, function (box) {
	let test = '';
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// Задание 4
task('shorthand-checking', 4, function (box) {
	let test = 3 * 'abc';
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// Задание 5
task('shorthand-checking', 5, function (box) {
	let test = null;
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// Задание 6
task('shorthand-checking', 6, function (box) {
	let test = false;
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// Задание 7
task('shorthand-checking', 7, function (box) {
	let test;
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// Задание 8
task('shorthand-checking', 8, function (box) {
	let test = 0;
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// Задание 9
task('shorthand-checking', 9, function (box) {
	let test = '0';
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// Задание 10
task('shorthand-checking', 10, function (box) {
	let test = -1;
	if (test) { console.log('+++'); } else { console.log('---'); }
});

// 19. Сложные условия в сокращенной форме в JavaScript
lesson('19. Сложные условия в сокращенной форме в JavaScript');
// Задание 1
task('shorthand-compound-statements', 1, function (box) {
	let test1 = true;
	let test2 = true;
	if (test1 && test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 2
task('shorthand-compound-statements', 2, function (box) {
	let test1 = true;
	let test2 = true;
	if (test1 && !test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 3
task('shorthand-compound-statements', 3, function (box) {
	let test1 = true;
	let test2 = true;
	if (!test1 && !test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 4
task('shorthand-compound-statements', 4, function (box) {
	let test1 = true;
	let test2 = true;
	if (test1 && test2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 5
task('shorthand-compound-statements', 5, function (box) {
	let test1 = true;
	let test2 = true;
	let test3 = true;
	if (test1 && test2 && test3) { console.log('+++'); } else { console.log('---'); }
});

// Задание 6
task('shorthand-compound-statements', 6, function (box) {
	let test1 = true;
	let test2 = true;
	let test3 = true;
	if (test1 || test2 && test3) { console.log('+++'); } else { console.log('---'); }
});

// Задание 7
task('shorthand-compound-statements', 7, function (box) {
	let test1 = true;
	let test2 = true;
	let test3 = true;
	if (test1 || !test2 && !test3) { console.log('+++'); } else { console.log('---'); }
});

// 20. Необязательность конструкции else в JavaScript
lesson('20. Необязательность конструкции else в JavaScript');
// Задание 1
task('else-optionality', 1, function (box) {
	let test = 10;
	if (test == 10) {
		console.log('yes');
	}
});

// 21. Необязательность фигурных скобок в JavaScript
lesson('21. Необязательность фигурных скобок в JavaScript');
// Задание 1
task('braces-optionality', 1, function (box) {
	let test = 5;
	if (test > 0) console.log('+++');
	else console.log('---');
});

// Задание 2
task('braces-optionality', 2, function (box) {
	let test = 5;
	if (test > 0) console.log('+++');
});

// 22. Конструкция else if в JavaScript
lesson('22. Конструкция else if в JavaScript');
// Задание 1
task('else-if', 1, function (box) {
	let day = 15;
	if (day <= 10) {
		console.log('Первая декада');
	} else if (day <= 20) {
		console.log('Вторая декада');
	} else {
		console.log('Третья декада');
	}
});

// Задание 2
task('else-if', 2, function (box) {
	let day = 15;
	if (day < 1 || day > 31) {
		console.log('Ошибка: день должен быть от 1 до 31');
	} else if (day <= 10) {
		console.log('Первая декада');
	} else if (day <= 20) {
		console.log('Вторая декада');
	} else {
		console.log('Третья декада');
	}
});

// 23. Вложенные конструкции if-else в JavaScript
lesson('23. Вложенные конструкции if-else в JavaScript');
// Задание 1
task('nested-if-else', 1, function (box) {
	let num = 45;
	if (num >= 10 && num <= 99) {
		let str = String(num);
		let sum = +str[0] + +str[1];
		console.log('Сумма цифр: ' + sum);
		if (sum <= 9) {
			console.log('Сумма цифр однозначна');
		} else {
			console.log('Сумма цифр двузначна');
		}
	} else {
		console.log('Число не попадает в диапазон от 10 до 99');
	}
});

// 24. Конструкция switch-case в JavaScript
lesson('24. Конструкция switch-case в JavaScript');
// Задание 1
task('switch-case', 1, function (box) {
	let lang = 'ru';
	switch (lang) {
		case 'ru':
			console.log('rus');
			break;
		case 'en':
			console.log('eng');
			break;
		case 'de':
			console.log('deu');
			break;
		default:
			console.log('language not supported');
	}
});

// 25. Тернарный оператор в JavaScript
lesson('25. Тернарный оператор в JavaScript');
// Задание 1
task('ternary-operator', 1, function (box) {
	let num = 1;
	let res = num >= 0 ? '1' : '2';
	console.log(res);
});

// 26. Логические операции в JavaScript
lesson('26. Логические операции в JavaScript');
// Задание 1
task('logical-operations', 1, function (box) {
	let a = 2 * (3 - 1);
	let b = 6 - 2;
	if (a == b) {
		console.log('Значения равны');
	} else {
		console.log('Значения не равны');
	}
});

// Задание 2
task('logical-operations', 2, function (box) {
	let a = 5 * (7 - 4);
	let b = 1 + 2 + 7;
	if (a > b) {
		console.log('a больше b');
	} else {
		console.log('a не больше b');
	}
});

// Задание 3
task('logical-operations', 3, function (box) {
	let a = 2 ** 4;
	let b = 4 ** 2;
	if (a != b) {
		console.log('Значения разные');
	} else {
		console.log('Значения одинаковые');
	}
});

// 27. Функция confirm в JavaScript
lesson('27. Функция confirm в JavaScript');
// Задание 1
(function () {
	let box = getBox('confirm-1');
	document.getElementById('confirm-btn1').onclick = function () {
		box.innerHTML = '';
		let adult = confirm('Вам уже есть 18 лет?');
		if (adult) {
			console.log('Сообщение для взрослых');
		} else {
			console.log('Доступ запрещён');
		}
	};
})();

// 28. Область видимости переменных в if-else в JavaScript
lesson('28. Область видимости переменных в if-else в JavaScript');
// Задание 1
task('scope', 1, function (box) {
	let age = 17;
	let adult;
	if (age >= 18) {
		adult = true;
	} else {
		adult = false;
	}
	console.log(adult);
});

// 29. Нюансы области видимости переменных в конструкциях if-else в JavaScript
lesson('29. Нюансы области видимости переменных в конструкциях if-else в JavaScript');
// Задание 1
task('scope-nuances', 1, function (box) {
	let age = 17;
	let adult;
	if (age >= 18) {
		adult = true;
	} else {
		adult = false;
	}
	console.log(adult);
});

// Задание 2
task('scope-nuances', 2, function (box) {
	let age = 17;
	let adult;
	if (age >= 18) {
		adult = true;
	} else {
		adult = false;
	}
	console.log(adult);
});

// Задание 3
task('scope-nuances', 3, function (box) {
	let age = 17;
	let res;
	if (age >= 18) {
		if (age <= 23) {
			res = 'от 18 до 23';
		} else {
			res = 'больше 23';
		}
	} else {
		res = 'меньше 18';
	}
	console.log(res);
});

// Задание 4
task('scope-nuances', 4, function (box) {
	let age = 19;
	let res;
	if (age >= 18) {
		if (age <= 23) {
			res = 'от 18 до 23';
		} else {
			res = 'больше 23';
		}
	} else {
		res = 'меньше 18';
	}
	console.log(res);
});

// 30. Проверка частей часа через if-else в JavaScript
lesson('30. Проверка частей часа через if-else в JavaScript');
// Задание 1
task('examples-hours-parts', 1, function (box) {
	let minutes = 35;
	if (minutes < 20) {
		console.log('Первая треть часа');
	} else if (minutes < 40) {
		console.log('Вторая треть часа');
	} else {
		console.log('Третья треть часа');
	}
});

// 31. Проверка длины строк и массивов в JavaScript
lesson('31. Проверка длины строк и массивов в JavaScript');
// Задание 1
task('examples-strings-arrays-length', 1, function (box) {
	let arr = [1, 2, 3];
	if (arr.length === 3) {
		console.log('Сумма элементов: ' + (arr[0] + arr[1] + arr[2]));
	} else {
		console.log('В массиве не 3 элемента');
	}
});

// 32. Проверка символов строки в JavaScript
lesson('32. Проверка символов строки в JavaScript');
// Задание 1
task('examples-strings-characters', 1, function (box) {
	let str = 'abcde';
	if (str[0] === 'a') {
		console.log('Строка начинается на a');
	} else {
		console.log('Строка начинается на другой символ');
	}
});

// Задание 2
task('examples-strings-characters', 2, function (box) {
	let str = 'abcdx';
	if (str[str.length - 1] === 'x') {
		console.log('Строка заканчивается на x');
	} else {
		console.log('Строка заканчивается на другой символ');
	}
});

// Задание 3
task('examples-strings-characters', 3, function (box) {
	let str = 'bcde';
	if (str[0] === 'a' || str[0] === 'b') {
		console.log('Строка начинается на a или b');
	} else {
		console.log('Строка начинается на другой символ');
	}
});

// 33. Проверка цифр числа в JavaScript
lesson('33. Проверка цифр числа в JavaScript');
// Задание 1
task('examples-numbers-digits', 1, function (box) {
	let num = 120;
	let str = String(num);
	if (str[str.length - 1] === '0') {
		console.log('Последняя цифра — ноль');
	} else {
		console.log('Последняя цифра не ноль');
	}
});

// Задание 2
task('examples-numbers-digits', 2, function (box) {
	let num = 1234;
	let str = String(num);
	let last = str[str.length - 1];
	if (last === '0' || last === '2' || last === '4' || last === '6' || last === '8') {
		console.log('Число чётное');
	} else {
		console.log('Число нечётное');
	}
});

// 34. Проверка остатка от деления в JavaScript
lesson('34. Проверка остатка от деления в JavaScript');
// Задание 1
task('examples-division-remainders', 1, function (box) {
	let num = 10;
	if (num % 2 === 0) {
		console.log('Число чётное');
	} else {
		console.log('Число нечётное');
	}
});

// Задание 2
task('examples-division-remainders', 2, function (box) {
	let num = 9;
	if (num % 3 === 0) {
		console.log('Число делится на 3');
	} else {
		console.log('Число не делится на 3');
	}
});

// 35. Поиск ошибок в коде с условиями JavaScript
lesson('35. Поиск ошибок в коде с условиями JavaScript');
// Задание 1
task('mistakes', 1, function (box) {
	let num1 = 1;
	let num2 = 2;
	if (num1 + num2 === 3) { console.log('+++'); } else { console.log('---'); }
});

// Задание 2
task('mistakes', 2, function (box) {
	let num1 = '1';
	let num2 = '2';
	if (Number(num1) + Number(num2) === 3) { console.log('+++'); } else { console.log('---'); }
});

// Задание 3
task('mistakes', 3, function (box) {
	let num1 = '1';
	let num2 = '2';
	if (Number(num1) + Number(num2) === 3) { console.log('+++'); } else { console.log('---'); }
});

// Задание 4
task('mistakes', 4, function (box) {
	let num = 123;
	if (String(num)[0] === '1') { console.log('+++'); } else { console.log('---'); }
});

// Задание 5
task('mistakes', 5, function (box) {
	let num = 123;
	if (String(num)[0] === '1') { console.log('+++'); } else { console.log('---'); }
});

// Задание 6
task('mistakes', 6, function (box) {
	let num = 123;
	if (String(num)[0] === '1') { console.log('+++'); } else { console.log('---'); }
});

// Задание 7
task('mistakes', 7, function (box) {
	let num = 123;
	let first = String(num)[0];
	if (first === '1') { console.log('+++'); } else { console.log('---'); }
});

// Задание 8
task('mistakes', 8, function (box) {
	let num = 12;
	if (String(num).length === 2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 9
task('mistakes', 9, function (box) {
	let num = 12;
	let str = String(num);
	if (str.length === 2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 10
task('mistakes', 10, function (box) {
	let num = 12;
	if (String(num).length === 2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 11
task('mistakes', 11, function (box) {
	let num = 12;
	if (String(num).length === 2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 12
task('mistakes', 12, function (box) {
	let num = 12;
	if (String(num).length === 2) { console.log('+++'); } else { console.log('---'); }
});

// Задание 13
task('mistakes', 13, function (box) {
	let num = '123033';
	let sum1 = +num[0] + +num[1] + +num[2];
	let sum2 = +num[3] + +num[4] + +num[5];
	if (sum1 == sum2) { console.log('+++'); } else { console.log('---'); }
});

// 36. Практика на условия if-else в JavaScript
lesson('36. Практика на условия if-else в JavaScript');
// Задание 1
task('practicum', 1, function (box) {
	let month = 4;
	if (month == 12 || month == 1 || month == 2) {
		console.log('Зима');
	} else if (month >= 3 && month <= 5) {
		console.log('Весна');
	} else if (month >= 6 && month <= 8) {
		console.log('Лето');
	} else {
		console.log('Осень');
	}
});

// Задание 2
task('practicum', 2, function (box) {
	let str = 'abcde';
	if (str[0] === 'a') {
		console.log('Первый символ — буква a');
	} else {
		console.log('Первый символ другой');
	}
});

// Задание 3
task('practicum', 3, function (box) {
	let num = 12345;
	let first = String(num)[0];
	if (first === '1' || first === '2' || first === '3') {
		console.log('Первая цифра — 1, 2 или 3');
	} else {
		console.log('Первая цифра другая');
	}
});

// Задание 4
task('practicum', 4, function (box) {
	let num = 123;
	let str = String(num);
	let sum = +str[0] + +str[1] + +str[2];
	console.log('Сумма цифр: ' + sum);
});

// Задание 5
task('practicum', 5, function (box) {
	let num = 123033;
	let str = String(num);
	let sum1 = +str[0] + +str[1] + +str[2];
	let sum2 = +str[3] + +str[4] + +str[5];
	console.log('Сумма первых трёх: ' + sum1);
	console.log('Сумма вторых трёх: ' + sum2);
	if (sum1 === sum2) {
		console.log('Суммы равны');
	} else {
		console.log('Суммы не равны');
	}
});
