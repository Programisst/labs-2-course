// Лабораторная работа 14. DOM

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

// 1. Основы работы с DOM в JavaScript
lesson('1. Основы работы с DOM в JavaScript');
// Задание 1
task('basis-intro', 1, function (box) {
	console.log('Структура файла создана: разметка, ниже скрипт');
});

// 2. Получение DOM элемента в JavaScript
lesson('2. Получение DOM элемента в JavaScript');
// Задание 1
task('basis-element-getting', 1, function (box) {
	let elem1 = box.querySelector('#elem1');
	let elem2 = box.querySelector('#elem2');
	let elem3 = box.querySelector('#elem3');
	console.log(elem1.textContent);
	console.log(elem2.textContent);
	console.log(elem3.textContent);
});

// 3. Сложные селекторы DOM элемента в JavaScript
lesson('3. Сложные селекторы DOM элемента в JavaScript');
// Задание 1
task('basis-element-getting-advanced-selectors', 1, function (box) {
	let elem = box.querySelector('#block p');
	console.log(elem.textContent);
});

// Задание 2
task('basis-element-getting-advanced-selectors', 2, function (box) {
	let elem = box.querySelector('.block p');
	console.log(elem.textContent);
});

// Задание 3
task('basis-element-getting-advanced-selectors', 3, function (box) {
	let elem = box.querySelector('.www');
	console.log(elem.textContent);
});

// 4. Привязывание обработчиков к элементам в JavaScript
lesson('4. Привязывание обработчиков к элементам в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-events-handlers-binding-1');
	box.querySelector('#button1').onclick = function () {
		console.log(1);
	};
	box.querySelector('#button2').onclick = function () {
		console.log(2);
	};
	box.querySelector('#button3').onclick = function () {
		console.log(3);
	};
})();

// 5. Именованные обработчики событий в JavaScript
lesson('5. Именованные обработчики событий в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-named-event-handlers-1');
	function func1() {
		console.log(1);
	}
	function func2() {
		console.log(2);
	}
	box.querySelector('#button1').onclick = func1;
	box.querySelector('#button2').onclick = func2;
})();

// 6. Один обработчик ко многим элементам в JavaScript
lesson('6. Один обработчик ко многим элементам в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-many-elements-handler-1');
	function func() {
		console.log('message');
	}
	box.querySelector('#elem1').onclick = func;
	box.querySelector('#elem2').onclick = func;
	box.querySelector('#elem3').onclick = func;
	box.querySelector('#elem4').onclick = func;
	box.querySelector('#elem5').onclick = func;
})();

// 7. Несколько обработчиков одного события в JavaScript
lesson('7. Несколько обработчиков одного события в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-several-handlers-1');
	function func1() { console.log('1'); }
	function func2() { console.log('2'); }
	function func3() { console.log('3'); }
	let elem = box.querySelector('#elem');
	elem.addEventListener('click', func1);
	elem.addEventListener('click', func2);
	elem.addEventListener('click', func3);
})();

// 8. Обработчики разных событий в JavaScript
lesson('8. Обработчики разных событий в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-different-events-handlers-1');
	box.querySelector('#btn').ondblclick = function () {
		console.log('Двойной клик');
	};
})();

// Задание 2
(function () {
	let box = getBox('basis-different-events-handlers-2');
	box.querySelector('#btn').onmouseover = function () {
		console.log('Курсор наведён');
	};
})();

// Задание 3
(function () {
	let box = getBox('basis-different-events-handlers-3');
	box.querySelector('#btn').onmouseout = function () {
		console.log('Курсор ушёл');
	};
})();

// Задание 4
(function () {
	let box = getBox('basis-different-events-handlers-4');
	let btn = box.querySelector('#btn');
	btn.onmouseover = function () {
		console.log('Курсор наведён');
	};
	btn.onmouseout = function () {
		console.log('Курсор ушёл');
	};
})();

// 9. Работа с текстом элементов на JavaScript
lesson('9. Работа с текстом элементов на JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-element-text-1');
	box.querySelector('#btn').onclick = function () {
		let elem = box.querySelector('#elem');
		console.log(elem.textContent);
	};
})();

// Задание 2
(function () {
	let box = getBox('basis-element-text-2');
	box.querySelector('#btn').onclick = function () {
		box.querySelector('#elem').textContent = 'Новый текст';
	};
})();

// Задание 3
(function () {
	let box = getBox('basis-element-text-3');
	box.querySelector('#btn').onclick = function () {
		let num1 = Number(box.querySelector('#elem1').textContent);
		let num2 = Number(box.querySelector('#elem2').textContent);
		console.log(num1 + num2);
	};
})();

// Задание 4
(function () {
	let box = getBox('basis-element-text-4');
	box.querySelector('#btn').onclick = function () {
		let num1 = Number(box.querySelector('#elem1').textContent);
		let num2 = Number(box.querySelector('#elem2').textContent);
		let num3 = Number(box.querySelector('#elem3').textContent);
		box.querySelector('#result').textContent = num1 + num2 + num3;
	};
})();

// Задание 5
(function () {
	let box = getBox('basis-element-text-5');
	box.querySelector('#btn').onclick = function () {
		let elem = box.querySelector('#elem');
		elem.textContent = Number(elem.textContent) + 1;
	};
})();

// Задание 6
(function () {
	let box = getBox('basis-element-text-6');
	box.querySelector('#btn').onclick = function () {
		let elem = box.querySelector('#elem');
		elem.textContent = elem.textContent + '!';
	};
})();

// 10. Работа с HTML кодом элементов на JavaScript
lesson('10. Работа с HTML кодом элементов на JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-element-html-1');
	box.querySelector('#btn').onclick = function () {
		console.log(box.querySelector('#elem').innerHTML);
	};
})();

// Задание 2
(function () {
	let box = getBox('basis-element-html-2');
	box.querySelector('#btn').onclick = function () {
		box.querySelector('#elem').innerHTML = '<b>Жирный текст</b>';
	};
})();

// 11. Атрибуты тегов как свойства в JavaScript
lesson('11. Атрибуты тегов как свойства в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-attributes-via-properties-1');
	box.querySelector('#btn').onclick = function () {
		console.log(box.querySelector('#elem').type);
	};
})();

// Задание 2
(function () {
	let box = getBox('basis-attributes-via-properties-2');
	box.querySelector('#btn').onclick = function () {
		let elem = box.querySelector('#elem');
		elem.type = 'submit';
		console.log('Теперь type = ' + elem.type);
	};
})();

// Задание 3
(function () {
	let box = getBox('basis-attributes-via-properties-3');
	box.querySelector('#btn').onclick = function () {
		box.querySelector('#res').textContent = box.querySelector('#link').href;
	};
})();

// Задание 4
(function () {
	let box = getBox('basis-attributes-via-properties-4');
	box.querySelector('#btn').onclick = function () {
		let link = box.querySelector('#link');
		link.textContent = link.textContent + ' (' + link.href + ')';
	};
})();

// Задание 5
(function () {
	let box = getBox('basis-attributes-via-properties-5');
	box.querySelector('#btn').onclick = function () {
		box.querySelector('#res').textContent = box.querySelector('#img').src;
	};
})();

// Задание 6
(function () {
	let box = getBox('basis-attributes-via-properties-6');
	box.querySelector('#btn').onclick = function () {
		box.querySelector('#img').width = 300;
		console.log('Ширина установлена в 300');
	};
})();

// Задание 7
(function () {
	let box = getBox('basis-attributes-via-properties-7');
	box.querySelector('#btn').onclick = function () {
		let img = box.querySelector('#img');
		img.width = img.width * 2;
		console.log('Новая ширина: ' + img.width);
	};
})();

// Задание 8
(function () {
	let box = getBox('basis-attributes-via-properties-8');
	let img = box.querySelector('#img');
	box.querySelector('#b1').onclick = function () {
		img.src = 'img-1.png';
	};
	box.querySelector('#b2').onclick = function () {
		img.src = 'img-2.png';
	};
})();

// 12. Работа с текстовыми полями в JavaScript
lesson('12. Работа с текстовыми полями в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-text-fields-1');
	box.querySelector('#btn').onclick = function () {
		box.querySelector('#inp').value = 'какой-то текст';
	};
})();

// Задание 2
(function () {
	let box = getBox('basis-text-fields-2');
	box.querySelector('#btn').onclick = function () {
		box.querySelector('#res').textContent = box.querySelector('#inp').value;
	};
})();

// Задание 3
(function () {
	let box = getBox('basis-text-fields-3');
	box.querySelector('#btn').onclick = function () {
		let num = Number(box.querySelector('#inp1').value);
		box.querySelector('#inp2').value = num ** 2;
	};
})();

// Задание 4
(function () {
	let box = getBox('basis-text-fields-4');
	box.querySelector('#btn').onclick = function () {
		let inp1 = box.querySelector('#inp1');
		let inp2 = box.querySelector('#inp2');
		let temp = inp1.value;
		inp1.value = inp2.value;
		inp2.value = temp;
	};
})();

// Задание 5
(function () {
	let box = getBox('basis-text-fields-5');
	box.querySelector('#btn').onclick = function () {
		let inputs = box.querySelectorAll('input[type="text"]');
		let sum = 0;
		for (let inp of inputs) {
			sum += Number(inp.value);
		}
		box.querySelector('#res').textContent = sum / inputs.length;
	};
})();

// 13. Фокус текстовых полей в JavaScript
lesson('13. Фокус текстовых полей в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-text-fields-focus-1');
	let inp = box.querySelector('#inp');
	inp.onfocus = function () {
		inp.value = 1;
	};
	inp.onblur = function () {
		inp.value = 2;
	};
	console.log('Щёлкните по полю, затем уберите фокус');
})();

// Задание 2
(function () {
	let box = getBox('basis-text-fields-focus-2');
	let inp = box.querySelector('#inp');
	inp.onblur = function () {
		console.log(Number(inp.value) ** 2);
	};
	console.log('Введите число и уберите фокус');
})();

// Задание 3
(function () {
	let box = getBox('basis-text-fields-focus-3');
	let inp = box.querySelector('#inp');
	inp.onfocus = function () {
		inp.value = '';
	};
	console.log('Щёлкните по полю — текст исчезнет');
})();

// 14. Исключения при работе с атрибутами в JavaScript
lesson('14. Исключения при работе с атрибутами в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-exception-attributes-1');
	box.querySelector('#btn').onclick = function () {
		console.log(box.querySelector('#elem').className);
	};
})();

// Задание 2
(function () {
	let box = getBox('basis-exception-attributes-2');
	box.querySelector('#btn').onclick = function () {
		let elem = box.querySelector('#elem');
		elem.className = 'active';
		console.log('Теперь класс: ' + elem.className);
	};
})();

// Задание 3
(function () {
	let box = getBox('basis-exception-attributes-3');
	box.querySelector('#btn').onclick = function () {
		let elem = box.querySelector('#elem');
		console.log([...elem.classList]);
	};
})();

// 15. Цепочки методов и свойств в JavaScript
lesson('15. Цепочки методов и свойств в JavaScript');
// Задание 1
task('basis-chaining', 1, function (box) {
	console.log(box.querySelector('#image').src);
});

// 16. Преимущества и недостатки цепочек в JavaScript
lesson('16. Преимущества и недостатки цепочек в JavaScript');
// Задание 1
task('basis-chaining-advantages', 1, function (box) {
	let image = box.querySelector('#image');
	console.log(image.src);
	console.log(image.width);
	console.log(image.height);
});

// 17. Объект this в JavaScript
lesson('17. Объект this в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-this-1');
	let inp = box.querySelector('#inp');
	inp.onfocus = function () {
		this.value = 1;
	};
	inp.onblur = function () {
		this.value = 2;
	};
	console.log('Щёлкните по полю, затем уберите фокус');
})();

// Задание 2
(function () {
	let box = getBox('basis-this-2');
	box.querySelector('#btn').onclick = function () {
		this.value = Number(this.value) + 1;
	};
	console.log('Нажимайте на кнопку');
})();

// 18. Преимущество this в JavaScript
lesson('18. Преимущество this в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-this-advantage-1');
	let items = box.querySelectorAll('p');
	for (let item of items) {
		item.onclick = function () {
			this.textContent = this.textContent + '!';
		};
	}
	console.log('Щёлкайте по абзацам');
})();

// Задание 2
(function () {
	let box = getBox('basis-this-advantage-2');
	let inputs = box.querySelectorAll('input');
	for (let inp of inputs) {
		inp.onblur = function () {
			this.value = Number(this.value) ** 2;
		};
	}
	console.log('Щёлкните по полю и уберите фокус');
})();

// 19. Получение группы элементов в JavaScript
lesson('19. Получение группы элементов в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-elements-group-getting-1');
	box.querySelector('#btn').onclick = function () {
		let items = box.querySelectorAll('p');
		for (let item of items) {
			item.textContent = 'text';
		}
	};
})();

// Задание 2
(function () {
	let box = getBox('basis-elements-group-getting-2');
	box.querySelector('#btn').onclick = function () {
		let items = box.querySelectorAll('p');
		for (let i = 0; i < items.length; i++) {
			items[i].textContent = items[i].textContent + ' ' + (i + 1);
		}
	};
})();

// Задание 3
(function () {
	let box = getBox('basis-elements-group-getting-3');
	box.querySelector('#btn').onclick = function () {
		let inputs = box.querySelectorAll('input[type="text"]');
		let sum = 0;
		for (let inp of inputs) {
			sum += Number(inp.value);
		}
		box.querySelector('#res').textContent = sum;
	};
})();

// 20. Добавление обработчиков в цикле в JavaScript
lesson('20. Добавление обработчиков в цикле в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-loop-named-handlers-1');
	function func() {
		this.value = Number(this.value) + 1;
	}
	let inputs = box.querySelectorAll('input');
	for (let inp of inputs) {
		inp.addEventListener('blur', func);
	}
	console.log('Щёлкните по полю и уберите фокус');
})();

// Задание 2
(function () {
	let box = getBox('basis-loop-named-handlers-2');
	function square() {
		this.textContent = Number(this.textContent) ** 2;
	}
	let items = box.querySelectorAll('p');
	for (let item of items) {
		item.addEventListener('click', square);
	}
	console.log('Щёлкайте по абзацам');
})();

// 21. Добавление анонимных обработчиков в цикле в JavaScript
lesson('21. Добавление анонимных обработчиков в цикле в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-loop-anonymous-handlers-1');
	let divs = box.querySelectorAll('div');
	for (let div of divs) {
		div.addEventListener('click', function () {
			this.textContent++;
		});
	}
	console.log('Щёлкайте по дивам — числа будут расти');
})();

// 22. Отвязывание событий в JavaScript
lesson('22. Отвязывание событий в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-handlers-unbinding-1');
	function addHref() {
		let link = box.querySelector('#link');
		link.textContent = link.textContent + ' (' + link.href + ')';
		box.querySelector('#btn').removeEventListener('click', addHref);
	}
	box.querySelector('#btn').addEventListener('click', addHref);
	console.log('Нажмите кнопку — сработает только один раз');
})();

// Задание 2
(function () {
	let box = getBox('basis-handlers-unbinding-2');
	function increase() {
		this.value = Number(this.value) + 1;
		if (Number(this.value) >= 10) {
			this.removeEventListener('click', increase);
			console.log('Обработчик отвязан, кнопка больше не работает');
		}
	}
	box.querySelector('#btn').addEventListener('click', increase);
	console.log('Нажимайте на кнопку');
})();

// 23. Отвязывание обработчиков событий в цикле в JavaScript
lesson('23. Отвязывание обработчиков событий в цикле в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-loop-handlers-unbinding-1');
	function addMark() {
		this.textContent = this.textContent + '!';
		this.removeEventListener('click', addMark);
	}
	let items = box.querySelectorAll('p');
	for (let item of items) {
		item.addEventListener('click', addMark);
	}
	console.log('Щёлкайте по абзацам — каждый сработает один раз');
})();

// 24. Отвязывание анонимных функций в JavaScript
lesson('24. Отвязывание анонимных функций в JavaScript');
// Задание 1
(function () {
	let box = getBox('basis-anonymous-handlers-unbinding-1');
	let items = box.querySelectorAll('li');
	for (let item of items) {
		item.addEventListener('click', function () {
			this.textContent = Number(this.textContent) + 1;
		});
	}
	console.log('Щёлкайте по пунктам списка');
})();

// Задание 2
(function () {
	let box = getBox('basis-anonymous-handlers-unbinding-2');
	let items = box.querySelectorAll('li');
	for (let item of items) {
		item.addEventListener('click', function handler() {
			this.textContent = Number(this.textContent) + 1;
			this.removeEventListener('click', handler);
		});
	}
	console.log('Каждый пункт сработает только один раз');
})();

// Задание 3
(function () {
	let box = getBox('basis-anonymous-handlers-unbinding-3');
	let items = box.querySelectorAll('li');
	for (let item of items) {
		item.addEventListener('click', function handler() {
			let num = Number(this.textContent);
			if (num < 10) {
				this.textContent = num + 1;
			} else {
				this.removeEventListener('click', handler);
			}
		});
	}
	console.log('Числа растут до 10, потом обработчик отвязывается');
})();

// 25. Советы по написанию кода на примере DOM в JavaScript
lesson('25. Советы по написанию кода на примере DOM в JavaScript');
// Задание 1
task('basis-coding', 1, function (box) {
	let items = box.querySelectorAll('li');
	let total = 0;
	for (let item of items) {
		let year = item.textContent;
		let digitsSum = 0;
		for (let digit of year) {
			digitsSum += Number(digit);
		}
		if (digitsSum === 6) {
			console.log('Подходит год: ' + year);
			total += Number(year);
		}
	}
	console.log('Сумма подходящих годов: ' + total);
});

// 26. Поиск ошибок в коде с DOM в JavaScript
lesson('26. Поиск ошибок в коде с DOM в JavaScript');
// Задание 1
task('basis-mistakes', 1, function (box) {
	let elems = box.querySelectorAll('p');
	for (let elem of elems) {
		elem.textContent += '!';
	}
	console.log('Знак добавлен ко всем абзацам');
});

// Задание 2
(function () {
	let box = getBox('basis-mistakes-2');
	let elems = box.querySelectorAll('p');
	for (let elem of elems) {
		elem.addEventListener('click', function () {
			this.textContent = Number(this.textContent) + 1;
		});
	}
	console.log('Щёлкайте по абзацам');
})();

// Задание 3
(function () {
	let box = getBox('basis-mistakes-3');
	let button = box.querySelector('button');
	let elem = box.querySelector('p');
	button.addEventListener('click', function () {
		elem.innerHTML = '<b>' + elem.textContent + '</b>';
	});
})();

// Задание 4
(function () {
	let box = getBox('basis-mistakes-4');
	let button = box.querySelector('button');
	let elems = box.querySelectorAll('p');
	button.addEventListener('click', function () {
		let sum = 0;
		for (let elem of elems) {
			sum += Number(elem.textContent);
		}
		console.log(sum);
	});
})();

// Задание 5
(function () {
	let box = getBox('basis-mistakes-5');
	let elems = box.querySelectorAll('p');
	for (let elem of elems) {
		elem.addEventListener('click', function () {
			this.textContent += '!';
		});
	}
	console.log('Щёлкайте по абзацам');
})();

// Задание 6
(function () {
	let box = getBox('basis-mistakes-6');
	let button = box.querySelector('button');
	let elems = box.querySelectorAll('p');
	button.addEventListener('click', function () {
		for (let elem of elems) {
			elem.style.fontWeight = 'bold';
		}
	});
})();

// Задание 7
(function () {
	let box = getBox('basis-mistakes-7');
	let button = box.querySelector('button');
	let elems = box.querySelectorAll('p');
	button.addEventListener('click', function () {
		let sum = 0;
		for (let elem of elems) {
			sum += Number(elem.textContent);
		}
		console.log(sum);
	});
})();

// Задание 8
(function () {
	let box = getBox('basis-mistakes-8');
	let button = box.querySelector('button');
	let elems = box.querySelectorAll('input');
	button.addEventListener('click', function () {
		let sum = 0;
		for (let elem of elems) {
			sum += Number(elem.value);
		}
		console.log(sum);
	});
})();

// Задание 9
(function () {
	let box = getBox('basis-mistakes-9');
	let btn = box.querySelector('#btn');
	btn.addEventListener('click', function () {
		let n1 = Number(box.querySelector('#inp1').value);
		let n2 = Number(box.querySelector('#inp2').value);
		box.querySelector('#inp3').value = n1 + n2;
	});
})();

// Задание 10
(function () {
	let box = getBox('basis-mistakes-10');
	let btn = box.querySelector('#btn');
	let res = box.querySelector('#res');
	btn.addEventListener('click', function () {
		let n1 = Number(box.querySelector('#inp1').value);
		let n2 = Number(box.querySelector('#inp2').value);
		res.textContent = n1 + n2;
	});
})();

// Задание 11
(function () {
	let box = getBox('basis-mistakes-11');
	let inputs = box.querySelectorAll('input');
	let btn = box.querySelector('#btn');
	btn.addEventListener('click', function () {
		for (let inp of inputs) {
			if (inp.value === inp.dataset.text) {
				console.log(inp.dataset.text + ' — совпадает');
			} else {
				console.log(inp.dataset.text + ' — не совпадает');
			}
		}
	});
})();

// Задание 12
(function () {
	let box = getBox('basis-mistakes-12');
	let inputs = box.querySelectorAll('input');
	let btn = box.querySelector('#btn');
	let arr = ['text1', 'text2', 'text3'];
	btn.addEventListener('click', function () {
		for (let i = 0; i < inputs.length; i++) {
			if (inputs[i].value === arr[i]) {
				console.log(arr[i] + ' — совпадает');
			} else {
				console.log(arr[i] + ' — не совпадает');
			}
		}
	});
})();

// Задание 13
(function () {
	let box = getBox('basis-mistakes-13');
	let inputs = box.querySelectorAll('input');
	let btn = box.querySelector('#btn');
	btn.addEventListener('click', function () {
		let sum = 0;
		for (let inp of inputs) {
			sum += Number(inp.value);
		}
		console.log(sum);
	});
})();

// Задание 14
(function () {
	let box = getBox('basis-mistakes-14');
	let btn = box.querySelector('#btn');
	btn.addEventListener('click', function () {
		let n1 = Number(box.querySelector('#inp1').value);
		let n2 = Number(box.querySelector('#inp2').value);
		box.querySelector('#inp3').value = n1 + n2;
	});
})();

// Задание 15
(function () {
	let box = getBox('basis-mistakes-15');
	let inp = box.querySelector('#inp');
	inp.addEventListener('blur', function () {
		let digits = this.value.split('');
		let sum = 0;
		for (let digit of digits) {
			sum += Number(digit);
		}
		console.log(sum);
	});
	console.log('Введите число и уберите фокус');
})();

// 27. Отработка изученного материала на работу с DOM
lesson('27. Отработка изученного материала на работу с DOM');
// Задание 1
(function () {
	let box = getBox('basis-practicum-1');
	box.querySelector('#inp').onblur = function () {
		box.querySelector('#res').textContent += this.value;
	};
	console.log('Введите текст и уберите фокус');
})();

// Задание 2
(function () {
	let box = getBox('basis-practicum-2');
	box.querySelector('#btn').onclick = function () {
		let sum = 0;
		for (let inp of box.querySelectorAll('input[type="text"]')) {
			sum += Number(inp.value);
		}
		box.querySelector('#res').textContent = sum;
	};
})();

// Задание 3
(function () {
	let box = getBox('basis-practicum-3');
	box.querySelector('#inp').onblur = function () {
		let sum = 0;
		for (let digit of this.value) {
			sum += Number(digit);
		}
		console.log('Сумма цифр: ' + sum);
	};
	console.log('Введите число и уберите фокус');
})();

// Задание 4
(function () {
	let box = getBox('basis-practicum-4');
	box.querySelector('#inp').onblur = function () {
		let nums = this.value.split(',');
		let sum = 0;
		for (let num of nums) {
			sum += Number(num);
		}
		console.log('Среднее арифметическое: ' + (sum / nums.length));
	};
	console.log('Введите числа через запятую и уберите фокус');
})();

// Задание 5
(function () {
	let box = getBox('basis-practicum-5');
	box.querySelector('#inp').onblur = function () {
		let parts = this.value.split(' ');
		box.querySelector('#f').value = parts[0];
		box.querySelector('#i').value = parts[1];
		box.querySelector('#o').value = parts[2];
	};
	console.log('Введите ФИО через пробел и уберите фокус');
})();

// Задание 6
(function () {
	let box = getBox('basis-practicum-6');
	box.querySelector('#inp').onblur = function () {
		let parts = this.value.split(' ');
		for (let i = 0; i < parts.length; i++) {
			parts[i] = parts[i][0].toUpperCase() + parts[i].slice(1);
		}
		this.value = parts.join(' ');
	};
	console.log('Введите ФИО с маленькой буквы и уберите фокус');
})();

// Задание 7
(function () {
	let box = getBox('basis-practicum-7');
	box.querySelector('#inp').onblur = function () {
		let words = this.value.split(' ');
		console.log('Слов: ' + words.length);
	};
	console.log('Введите текст и уберите фокус');
})();

// Задание 8
(function () {
	let box = getBox('basis-practicum-8');
	box.querySelector('#inp').onblur = function () {
		let [day, month, year] = this.value.split('.');
		this.value = year + '-' + month + '-' + day;
	};
	console.log('Введите дату в формате 31.12.2016 и уберите фокус');
})();

// Задание 9
(function () {
	let box = getBox('basis-practicum-9');
	box.querySelector('#btn').onclick = function () {
		let word = box.querySelector('#inp').value;
		let reversed = word.split('').reverse().join('');
		if (word === reversed) {
			console.log('Палиндром');
		} else {
			console.log('Не палиндром');
		}
	};
})();

// Задание 10
(function () {
	let box = getBox('basis-practicum-10');
	box.querySelector('#inp').onblur = function () {
		if (this.value.includes('3')) {
			console.log('Цифра 3 есть');
		} else {
			console.log('Цифры 3 нет');
		}
	};
	console.log('Введите число и уберите фокус');
})();

// Задание 11
(function () {
	let box = getBox('basis-practicum-11');
	box.querySelector('#btn').onclick = function () {
		let items = box.querySelectorAll('#place p');
		for (let i = 0; i < items.length; i++) {
			items[i].textContent = items[i].textContent + ' ' + (i + 1);
		}
	};
})();

// Задание 12
task('basis-practicum', 12, function (box) {
	for (let link of box.querySelectorAll('a')) {
		link.textContent = link.textContent + ' (' + link.href + ')';
	}
	console.log('Адреса добавлены');
});

// Задание 13
task('basis-practicum', 13, function (box) {
	for (let link of box.querySelectorAll('a')) {
		if (link.href.startsWith('http://')) {
			link.textContent = link.textContent + ' \u2192';
		}
	}
	console.log('Стрелки добавлены ссылкам на http://');
});

// Задание 14
(function () {
	let box = getBox('basis-practicum-14');
	for (let p of box.querySelectorAll('#place p')) {
		p.onclick = function () {
			this.textContent = Number(this.textContent) ** 2;
		};
	}
	console.log('Щёлкайте по числам');
})();

// Задание 15
(function () {
	let box = getBox('basis-practicum-15');
	box.querySelector('#inp').onblur = function () {
		let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
		            'четверг', 'пятница', 'суббота'];
		let [day, month, year] = this.value.split('.');
		let date = new Date(year, month - 1, day);
		console.log(days[date.getDay()]);
	};
	console.log('Введите дату в формате 31.12.2016 и уберите фокус');
})();

// Задание 16
(function () {
	let box = getBox('basis-practicum-16');
	let inp = box.querySelector('#inp');
	box.querySelector('#plus').onclick = function () {
		inp.value = Number(inp.value) + 1;
	};
	box.querySelector('#minus').onclick = function () {
		if (Number(inp.value) > 0) {
			inp.value = Number(inp.value) - 1;
		}
	};
})();

// Задание 17
(function () {
	let box = getBox('basis-practicum-17');
	let inp = box.querySelector('#inp');
	inp.value = 0;
	for (let p of box.querySelectorAll('#place p')) {
		p.onclick = function () {
			inp.value = Number(inp.value) + 1;
		};
	}
	console.log('Щёлкайте по абзацам');
})();

// Задание 18
task('basis-practicum', 18, function (box) {
	for (let div of box.querySelectorAll('#place div')) {
		if (div.textContent.length > 10) {
			div.textContent = div.textContent.slice(0, 10) + '...';
		}
	}
	console.log('Длинный текст обрезан');
});

// Задание 19
(function () {
	let box = getBox('basis-practicum-19');
	box.querySelector('#btn').onclick = function () {
		let chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
		let str = '';
		for (let i = 0; i < 8; i++) {
			str += chars[Math.floor(Math.random() * chars.length)];
		}
		box.querySelector('#inp').value = str;
	};
})();

// Задание 20
(function () {
	let box = getBox('basis-practicum-20');
	box.querySelector('#btn').onclick = function () {
		let inp = box.querySelector('#inp');
		let arr = inp.value.split('');
		for (let i = arr.length - 1; i > 0; i--) {
			let j = Math.floor(Math.random() * (i + 1));
			let temp = arr[i];
			arr[i] = arr[j];
			arr[j] = temp;
		}
		inp.value = arr.join('');
	};
})();

// Задание 21
(function () {
	let box = getBox('basis-practicum-21');
	box.querySelector('#btn').onclick = function () {
		let f = Number(box.querySelector('#inp').value);
		box.querySelector('#res').textContent = ((f - 32) * 5 / 9).toFixed(1);
	};
})();

// Задание 22
(function () {
	let box = getBox('basis-practicum-22');
	box.querySelector('#btn').onclick = function () {
		let num = Number(box.querySelector('#inp').value);
		let res = 1;
		for (let i = 1; i <= num; i++) {
			res *= i;
		}
		box.querySelector('#res').textContent = res;
	};
})();

// Задание 23
(function () {
	let box = getBox('basis-practicum-23');
	box.querySelector('#btn').onclick = function () {
		let a = Number(box.querySelector('#a').value);
		let b = Number(box.querySelector('#b').value);
		let c = Number(box.querySelector('#c').value);
		let d = b ** 2 - 4 * a * c;
		let res = box.querySelector('#res');
		if (d > 0) {
			let x1 = (-b + Math.sqrt(d)) / (2 * a);
			let x2 = (-b - Math.sqrt(d)) / (2 * a);
			res.textContent = 'Два корня: ' + x1 + ' и ' + x2;
		} else if (d === 0) {
			res.textContent = 'Один корень: ' + (-b / (2 * a));
		} else {
			res.textContent = 'Корней нет';
		}
	};
})();

// 28. Получение атрибутов в JavaScript
lesson('28. Получение атрибутов в JavaScript');
// Задание 1
task('attributes-getting-method', 1, function (box) {
	let elem = box.querySelector('#elem');
	console.log(elem.getAttribute('value'));
});

// Задание 2
task('attributes-getting-method', 2, function (box) {
	let elem = box.querySelector('#elem');
	console.log(elem.getAttribute('class'));
});

// 29. Установка атрибутов в JavaScript
lesson('29. Установка атрибутов в JavaScript');
// Задание 1
task('attributes-setting-method', 1, function (box) {
	let elem = box.querySelector('#elem');
	elem.setAttribute('value', 'text');
	console.log('Атрибут value: ' + elem.getAttribute('value'));
});

// Задание 2
task('attributes-setting-method', 2, function (box) {
	let elem = box.querySelector('#elem');
	elem.setAttribute('class', 'valid');
	console.log('Атрибут class: ' + elem.getAttribute('class'));
});

// 30. Удаление атрибутов в JavaScript
lesson('30. Удаление атрибутов в JavaScript');
// Задание 1
task('attributes-removing-method', 1, function (box) {
	let elem = box.querySelector('#elem');
	elem.removeAttribute('value');
	console.log('Атрибут value есть: ' + elem.hasAttribute('value'));
});

// 31. Проверка наличия атрибутов в JavaScript
lesson('31. Проверка наличия атрибутов в JavaScript');
// Задание 1
task('attributes-checking-method', 1, function (box) {
	let elem = box.querySelector('#elem');
	console.log(elem.hasAttribute('value'));
	console.log(elem.hasAttribute('class'));
});

// 32. Пользовательские атрибуты в JavaScript
lesson('32. Пользовательские атрибуты в JavaScript');
// Задание 1
(function () {
	let box = getBox('attributes-data-1');
	let elem = box.querySelector('#elem');
	elem.onclick = function () {
		this.textContent = this.textContent + this.dataset.text;
	};
	console.log('Щёлкните по тексту');
})();

// Задание 2
(function () {
	let box = getBox('attributes-data-2');
	let divs = box.querySelectorAll('[data-num]');
	for (let div of divs) {
		div.onclick = function () {
			console.log('Номер: ' + this.dataset.num);
		};
	}
	console.log('Щёлкните по любому диву');
})();

// Задание 3
(function () {
	let box = getBox('attributes-data-3');
	let counter = box.querySelector('#counter');
	let show = box.querySelector('#show');
	counter.dataset.clicks = 0;
	counter.onclick = function () {
		this.dataset.clicks = Number(this.dataset.clicks) + 1;
	};
	show.onclick = function () {
		console.log('Кликов было: ' + counter.dataset.clicks);
	};
})();

// Задание 4
(function () {
	let box = getBox('attributes-data-4');
	let elem = box.querySelector('#elem');
	elem.onblur = function () {
		if (this.value.length !== Number(this.dataset.length)) {
			console.log('Нужно ровно ' + this.dataset.length + ' символов');
		} else {
			console.log('Длина верная');
		}
	};
	console.log('Введите текст и уберите фокус');
})();

// Задание 5
(function () {
	let box = getBox('attributes-data-5');
	let elem = box.querySelector('#elem');
	elem.onblur = function () {
		let len = this.value.length;
		let min = Number(this.dataset.min);
		let max = Number(this.dataset.max);
		if (len < min || len > max) {
			console.log('Нужно от ' + min + ' до ' + max + ' символов');
		} else {
			console.log('Длина подходит');
		}
	};
	console.log('Введите текст и уберите фокус');
})();

// 33. Имена атрибутов с дефисами в JavaScript
lesson('33. Имена атрибутов с дефисами в JavaScript');
// Задание 1
(function () {
	let box = getBox('attributes-data-hyphenated-names-1');
	let elem = box.querySelector('#elem');
	elem.onclick = function () {
		let price = Number(this.dataset.productPrice);
		let amount = Number(this.dataset.productAmount);
		this.textContent = this.textContent + ' — ' + (price * amount);
	};
	console.log('Щёлкните по тексту');
})();

// 34. Обращение к атрибутам через методы в JavaScript
lesson('34. Обращение к атрибутам через методы в JavaScript');
// Задание 1
task('attributes-data-methods', 1, function (box) {
	let items = box.querySelectorAll('p');
	for (let i = 0; i < items.length; i++) {
		items[i].setAttribute('data-num', i + 1);
		items[i].textContent = items[i].textContent
		                     + ' (data-num=' + items[i].getAttribute('data-num') + ')';
	}
});

// 35. Манипулирование массивом CSS классов в JavaScript
lesson('35. Манипулирование массивом CSS классов в JavaScript');
// Задание 1
task('attributes-classes-array', 1, function (box) {
	let elem = box.querySelector('#elem');
	console.log(elem.classList.length);
});

// Задание 2
task('attributes-classes-array', 2, function (box) {
	let elem = box.querySelector('#elem');
	for (let cls of elem.classList) {
		console.log(cls);
	}
});

// 36. Добавление CSS классов в JavaScript
lesson('36. Добавление CSS классов в JavaScript');
// Задание 1
task('attributes-classes-adding', 1, function (box) {
	let elem = box.querySelector('#elem');
	elem.classList.add('xxx');
	console.log(elem.className);
});

// 37. Удаление CSS классов в JavaScript
lesson('37. Удаление CSS классов в JavaScript');
// Задание 1
task('attributes-classes-removing', 1, function (box) {
	let elem = box.querySelector('#elem');
	elem.classList.remove('www');
	elem.classList.remove('zzz');
	console.log(elem.className);
});

// 38. Проверка CSS классов в JavaScript
lesson('38. Проверка CSS классов в JavaScript');
// Задание 1
task('attributes-classes-checking', 1, function (box) {
	let elem = box.querySelector('#elem');
	console.log(elem.classList.contains('ggg'));
	console.log(elem.classList.contains('xxx'));
});

// 39. Чередование CSS классов в JavaScript
lesson('39. Чередование CSS классов в JavaScript');
// Задание 1
(function () {
	let box = getBox('attributes-classes-toggling-1');
	let elem = box.querySelector('#elem');
	elem.onclick = function () {
		this.classList.toggle('www');
		console.log('Класс www есть: ' + this.classList.contains('www'));
	};
	console.log('Щёлкните по тексту несколько раз');
})();

// 40. Стилизация элементов через атрибут style в JavaScript
lesson('40. Стилизация элементов через атрибут style в JavaScript');
// Задание 1
(function () {
	let box = getBox('stylization-style-attribute-1');
	box.querySelector('#btn').onclick = function () {
		let elem = box.querySelector('#elem');
		elem.style.width = '200px';
		elem.style.height = '100px';
		elem.style.border = '2px solid green';
	};
})();

// 41. Стилизация свойств с дефисом в JavaScript
lesson('41. Стилизация свойств с дефисом в JavaScript');
// Задание 1
(function () {
	let box = getBox('stylization-hyphenated-properties-1');
	box.querySelector('#btn').onclick = function () {
		let elem = box.querySelector('#elem');
		elem.style.fontSize = '20px';
		elem.style.borderTop = '3px solid red';
		elem.style.backgroundColor = '#eeeeee';
	};
})();

// 42. Исключение при стилизации элементов в JavaScript
lesson('42. Исключение при стилизации элементов в JavaScript');
// Задание 1
(function () {
	let box = getBox('stylization-exception-1');
	box.querySelector('#btn').onclick = function () {
		let items = box.querySelectorAll('li');
		for (let item of items) {
			item.style.cssFloat = 'left';
			item.style.marginRight = '10px';
		}
	};
})();

// 43. Стилизация с помощью CSS классов на JavaScript
lesson('43. Стилизация с помощью CSS классов на JavaScript');
// Задание 1
task('stylization-classes', 1, function (box) {
	console.log('Имя класса описывает назначение, а не конкретный цвет.');
	console.log('Стиль можно поменять, не переписывая JavaScript.');
});

// Задание 2
(function () {
	let box = getBox('stylization-classes-2');
	let elem = box.querySelector('#elem');
	box.querySelector('#b1').onclick = function () {
		elem.style.textDecoration = 'line-through';
	};
	box.querySelector('#b2').onclick = function () {
		elem.style.fontWeight = 'bold';
	};
	box.querySelector('#b3').onclick = function () {
		elem.style.color = 'red';
	};
})();

// 44. Преимущество стилизации с помощью CSS классов в JavaScript
lesson('44. Преимущество стилизации с помощью CSS классов в JavaScript');
// Задание 1
(function () {
	let box = getBox('stylization-classes-advantages-1');
	let elem = box.querySelector('#elem');
	box.querySelector('#b1').onclick = function () {
		elem.classList.toggle('crossed');
	};
	box.querySelector('#b2').onclick = function () {
		elem.classList.toggle('bolded');
	};
	box.querySelector('#b3').onclick = function () {
		elem.classList.toggle('colored');
	};
})();

// 45. Нахождение потомков элементов в JavaScript
lesson('45. Нахождение потомков элементов в JavaScript');
// Задание 1
task('searching-elements-descendants', 1, function (box) {
	let elem = box.querySelector('#elem');
	elem.firstElementChild.style.color = 'red';
	console.log('Первый пункт стал красным');
});

// Задание 2
task('searching-elements-descendants', 2, function (box) {
	let elem = box.querySelector('#elem');
	elem.lastElementChild.style.color = 'red';
	console.log('Последний пункт стал красным');
});

// Задание 3
task('searching-elements-descendants', 3, function (box) {
	let elem = box.querySelector('#elem');
	for (let child of elem.children) {
		child.textContent = child.textContent + '!';
	}
	console.log('Ко всем пунктам добавлен восклицательный знак');
});

// 46. Нахождение родителей элементов в JavaScript
lesson('46. Нахождение родителей элементов в JavaScript');
// Задание 1
task('searching-elements-parents', 1, function (box) {
	let elem = box.querySelector('#elem');
	elem.parentElement.style.border = '2px solid red';
	console.log('Списку ul задана красная граница');
});

// 47. Поиск всех родителей элементов в JavaScript
lesson('47. Поиск всех родителей элементов в JavaScript');
// Задание 1
task('searching-all-parents', 1, function (box) {
	let elem = box.querySelector('#elem');
	elem.closest('div').style.border = '2px solid red';
	console.log('Найден ближайший родитель-див');
});

// Задание 2
task('searching-all-parents', 2, function (box) {
	let elem = box.querySelector('#elem');
	elem.closest('.www').style.border = '2px solid red';
	console.log('Найден ближайший родитель с классом www');
});

// 48. Поиск соседей элементов в JavaScript
lesson('48. Поиск соседей элементов в JavaScript');
// Задание 1
task('searching-siblings', 1, function (box) {
	let elem = box.querySelector('#elem');
	elem.previousElementSibling.textContent += '!';
	console.log('К соседу сверху добавлен знак');
});

// Задание 2
task('searching-siblings', 2, function (box) {
	let elem = box.querySelector('#elem');
	elem.nextElementSibling.textContent += '!';
	console.log('К соседу снизу добавлен знак');
});

// Задание 3
task('searching-siblings', 3, function (box) {
	let elem = box.querySelector('#elem');
	elem.nextElementSibling.nextElementSibling.textContent += '!';
	console.log('Знак добавлен через один элемент вниз');
});

// Задание 4
task('searching-siblings', 4, function (box) {
	let elem = box.querySelector('#elem');
	let prev = elem.previousElementSibling;
	let next = elem.nextElementSibling;
	let temp = prev.textContent;
	prev.textContent = next.textContent;
	next.textContent = temp;
	console.log('Тексты соседей поменялись местами');
});

// 49. Поиск элемента по id в JavaScript
lesson('49. Поиск элемента по id в JavaScript');
// Задание 1
task('searching-by-id', 1, function (box) {
	let elem = document.getElementById('elem-by-id');
	elem.textContent = 'Текст задан через getElementById';
	console.log('Текст записан');
});

// 50. Поиск элемента по имени тега в JavaScript
lesson('50. Поиск элемента по имени тега в JavaScript');
// Задание 1
task('searching-by-tag', 1, function (box) {
	let items = box.getElementsByTagName('li');
	for (let item of items) {
		item.style.color = 'red';
	}
	console.log('Найдено пунктов: ' + items.length);
});

// 51. Поиск элемента по имени класса в JavaScript
lesson('51. Поиск элемента по имени класса в JavaScript');
// Задание 1
task('searching-by-class', 1, function (box) {
	let items = box.getElementsByClassName('www');
	for (let item of items) {
		item.style.color = 'red';
	}
	console.log('Найдено элементов: ' + items.length);
});

// 52. Поиск элементов внутри другого элемента в JavaScript
lesson('52. Поиск элементов внутри другого элемента в JavaScript');
// Задание 1
task('searching-inside-element', 1, function (box) {
	let parent = box.querySelector('#parent');
	let items = parent.querySelectorAll('.www');
	for (let item of items) {
		item.style.color = 'red';
	}
	console.log('Внутри #parent найдено элементов с классом www: ' + items.length);
});

// 53. Работа с узлами в JavaScript
lesson('53. Работа с узлами в JavaScript');
// Задание 1
task('nodes-intro', 1, function (box) {
	let elem = box.querySelector('#elem');
	console.log('lastChild: ' + elem.lastChild.nodeName);
	console.log('lastElementChild: ' + elem.lastElementChild.nodeName);
});

// Задание 2
task('nodes-intro', 2, function (box) {
	let b = box.querySelector('#elem b');
	console.log('nextSibling: ' + b.nextSibling.nodeName);
	console.log('nextElementSibling: ' + b.nextElementSibling.nodeName);
});

// Задание 3
task('nodes-intro', 3, function (box) {
	let b = box.querySelectorAll('#elem b')[1];
	console.log('previousSibling: ' + b.previousSibling.nodeName);
	console.log('previousElementSibling: ' + b.previousElementSibling.nodeName);
});

// 54. Перебор узлов циклом в JavaScript
lesson('54. Перебор узлов циклом в JavaScript');
// Задание 1
task('nodes-loop-iteration', 1, function (box) {
	let elem = box.querySelector('#elem');
	for (let node of elem.childNodes) {
		console.log(node.nodeName);
	}
});

// 55. Название узлов в JavaScript
lesson('55. Название узлов в JavaScript');
// Задание 1
task('nodes-name', 1, function (box) {
	let elem = box.querySelector('#elem');
	for (let node of elem.childNodes) {
		console.log(node.nodeName);
	}
});

// 56. Тип узлов в JavaScript
lesson('56. Тип узлов в JavaScript');
// Задание 1
task('nodes-type', 1, function (box) {
	let elem = box.querySelector('#elem');
	for (let node of elem.childNodes) {
		if (node.nodeType === 1 || node.nodeType === 3) {
			console.log(node.nodeName + ' (тип ' + node.nodeType + ')');
		}
	}
});

// 57. Текст узлов в JavaScript
lesson('57. Текст узлов в JavaScript');
// Задание 1
task('nodes-text', 1, function (box) {
	let elem = box.querySelector('#elem');
	for (let node of elem.childNodes) {
		console.log(node.nodeName + ': ' + node.textContent);
	}
});

// Задание 2
task('nodes-text', 2, function (box) {
	let elem = box.querySelector('#elem');
	for (let node of elem.childNodes) {
		if (node.nodeType === 3 || node.nodeType === 8) {
			console.log(node.nodeName + ': ' + node.textContent);
		}
	}
});

// Задание 3
task('nodes-text', 3, function (box) {
	let elem = box.querySelector('#elem');
	for (let node of elem.childNodes) {
		if (node.nodeType === 3 || node.nodeType === 1) {
			console.log(node.nodeName + ': ' + node.textContent);
		}
	}
});

// Задание 4
task('nodes-text', 4, function (box) {
	let elem = box.querySelector('#elem');
	for (let node of elem.childNodes) {
		node.textContent = node.textContent + ' [тип ' + node.nodeType + ']';
	}
	console.log('Содержимое дива: ' + elem.textContent);
});

// 58. Работа с текстареа в JavaScript
lesson('58. Работа с текстареа в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-textarea-1');
	let area = box.querySelector('textarea');
	area.onblur = function () {
		box.querySelector('#res').textContent = this.value;
	};
	console.log('Введите текст и уберите фокус');
})();

// 59. Атрибут disabled в JavaScript
lesson('59. Атрибут disabled в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-disabled-1');
	box.querySelector('#btn').onclick = function () {
		box.querySelector('#inp').disabled = true;
		console.log('Поле заблокировано');
	};
})();

// Задание 2
(function () {
	let box = getBox('form-disabled-2');
	box.querySelector('#b1').onclick = function () {
		box.querySelector('#inp').disabled = true;
	};
	box.querySelector('#b2').onclick = function () {
		box.querySelector('#inp').disabled = false;
	};
})();

// Задание 3
(function () {
	let box = getBox('form-disabled-3');
	box.querySelector('#btn').onclick = function () {
		console.log('Заблокирован: ' + box.querySelector('#inp').disabled);
	};
})();

// 60. Работа с чекбоксами в JavaScript
lesson('60. Работа с чекбоксами в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-checkbox-1');
	box.querySelector('#b1').onclick = function () {
		box.querySelector('#cb').checked = true;
	};
	box.querySelector('#b2').onclick = function () {
		box.querySelector('#cb').checked = false;
	};
})();

// Задание 2
(function () {
	let box = getBox('form-checkbox-2');
	box.querySelector('#btn').onclick = function () {
		if (box.querySelector('#cb').checked) {
			box.querySelector('#res').textContent = 'привет';
		} else {
			box.querySelector('#res').textContent = 'пока';
		}
	};
})();

// 61. Чередование атрибутов без значений
lesson('61. Чередование атрибутов без значений');
// Задание 1
task('form-attributes-without-values-alternation', 1, function (box) {
	console.log('elem.checked = !elem.checked');
	console.log('Если было отмечено — снимется, если не было — поставится');
});

// Задание 2
(function () {
	let box = getBox('form-attributes-without-values-alternation-2');
	box.querySelector('#btn').onclick = function () {
		let cb = box.querySelector('#cb');
		cb.checked = !cb.checked;
		console.log('Отмечен: ' + cb.checked);
	};
})();

// 62. Работа с радиокнопками в JavaScript
lesson('62. Работа с радиокнопками в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-radio-1');
	box.querySelector('#btn').onclick = function () {
		let checked = box.querySelector('input[name="r"]:checked');
		if (checked) {
			box.querySelector('#res').textContent = checked.value;
		} else {
			box.querySelector('#res').textContent = 'ничего не выбрано';
		}
	};
})();

// 63. Событие change в JavaScript
lesson('63. Событие change в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-onchange-1');
	let inp = box.querySelector('#inp');
	inp.onchange = function () {
		box.querySelector('#res').textContent = this.value;
	};
	console.log('Измените текст и уберите фокус');
})();

// Задание 2
(function () {
	let box = getBox('form-onchange-2');
	box.querySelector('#cb').onchange = function () {
		console.log('Отмечен: ' + this.checked);
	};
	console.log('Щёлкните по чекбоксу');
})();

// Задание 3
task('form-onchange', 3, function (box) {
	console.log('blur — при любой потере фокуса');
	console.log('change — только если значение поменялось');
});

// Задание 4
(function () {
	let box = getBox('form-onchange-4');
	box.querySelector('#inp').onchange = function () {
		if (this.value.length < 5) {
			this.style.border = '2px solid green';
		} else {
			this.style.border = '2px solid red';
		}
	};
	console.log('Введите текст и уберите фокус');
})();

// 64. Событие input в JavaScript
lesson('64. Событие input в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-oninput-1');
	box.querySelector('#inp').oninput = function () {
		if (this.value.length >= 5) {
			console.log('Введено 5 или более символов');
		}
	};
	console.log('Вводите символы');
})();

// Задание 2
(function () {
	let box = getBox('form-oninput-2');
	box.querySelector('#inp').oninput = function () {
		let left = 5 - this.value.length;
		let res = box.querySelector('#res');
		if (left >= 0) {
			res.textContent = 'Осталось символов: ' + left;
		} else {
			res.textContent = 'Превышено на ' + (-left);
		}
	};
})();

// 65. Методы focus и blur в JavaScript
lesson('65. Методы focus и blur в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-focus-blur-1');
	let inp1 = box.querySelector('#inp1');
	let inp2 = box.querySelector('#inp2');
	inp1.oninput = function () {
		if (this.value.length >= 2) {
			inp2.focus();
		}
	};
	inp2.oninput = function () {
		if (this.value.length >= 2) {
			this.blur();
		}
	};
	console.log('Введите два символа в первое поле');
})();

// 66. Поиск ошибок в коде с формами в JavaScript
lesson('66. Поиск ошибок в коде с формами в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-mistakes-1');
	let textarea = box.querySelector('textarea');
	let div = box.querySelector('div');
	textarea.onblur = function () {
		div.textContent = this.value;
	};
	console.log('Введите текст и уберите фокус');
})();

// Задание 2
(function () {
	let box = getBox('form-mistakes-2');
	let checkbox = box.querySelector('input[type="checkbox"]');
	let div = box.querySelector('div');
	box.querySelector('button').onclick = function () {
		if (checkbox.checked) {
			div.textContent = 'отмечен';
		} else {
			div.textContent = 'не отмечен';
		}
	};
})();

// Задание 3
(function () {
	let box = getBox('form-mistakes-3');
	let checkbox = box.querySelector('input[type="checkbox"]');
	box.querySelector('button').onclick = function () {
		if (checkbox.checked) {
			console.log('отмечен');
		} else {
			console.log('не отмечен');
		}
	};
})();

// 67. Работа с выпадающими списками в JavaScript
lesson('67. Работа с выпадающими списками в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-select-intro-1');
	box.querySelector('#btn').onclick = function () {
		let sel = box.querySelector('#sel');
		box.querySelector('#res').textContent = sel.value;
	};
})();

// Задание 2
(function () {
	let box = getBox('form-select-intro-2');
	let sel = box.querySelector('#sel');
	for (let year = 2020; year <= 2030; year++) {
		let option = document.createElement('option');
		option.textContent = year;
		sel.append(option);
	}
	sel.onchange = function () {
		let year = Number(this.value);
		let leap = new Date(year, 1, 29).getDate() === 29;
		console.log(year + ' — високосный: ' + leap);
	};
	console.log('Выберите год из списка');
})();

// 68. Атрибут value в выпадающих списках в JavaScript
lesson('68. Атрибут value в выпадающих списках в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-select-value-attribute-1');
	let days = ['понедельник', 'вторник', 'среда', 'четверг',
	            'пятница', 'суббота', 'воскресенье'];
	let sel = box.querySelector('#sel');
	for (let i = 0; i < days.length; i++) {
		let option = document.createElement('option');
		option.value = i + 1;
		option.textContent = days[i];
		sel.append(option);
	}
	sel.onchange = function () {
		console.log('Номер дня: ' + this.value);
	};
	console.log('Выберите день недели');
})();

// 69. Изменение выбранного пункта списка на JavaScript
lesson('69. Изменение выбранного пункта списка на JavaScript');
// Задание 1
task('form-select-selected-item-changing', 1, function (box) {
	let months = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
	              'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
	let sel = box.querySelector('#sel');
	for (let i = 0; i < months.length; i++) {
		let option = document.createElement('option');
		option.value = i;
		option.textContent = months[i];
		sel.append(option);
	}
	sel.value = new Date().getMonth();
	console.log('Выбран текущий месяц: ' + months[new Date().getMonth()]);
});

// 70. Номер выбранного пункта выпадающего списка в JavaScript
lesson('70. Номер выбранного пункта выпадающего списка в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-select-selected-item-number-1');
	box.querySelector('#inp').onblur = function () {
		box.querySelector('#sel').selectedIndex = Number(this.value);
	};
	console.log('Введите номер от 0 до 2 и уберите фокус');
})();

// Задание 2
task('form-select-selected-item-number', 2, function (box) {
	let days = ['воскресенье', 'понедельник', 'вторник', 'среда',
	            'четверг', 'пятница', 'суббота'];
	let sel = box.querySelector('#sel');
	for (let day of days) {
		let option = document.createElement('option');
		option.textContent = day;
		sel.append(option);
	}
	sel.selectedIndex = new Date().getDay();
	console.log('Выбран сегодняшний день: ' + days[new Date().getDay()]);
});

// 71. Массив пунктов выпадающего списка на JavaScript
lesson('71. Массив пунктов выпадающего списка на JavaScript');
// Задание 1
task('form-select-items-as-array', 1, function (box) {
	let sel = box.querySelector('#sel');
	for (let option of sel.options) {
		option.textContent = option.textContent + ' (' + option.value + ')';
	}
	console.log('К каждому пункту добавлено его значение');
});

// 72. Работа с пунктами выпадающего списка на JavaScript
lesson('72. Работа с пунктами выпадающего списка на JavaScript');
// Задание 1
task('form-select-options', 1, function (box) {
	let sel = box.querySelector('#sel');
	for (let option of sel.options) {
		if (option.selected) {
			option.textContent = option.textContent + '!';
		} else {
			option.textContent = option.textContent + '?';
		}
	}
	console.log('Выбранный пункт помечен знаком !');
});

// 73. Выбор пункта списка в JavaScript
lesson('73. Выбор пункта списка в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-select-options-selecting-1');
	box.querySelector('#btn').onclick = function () {
		let sel = box.querySelector('#sel');
		sel.selectedIndex = sel.options.length - 1;
		console.log('Выбран последний пункт: ' + sel.value);
	};
})();

// 74. Получение выбранного оптиона в JavaScript
lesson('74. Получение выбранного оптиона в JavaScript');
// Задание 1
(function () {
	let box = getBox('form-select-selected-options-getting-1');
	box.querySelector('#btn').onclick = function () {
		let sel = box.querySelector('#sel');
		console.log(sel.selectedOptions[0].textContent);
	};
})();

// Задание 2
(function () {
	let box = getBox('form-select-selected-options-getting-2');
	box.querySelector('#btn').onclick = function () {
		let option = box.querySelector('#sel').selectedOptions[0];
		option.textContent = option.textContent + '!';
	};
})();

// 75. Основы работы с объектом Event в JavaScript
lesson('75. Основы работы с объектом Event в JavaScript');
// Задание 1
(function () {
	let box = getBox('object-Event-intro-1');
	box.querySelector('#elem').onclick = function (event) {
		console.log('Тип события: ' + event.type);
		console.log('Элемент: ' + event.target.nodeName);
		console.log('Координаты: ' + event.clientX + ', ' + event.clientY);
		console.log(event);
	};
	console.log('Щёлкните по кнопке, подробности — в консоли (F12)');
})();

// 76. Координаты события в JavaScript
lesson('76. Координаты события в JavaScript');
// Задание 1
(function () {
	let box = getBox('object-Event-event-coordinates-1');
	let elem = box.querySelector('#elem');
	box.onmousemove = function (event) {
		elem.textContent = 'x: ' + event.clientX + ', y: ' + event.clientY;
	};
	console.log('Двигайте мышкой над этим блоком');
})();

// 77. Тип события в объекте Event в JavaScript
lesson('77. Тип события в объекте Event в JavaScript');
// Задание 1
(function () {
	let box = getBox('object-Event-event-type-1');
	function func(event) {
		console.log('Событие: ' + event.type);
	}
	let elem = box.querySelector('#elem');
	elem.addEventListener('click', func);
	elem.addEventListener('mouseover', func);
	console.log('Наведите курсор и щёлкните');
})();

// 78. Элемент события в объекте Event в JavaScript
lesson('78. Элемент события в объекте Event в JavaScript');
// Задание 1
(function () {
	let box = getBox('object-Event-event-element-1');
	box.querySelector('#elem').onclick = function (event) {
		console.log('Щёлкнули по: ' + event.target.nodeName
		    + ' с текстом "' + event.target.textContent + '"');
	};
	console.log('Щёлкайте по пунктам списка');
})();

// 79. Получение нажатых клавиш в JavaScript
lesson('79. Получение нажатых клавиш в JavaScript');
// Задание 1
(function () {
	let box = getBox('object-Event-pressed-keys-getting-1');
	box.querySelector('#inp').onkeydown = function (event) {
		console.log('key: ' + event.key + ', code: ' + event.code);
	};
	console.log('Нажимайте клавиши в поле');
})();

// Задание 2
(function () {
	let box = getBox('object-Event-pressed-keys-getting-2');
	box.querySelector('#inp').onkeydown = function (event) {
		console.log(event.key + ' -> ' + event.code);
	};
	console.log('Понажимайте разные клавиши');
})();

// Задание 3
(function () {
	let box = getBox('object-Event-pressed-keys-getting-3');
	box.querySelector('#inp').onkeydown = function (event) {
		if (event.code === 'Enter') {
			console.log('Код клавиши Enter: ' + event.code);
		}
	};
	console.log('Нажмите Enter в поле');
})();

// Задание 4
(function () {
	let box = getBox('object-Event-pressed-keys-getting-4');
	box.querySelector('#inp').onkeydown = function (event) {
		if (event.code === 'Backspace') {
			console.log('Код клавиши BackSpace: ' + event.code);
		}
	};
	console.log('Нажмите BackSpace в поле');
})();

// Задание 5
(function () {
	let box = getBox('object-Event-pressed-keys-getting-5');
	box.querySelector('#inp').onkeydown = function (event) {
		if (event.code === 'Enter') {
			box.querySelector('#res').textContent = this.value;
			this.value = '';
		}
	};
	console.log('Введите текст и нажмите Enter');
})();

// 80. Отслеживание клавиш-модификаторов в JavaScript
lesson('80. Отслеживание клавиш-модификаторов в JavaScript');
// Задание 1
(function () {
	let box = getBox('object-Event-keys-modifiers-1');
	box.querySelector('#elem').onclick = function (event) {
		if (event.altKey) {
			this.style.color = 'red';
			console.log('Alt был нажат — покрасили');
		} else {
			console.log('Щелчок без Alt');
		}
	};
	console.log('Щёлкните с зажатым Alt');
})();

// Задание 2
(function () {
	let box = getBox('object-Event-keys-modifiers-2');
	box.querySelector('#elem').onclick = function (event) {
		if (event.altKey) {
			event.target.textContent += '!';
		}
	};
	console.log('Щёлкайте по пунктам с зажатым Alt');
})();

// 81. Отмена действия по умолчанию в JavaScript
lesson('81. Отмена действия по умолчанию в JavaScript');
// Задание 1
(function () {
	let box = getBox('object-Event-cancel-default-action-1');
	let links = box.querySelectorAll('a');
	for (let link of links) {
		link.onclick = function (event) {
			event.preventDefault();
			this.textContent = this.textContent + ' (' + this.href + ')';
		};
	}
	console.log('Щёлкайте по ссылкам — перехода не будет');
})();

// Задание 2
(function () {
	let box = getBox('object-Event-cancel-default-action-2');
	box.querySelector('#link').onclick = function (event) {
		event.preventDefault();
		let n1 = Number(box.querySelector('#inp1').value);
		let n2 = Number(box.querySelector('#inp2').value);
		box.querySelector('#res').textContent = n1 + n2;
	};
})();

// 82. Всплытие событий в JavaScript
lesson('82. Всплытие событий в JavaScript');
// Задание 1
(function () {
	let box = getBox('object-Event-events-bubbling-1');
	box.querySelector('#inner').onclick = function () {
		console.log('1. сработал внутренний div');
	};
	box.querySelector('#middle').onclick = function () {
		console.log('2. сработал средний div');
	};
	box.querySelector('#outer').onclick = function () {
		console.log('3. сработал внешний div');
	};
	console.log('Щёлкните по внутреннему блоку');
})();

// Задание 2
(function () {
	let box = getBox('object-Event-events-bubbling-2');
	box.querySelector('#wrap').addEventListener('focus', function () {
		console.log('focus всплыл (этого не произойдёт)');
	});
	box.querySelector('#wrap').addEventListener('focusin', function () {
		console.log('focusin всплыл — сработало');
	});
	console.log('Щёлкните по полю: focus не всплывает, focusin всплывает');
})();

// 83. Получение целевого элемента при всплытии событий
lesson('83. Получение целевого элемента при всплытии событий');
// Задание 1
(function () {
	let box = getBox('object-Event-bubbling-target-element-1');
	box.querySelector('#outer').onclick = function (event) {
		console.log('Щёлкнули по: ' + event.target.nodeName);
	};
	console.log('Щёлкайте по разным местам');
})();

// Задание 2
(function () {
	let box = getBox('object-Event-bubbling-target-element-2');
	box.querySelector('#outer').onclick = function (event) {
		if (event.target.nodeName === 'LI') {
			event.target.textContent += '!';
		} else if (event.target.nodeName === 'UL') {
			console.log('Щёлкнули по самому списку');
		}
	};
	console.log('Щёлкайте по пунктам и по списку');
})();

// 84. Применение прекращения всплытия событий в JavaScript
lesson('84. Применение прекращения всплытия событий в JavaScript');
// Задание 1
(function () {
	let box = getBox('object-Event-bubbling-usage-1');
	box.querySelector('#inner').onclick = function (event) {
		event.stopPropagation();
		console.log('Сработал только внутренний блок');
	};
	box.querySelector('#outer').onclick = function () {
		console.log('Внешний блок (не сработает при щелчке по внутреннему)');
	};
	console.log('Щёлкните по внутреннему и по внешнему блоку');
})();

// 85. Делегирование событий в JavaScript
lesson('85. Делегирование событий в JavaScript');
// Задание 1
(function () {
	let box = getBox('object-Event-events-delegation-1');
	let list = box.querySelector('#elem');
	list.onclick = function (event) {
		if (event.target.nodeName === 'LI') {
			event.target.textContent += '!';
		}
	};
	box.querySelector('#btn').onclick = function () {
		let li = document.createElement('li');
		li.textContent = 'новый пункт';
		list.append(li);
	};
	console.log('Добавьте пункт и щёлкните по нему — тоже работает');
})();

// 86. Универсальное делегирование событий в JavaScript
lesson('86. Универсальное делегирование событий в JavaScript');
// Задание 1
(function () {
	let box = getBox('object-Event-universal-events-delegation-1');
	let list = box.querySelector('#elem');
	list.onclick = function (event) {
		let li = event.target.closest('li');
		if (li) {
			li.textContent += '!';
		}
	};
	console.log('Щёлкайте по пунктам, в том числе по жирному тексту');
})();

// 87. Создание и вставка элементов на JavaScript
lesson('87. Создание и вставка элементов на JavaScript');
// Задание 1
task('manipulation-creating-and-inserting-elements', 1, function (box) {
	let li = document.createElement('li');
	li.textContent = 'item';
	box.querySelector('#elem').append(li);
	console.log('Пункт добавлен');
});

// Задание 2
(function () {
	let box = getBox('manipulation-creating-and-inserting-elements-2');
	box.querySelector('#button').onclick = function () {
		let li = document.createElement('li');
		li.textContent = 'item';
		box.querySelector('#elem').append(li);
	};
	console.log('Нажимайте кнопку');
})();

// 88. Привязывание событий при вставке элементов на JavaScript
lesson('88. Привязывание событий при вставке элементов на JavaScript');
// Задание 1
(function () {
	let box = getBox('manipulation-insertion-binding-events-1');
	box.querySelector('#button').onclick = function () {
		let li = document.createElement('li');
		li.textContent = 'item';
		li.onclick = function () {
			this.textContent += '!';
		};
		box.querySelector('#elem').append(li);
	};
	console.log('Добавьте пункт и щёлкните по нему');
})();

// 89. Создание элементов в цикле на JavaScript
lesson('89. Создание элементов в цикле на JavaScript');
// Задание 1
task('manipulation-loop-elements-creating', 1, function (box) {
	let ul = box.querySelector('#elem');
	for (let i = 1; i <= 10; i++) {
		let li = document.createElement('li');
		li.textContent = i;
		ul.append(li);
	}
	console.log('Добавлено 10 пунктов');
});

// 90. Навешивание обработчиков в цикле на JavaScript
lesson('90. Навешивание обработчиков в цикле на JavaScript');
// Задание 1
(function () {
	let box = getBox('manipulation-loop-binding-handlers-1');
	let div = box.querySelector('#elem');
	let res = box.querySelector('#res');
	for (let i = 1; i <= 5; i++) {
		let inp = document.createElement('input');
		inp.value = 'поле ' + i;
		inp.onblur = function () {
			res.textContent = this.value;
		};
		div.append(inp);
	}
	console.log('Щёлкните по полю и уберите фокус');
})();

// 91. Удаление элементов на JavaScript
lesson('91. Удаление элементов на JavaScript');
// Задание 1
(function () {
	let box = getBox('manipulation-elements-removing-1');
	let items = box.querySelectorAll('li');
	for (let item of items) {
		item.onclick = function () {
			this.remove();
		};
	}
	console.log('Щёлкайте по пунктам — они удалятся');
})();

// Задание 2
(function () {
	let box = getBox('manipulation-elements-removing-2');
	box.querySelector('#button').onclick = function () {
		let parent = box.querySelector('#parent');
		if (parent.lastElementChild) {
			parent.lastElementChild.remove();
		} else {
			console.log('Список пуст');
		}
	};
})();

// 92. Вставка элементов в начало или в конец на JavaScript
lesson('92. Вставка элементов в начало или в конец на JavaScript');
// Задание 1
task('manipulation-insertion-edge', 1, function (box) {
	let ul = box.querySelector('#elem');
	let first = document.createElement('li');
	first.textContent = 'start';
	let last = document.createElement('li');
	last.textContent = 'finish';
	ul.prepend(first);
	ul.append(last);
	console.log('Элементы вставлены в начало и в конец');
});

// 93. Вставка элементов перед элементами на JavaScript
lesson('93. Вставка элементов перед элементами на JavaScript');
// Задание 1
task('manipulation-insertion-before', 1, function (box) {
	let elem = box.querySelector('#elem');
	let li = document.createElement('li');
	li.textContent = 'new';
	elem.before(li);
	console.log('Элемент вставлен перед третьим пунктом');
});

// Задание 2
(function () {
	let box = getBox('manipulation-insertion-before-2');
	let elem = box.querySelector('#elem');
	let li = document.createElement('li');
	li.textContent = 'new';
	li.onclick = function () {
		this.textContent += '!';
	};
	elem.before(li);
	console.log('Щёлкните по вставленному пункту');
})();

// 94. Смежная вставка элементов на JavaScript
lesson('94. Смежная вставка элементов на JavaScript');
// Задание 1
task('manipulation-insertion-adjacently', 1, function (box) {
	let elem = box.querySelector('#elem');
	let p = document.createElement('p');
	p.textContent = '!!!';
	elem.before(p);
	console.log('Абзац вставлен перед дивом');
});

// Задание 2
task('manipulation-insertion-adjacently', 2, function (box) {
	let elem = box.querySelector('#elem');
	let p = document.createElement('p');
	p.textContent = '!!!';
	elem.after(p);
	console.log('Абзац вставлен после дива');
});

// Задание 3
task('manipulation-insertion-adjacently', 3, function (box) {
	let elem = box.querySelector('#elem');
	let p = document.createElement('p');
	p.textContent = '!!!';
	elem.prepend(p);
	console.log('Абзац вставлен внутрь, в начало');
});

// Задание 4
task('manipulation-insertion-adjacently', 4, function (box) {
	let elem = box.querySelector('#elem');
	let p = document.createElement('p');
	p.textContent = '!!!';
	elem.append(p);
	console.log('Абзац вставлен внутрь, в конец');
});

// 95. Смежная вставка тегов на JavaScript
lesson('95. Смежная вставка тегов на JavaScript');
// Задание 1
task('manipulation-insertion-adjacent-tag', 1, function (box) {
	let elem = box.querySelector('#elem');
	elem.insertAdjacentHTML('beforebegin',
		'<div class="www"><p>text</p><p>text</p></div>');
	console.log('Блок вставлен перед дивом');
});

// 96. Клонирование элементов на JavaScript
lesson('96. Клонирование элементов на JavaScript');
// Задание 1
(function () {
	let box = getBox('manipulation-elements-cloning-1');
	box.querySelector('#btn').onclick = function () {
		let inp = box.querySelector('#inp');
		let copy = inp.cloneNode(true);
		box.querySelector('#place').append(copy);
	};
	console.log('Нажимайте кнопку — появятся копии поля');
})();

// 97. Проверка элементов в JavaScript
lesson('97. Проверка элементов в JavaScript');
// Задание 1
task('manipulation-elements-checking', 1, function (box) {
	let elem = box.querySelector('#elem');
	console.log(elem.matches('.www'));
});

// Задание 2
task('manipulation-elements-checking', 2, function (box) {
	let elem = box.querySelector('#elem');
	console.log('Это абзац: ' + elem.matches('p'));
});

// Задание 3
task('manipulation-elements-checking', 3, function (box) {
	let elem1 = box.querySelector('#elem1');
	let elem2 = box.querySelector('#elem2');
	console.log(elem1.contains(elem2));
});

// 98. Создание элементов из массива на JavaScript
lesson('98. Создание элементов из массива на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-elements-creating-via-array-1');
	let arr = [1, 2, 3, 4, 5];
	for (let elem of arr) {
		let p = document.createElement('p');
		p.textContent = elem;
		p.onclick = function () {
			this.textContent = Number(this.textContent) + 1;
		};
		box.querySelector('#place').append(p);
	}
	console.log('Щёлкайте по числам');
})();

// 99. Практика на создание списков ul на JavaScript
lesson('99. Практика на создание списков ul на JavaScript');
// Задание 1
task('practice-lists-creating', 1, function (box) {
	let arr = ['один', 'два', 'три'];
	let ul = box.querySelector('#elem');
	for (let item of arr) {
		let li = document.createElement('li');
		li.textContent = item;
		ul.append(li);
	}
});

// Задание 2
(function () {
	let box = getBox('practice-lists-creating-2');
	let arr = ['один', 'два', 'три'];
	let ul = box.querySelector('#elem');
	for (let item of arr) {
		let li = document.createElement('li');
		li.textContent = item;
		li.onclick = function () {
			console.log(this.textContent);
		};
		ul.append(li);
	}
	console.log('Щёлкайте по пунктам');
})();

// Задание 3
(function () {
	let box = getBox('practice-lists-creating-3');
	let arr = ['один', 'два', 'три'];
	let ul = box.querySelector('#elem');
	for (let item of arr) {
		let li = document.createElement('li');
		li.textContent = item;
		li.onclick = function () {
			this.textContent += '!';
		};
		ul.append(li);
	}
	console.log('Щёлкайте по пунктам');
})();

// Задание 4
(function () {
	let box = getBox('practice-lists-creating-4');
	let arr = ['один', 'два', 'три'];
	let ul = box.querySelector('#elem');
	for (let item of arr) {
		let li = document.createElement('li');
		li.textContent = item;
		li.addEventListener('click', function handler() {
			this.textContent += '!';
			this.removeEventListener('click', handler);
		});
		ul.append(li);
	}
	console.log('Каждый пункт сработает один раз');
})();

// 100. Создание HTML таблиц на JavaScript
lesson('100. Создание HTML таблиц на JavaScript');
// Задание 1
task('practice-tables-creating', 1, function (box) {
	let table = box.querySelector('#table');
	for (let i = 0; i < 5; i++) {
		let tr = document.createElement('tr');
		for (let j = 0; j < 5; j++) {
			let td = document.createElement('td');
			td.textContent = ' ';
			tr.append(td);
		}
		table.append(tr);
	}
	console.log('Создана таблица 5 на 5');
});

// Задание 2
task('practice-tables-creating', 2, function (box) {
	let table = box.querySelector('#table');
	for (let i = 0; i < 10; i++) {
		let tr = document.createElement('tr');
		for (let j = 0; j < 5; j++) {
			let td = document.createElement('td');
			td.textContent = ' ';
			tr.append(td);
		}
		table.append(tr);
	}
	console.log('Создана таблица 10 на 5');
});

// Задание 3
task('practice-tables-creating', 3, function (box) {
	let table = box.querySelector('#table');
	for (let i = 0; i < 10; i++) {
		let tr = document.createElement('tr');
		for (let j = 0; j < 5; j++) {
			let td = document.createElement('td');
			td.textContent = 'x';
			tr.append(td);
		}
		table.append(tr);
	}
});

// Задание 4
(function () {
	let box = getBox('practice-tables-creating-4');
	box.querySelector('#btn').onclick = function () {
		let rows = Number(box.querySelector('#rows').value);
		let cols = Number(box.querySelector('#cols').value);
		let table = box.querySelector('#table');
		table.innerHTML = '';
		for (let i = 0; i < rows; i++) {
			let tr = document.createElement('tr');
			for (let j = 0; j < cols; j++) {
				let td = document.createElement('td');
				td.textContent = ' ';
				tr.append(td);
			}
			table.append(tr);
		}
	};
})();

// 101. Последовательное заполнение HTML таблиц на JavaScript
lesson('101. Последовательное заполнение HTML таблиц на JavaScript');
// Задание 1
task('practice-tables-consistent-filling', 1, function (box) {
	let table = box.querySelector('#table');
	let k = 1;
	for (let i = 0; i < 5; i++) {
		let tr = document.createElement('tr');
		for (let j = 0; j < 5; j++) {
			let td = document.createElement('td');
			td.textContent = k;
			k++;
			tr.append(td);
		}
		table.append(tr);
	}
});

// Задание 2
task('practice-tables-consistent-filling', 2, function (box) {
	let table = box.querySelector('#table');
	let k = 2;
	for (let i = 0; i < 5; i++) {
		let tr = document.createElement('tr');
		for (let j = 0; j < 5; j++) {
			let td = document.createElement('td');
			td.textContent = k;
			k += 2;
			tr.append(td);
		}
		table.append(tr);
	}
});

// 102. Создание HTML таблицы из массива на JavaScript
lesson('102. Создание HTML таблицы из массива на JavaScript');
// Задание 1
task('practice-table-creating-via-array', 1, function (box) {
	let arr = [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]];
	let table = box.querySelector('#table');
	for (let row of arr) {
		let tr = document.createElement('tr');
		for (let elem of row) {
			let td = document.createElement('td');
			td.textContent = elem;
			tr.append(td);
		}
		table.append(tr);
	}
});

// Задание 2
task('practice-table-creating-via-array', 2, function (box) {
	let arr = [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]];
	let table = box.querySelector('#table');
	for (let row of arr) {
		let tr = document.createElement('tr');
		for (let elem of row) {
			let td = document.createElement('td');
			td.textContent = elem ** 2;
			tr.append(td);
		}
		table.append(tr);
	}
});

// 103. Создание HTML таблицы из массива объектов на JavaScript
lesson('103. Создание HTML таблицы из массива объектов на JavaScript');
// Задание 1
task('practice-table-creating-via-objects-array', 1, function (box) {
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600},
	];
	let table = box.querySelector('#table');
	for (let emp of employees) {
		let tr = document.createElement('tr');
		for (let key in emp) {
			let td = document.createElement('td');
			td.textContent = emp[key];
			tr.append(td);
		}
		table.append(tr);
	}
});

// Задание 2
(function () {
	let box = getBox('practice-table-creating-via-objects-array-2');
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600},
	];
	let table = box.querySelector('#table');
	for (let emp of employees) {
		let tr = document.createElement('tr');
		for (let key in emp) {
			let td = document.createElement('td');
			td.textContent = emp[key];
			td.dataset.field = key;
			tr.append(td);
		}
		table.append(tr);
	}
	table.onclick = function (event) {
		if (event.target.dataset.field === 'age') {
			event.target.textContent = Number(event.target.textContent) + 1;
		}
	};
	console.log('Щёлкайте по ячейкам с возрастом');
})();

// Задание 3
(function () {
	let box = getBox('practice-table-creating-via-objects-array-3');
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600},
	];
	let table = box.querySelector('#table');
	for (let emp of employees) {
		let tr = document.createElement('tr');
		for (let key in emp) {
			let td = document.createElement('td');
			td.textContent = emp[key];
			td.dataset.field = key;
			tr.append(td);
		}
		table.append(tr);
	}
	table.onclick = function (event) {
		if (event.target.dataset.field === 'salary') {
			event.target.textContent = Number(event.target.textContent) * 1.1;
		}
	};
	console.log('Щёлкайте по ячейкам с зарплатой');
})();

// 104. Добавление рядов и колонок в HTML таблицу на JavaScript
lesson('104. Добавление рядов и колонок в HTML таблицу на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-table-rows-cols-adding-1');
	box.querySelector('#btn').onclick = function () {
		let table = box.querySelector('#table');
		let cols = table.rows[0].cells.length;
		let tr = document.createElement('tr');
		for (let i = 0; i < cols; i++) {
			let td = document.createElement('td');
			td.textContent = ' ';
			tr.append(td);
		}
		table.append(tr);
	};
})();

// Задание 2
(function () {
	let box = getBox('practice-table-rows-cols-adding-2');
	box.querySelector('#btn').onclick = function () {
		let table = box.querySelector('#table');
		for (let tr of table.rows) {
			let td = document.createElement('td');
			td.textContent = ' ';
			tr.append(td);
		}
	};
})();

// 105. Изменение ячеек HTML таблицы на JavaScript
lesson('105. Изменение ячеек HTML таблицы на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-tables-cells-modification-1');
	box.querySelector('#btn').onclick = function () {
		let table = box.querySelector('#table');
		for (let tr of table.rows) {
			for (let td of tr.cells) {
				td.textContent = Number(td.textContent) * 2;
			}
		}
	};
})();

// 106. Самоудаление новых элементов на JavaScript
lesson('106. Самоудаление новых элементов на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-new-elements-removing-1');
	box.querySelector('#button').onclick = function () {
		let li = document.createElement('li');
		li.textContent = 'новый пункт';
		li.onclick = function () {
			this.remove();
		};
		box.querySelector('#parent').append(li);
	};
	console.log('Добавьте пункт, затем щёлкните по нему');
})();

// 107. Ссылка на удаление элемента на JavaScript
lesson('107. Ссылка на удаление элемента на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-removing-link-1');
	let list = box.querySelector('#elem');
	list.onclick = function (event) {
		if (event.target.matches('a')) {
			event.preventDefault();
			event.target.closest('li').remove();
		}
	};
	console.log('Щёлкайте по ссылкам «удалить»');
})();

// 108. Создание ссылок для удаление элементов на JavaScript
lesson('108. Создание ссылок для удаление элементов на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-creating-removing-links-1');
	let list = box.querySelector('#elem');
	for (let li of list.querySelectorAll('li')) {
		let link = document.createElement('a');
		link.href = '#';
		link.textContent = ' удалить';
		link.onclick = function (event) {
			event.preventDefault();
			this.closest('li').remove();
		};
		li.append(link);
	}
	console.log('Щёлкайте по ссылкам «удалить»');
})();

// Задание 2
(function () {
	let box = getBox('practice-creating-removing-links-2');
	let table = box.querySelector('#table');
	for (let tr of table.rows) {
		let td = document.createElement('td');
		let link = document.createElement('a');
		link.href = '#';
		link.textContent = 'удалить';
		link.onclick = function (event) {
			event.preventDefault();
			this.closest('tr').remove();
		};
		td.append(link);
		tr.append(td);
	}
	console.log('Щёлкайте по ссылкам «удалить»');
})();

// 109. Редактирование отдельного элемента на JavaScript
lesson('109. Редактирование отдельного элемента на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-single-element-editing-1');
	let inp = box.querySelector('#inp');
	let p = box.querySelector('#elem');
	inp.oninput = function () {
		p.textContent = this.value;
	};
	console.log('Вводите текст в поле');
})();

// Задание 2
(function () {
	let box = getBox('practice-single-element-editing-2');
	let p = box.querySelector('#elem');
	p.onclick = function () {
		let inp = document.createElement('input');
		inp.value = this.textContent;
		inp.onblur = function () {
			let newP = document.createElement('p');
			newP.textContent = this.value;
			newP.onclick = p.onclick;
			this.replaceWith(newP);
		};
		this.replaceWith(inp);
		inp.focus();
	};
	console.log('Щёлкните по тексту, чтобы отредактировать');
})();

// 110. Прячем текст при редактировании элемента на JavaScript
lesson('110. Прячем текст при редактировании элемента на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-edit-hiding-text-1');
	let p = box.querySelector('#elem');
	let inp = box.querySelector('#inp');
	p.onclick = function () {
		this.style.display = 'none';
		inp.style.display = 'inline';
		inp.value = this.textContent;
		inp.focus();
	};
	inp.onblur = function () {
		p.textContent = this.value;
		p.style.display = 'block';
		this.style.display = 'none';
	};
	console.log('Щёлкните по тексту');
})();

// 111. Редактирование в группе элементов на JavaScript
lesson('111. Редактирование в группе элементов на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-elements-group-editing-1');
	let list = box.querySelector('#elem');
	list.onclick = function (event) {
		let li = event.target.closest('li');
		if (!li || li.querySelector('input')) return;
		let text = li.textContent;
		let inp = document.createElement('input');
		inp.value = text;
		inp.onblur = function () {
			li.textContent = this.value;
		};
		li.textContent = '';
		li.append(inp);
		inp.focus();
	};
	console.log('Щёлкайте по пунктам списка');
})();

// Задание 2
(function () {
	let box = getBox('practice-elements-group-editing-2');
	let table = box.querySelector('#table');
	table.onclick = function (event) {
		let td = event.target.closest('td');
		if (!td || td.querySelector('input')) return;
		let inp = document.createElement('input');
		inp.value = td.textContent;
		inp.size = 5;
		inp.onblur = function () {
			td.textContent = this.value;
		};
		td.textContent = '';
		td.append(inp);
		inp.focus();
	};
	console.log('Щёлкайте по ячейкам таблицы');
})();

// 112. Одновременное редактирование и удаление элементов на JavaScript
lesson('112. Одновременное редактирование и удаление элементов на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-removing-and-editing-together-1');
	let parent = box.querySelector('#parent');
	for (let p of parent.querySelectorAll('p')) {
		let link = document.createElement('a');
		link.href = '#';
		link.textContent = ' удалить';
		link.onclick = function (event) {
			event.preventDefault();
			this.closest('p').remove();
		};
		p.append(link);
	}
	parent.onclick = function (event) {
		if (event.target.matches('span')) {
			let span = event.target;
			let inp = document.createElement('input');
			inp.value = span.textContent;
			inp.onblur = function () {
				span.textContent = this.value;
				this.replaceWith(span);
			};
			span.replaceWith(inp);
			inp.focus();
		}
	};
	console.log('Щёлкайте по тексту или по ссылке');
})();

// Задание 2
(function () {
	let box = getBox('practice-removing-and-editing-together-2');
	let parent = box.querySelector('#parent');
	for (let p of parent.querySelectorAll('p')) {
		let span = document.createElement('span');
		span.textContent = p.textContent;
		p.textContent = '';
		p.append(span);
		let link = document.createElement('a');
		link.href = '#';
		link.textContent = ' удалить';
		link.onclick = function (event) {
			event.preventDefault();
			this.closest('p').remove();
		};
		p.append(link);
	}
	console.log('Текст обёрнут в span, ссылки добавлены');
})();

// 113. Стилизация элементов на JavaScript
lesson('113. Стилизация элементов на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-elements-stylization-1');
	let items = box.querySelectorAll('#place p');
	for (let p of items) {
		let link = document.createElement('a');
		link.href = '#';
		link.textContent = ' перечеркнуть';
		link.style.textDecoration = 'underline';
		link.onclick = function (event) {
			event.preventDefault();
			let parent = this.closest('p');
			parent.style.textDecoration = 'line-through';
			this.style.textDecoration = 'underline';
		};
		p.append(link);
	}
	console.log('Щёлкайте по ссылкам');
})();

// Задание 2
(function () {
	let box = getBox('practice-elements-stylization-2');
	let items = box.querySelectorAll('#place p');
	for (let p of items) {
		let link = document.createElement('a');
		link.href = '#';
		link.textContent = ' перечеркнуть';
		link.onclick = function (event) {
			event.preventDefault();
			this.closest('p').style.textDecoration = 'line-through';
			this.remove();
		};
		p.append(link);
	}
	console.log('Щёлкайте по ссылкам');
})();

// Задание 3
(function () {
	let box = getBox('practice-elements-stylization-3');
	let table = box.querySelector('#table');
	for (let tr of table.rows) {
		let td = document.createElement('td');
		let link = document.createElement('a');
		link.href = '#';
		link.textContent = 'выделить';
		link.onclick = function (event) {
			event.preventDefault();
			this.closest('tr').style.backgroundColor = 'lightgreen';
		};
		td.append(link);
		tr.append(td);
	}
	console.log('Щёлкайте по ссылкам');
})();

// Задание 4
(function () {
	let box = getBox('practice-elements-stylization-4');
	let table = box.querySelector('#table');
	for (let tr of table.rows) {
		let td = document.createElement('td');
		let link = document.createElement('a');
		link.href = '#';
		link.textContent = 'выделить';
		link.onclick = function (event) {
			event.preventDefault();
			let row = this.closest('tr');
			if (row.style.backgroundColor === 'lightgreen') {
				row.style.backgroundColor = '';
			} else {
				row.style.backgroundColor = 'lightgreen';
			}
		};
		td.append(link);
		tr.append(td);
	}
	console.log('Щёлкайте по ссылкам дважды');
})();

// 114. Кнопки для скрытия и показа элемента на JavaScript
lesson('114. Кнопки для скрытия и показа элемента на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-hide-show-button-1');
	box.querySelector('#btn').onclick = function () {
		let elem = box.querySelector('#elem');
		if (elem.style.display === 'none') {
			elem.style.display = 'block';
			this.value = 'Скрыть';
		} else {
			elem.style.display = 'none';
			this.value = 'Показать';
		}
	};
})();

// 115. Много элементов с кнопками показа на JavaScript
lesson('115. Много элементов с кнопками показа на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-many-elements-with-showing-buttons-1');
	let buttons = box.querySelectorAll('input[data-target]');
	for (let btn of buttons) {
		btn.onclick = function () {
			let target = box.querySelector('#' + this.dataset.target);
			target.style.display = target.style.display === 'none' ? 'block' : 'none';
		};
	}
	console.log('Нажимайте кнопки');
})();

// Задание 2
(function () {
	let box = getBox('practice-many-elements-with-showing-buttons-2');
	let blocks = box.querySelectorAll('.block');
	for (let block of blocks) {
		block.querySelector('input').onclick = function () {
			let p = block.querySelector('p');
			p.style.display = p.style.display === 'none' ? 'block' : 'none';
		};
	}
	console.log('Нажимайте кнопки');
})();

// Задание 3
(function () {
	let box = getBox('practice-many-elements-with-showing-buttons-3');
	let buttons = box.querySelectorAll('input[type="submit"]');
	for (let btn of buttons) {
		btn.onclick = function () {
			let p = this.nextElementSibling;
			p.style.display = p.style.display === 'none' ? 'block' : 'none';
		};
	}
	console.log('Нажимайте кнопки');
})();

// 116. Активация элементов на JavaScript
lesson('116. Активация элементов на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-elements-activations-1');
	let list = box.querySelector('#elem');
	list.onclick = function (event) {
		let li = event.target.closest('li');
		if (!li) return;
		li.style.backgroundColor = 'lightcoral';
	};
	console.log('Щёлкайте по пунктам');
})();

// Задание 2
(function () {
	let box = getBox('practice-elements-activations-2');
	let list = box.querySelector('#elem');
	list.onclick = function (event) {
		let li = event.target.closest('li');
		if (!li) return;
		if (li.style.backgroundColor === 'lightcoral') {
			li.style.backgroundColor = '';
		} else {
			li.style.backgroundColor = 'lightcoral';
		}
	};
	console.log('Щёлкайте по пунктам дважды');
})();

// 117. Чередование стилей активации на JavaScript
lesson('117. Чередование стилей активации на JavaScript');
// Задание 1
(function () {
	let box = getBox('practice-activation-styles-alternation-1');
	let list = box.querySelector('#elem');
	let colors = ['lightcoral', 'lightgreen'];
	list.onclick = function (event) {
		let li = event.target.closest('li');
		if (!li) return;
		let num = Number(li.dataset.color || 0);
		li.style.backgroundColor = colors[num];
		li.dataset.color = (num + 1) % colors.length;
	};
	console.log('Щёлкайте по пунктам — цвета чередуются');
})();

// Задание 2
(function () {
	let box = getBox('practice-activation-styles-alternation-2');
	let list = box.querySelector('#elem');
	let colors = ['lightcoral', 'lightgreen', 'lightblue', 'khaki'];
	list.onclick = function (event) {
		let li = event.target.closest('li');
		if (!li) return;
		let num = Number(li.dataset.color || 0);
		li.style.backgroundColor = colors[num];
		li.dataset.color = (num + 1) % colors.length;
	};
	console.log('Остаток от деления возвращает счётчик к началу массива');
})();

// 118. Практика на изменение элементов на JavaScript
lesson('118. Практика на изменение элементов на JavaScript');
// Задание 1
task('practice-elements-changing-training', 1, function (box) {
	let arr = ['один', 'два', 'три'];
	let ul = box.querySelector('#elem');
	for (let item of arr) {
		let li = document.createElement('li');
		li.textContent = item;
		ul.append(li);
	}
});

// Задание 2
(function () {
	let box = getBox('practice-elements-changing-training-2');
	let arr = ['один', 'два', 'три'];
	let ul = box.querySelector('#elem');
	for (let item of arr) {
		let li = document.createElement('li');
		li.textContent = item;
		ul.append(li);
	}
	ul.onclick = function (event) {
		let li = event.target.closest('li');
		if (!li || li.querySelector('input')) return;
		let inp = document.createElement('input');
		inp.value = li.textContent;
		inp.onblur = function () {
			li.textContent = this.value;
		};
		li.textContent = '';
		li.append(inp);
		inp.focus();
	};
	console.log('Щёлкайте по пунктам');
})();

// Задание 3
(function () {
	let box = getBox('practice-elements-changing-training-3');
	let ul = box.querySelector('#elem');
	for (let item of ['один', 'два']) {
		let li = document.createElement('li');
		li.textContent = item;
		ul.append(li);
	}
	box.querySelector('#add').onclick = function () {
		let inp = box.querySelector('#newItem');
		if (!inp.value) return;
		let li = document.createElement('li');
		li.textContent = inp.value;
		ul.append(li);
		inp.value = '';
	};
	ul.onclick = function (event) {
		let li = event.target.closest('li');
		if (!li || li.querySelector('input')) return;
		let inp = document.createElement('input');
		inp.value = li.textContent;
		inp.onblur = function () { li.textContent = this.value; };
		li.textContent = '';
		li.append(inp);
		inp.focus();
	};
	console.log('Добавляйте и редактируйте пункты');
})();

// Задание 4
(function () {
	let box = getBox('practice-elements-changing-training-4');
	let ul = box.querySelector('#elem');
	for (let item of ['один', 'два', 'три']) {
		let li = document.createElement('li');
		li.textContent = item + ' ';
		let link = document.createElement('a');
		link.href = '#';
		link.textContent = 'удалить';
		li.append(link);
		ul.append(li);
	}
	ul.onclick = function (event) {
		if (event.target.matches('a')) {
			event.preventDefault();
			event.target.closest('li').remove();
		}
	};
	console.log('Щёлкайте по ссылкам «удалить»');
})();

// Задание 5
(function () {
	let box = getBox('practice-elements-changing-training-5');
	let ul = box.querySelector('#elem');
	for (let item of ['один', 'два', 'три']) {
		let li = document.createElement('li');
		let span = document.createElement('span');
		span.textContent = item + ' ';
		li.append(span);
		let del = document.createElement('a');
		del.href = '#';
		del.dataset.action = 'delete';
		del.textContent = 'удалить ';
		li.append(del);
		let cross = document.createElement('a');
		cross.href = '#';
		cross.dataset.action = 'cross';
		cross.textContent = 'перечеркнуть';
		li.append(cross);
		ul.append(li);
	}
	ul.onclick = function (event) {
		if (!event.target.matches('a')) return;
		event.preventDefault();
		let li = event.target.closest('li');
		if (event.target.dataset.action === 'delete') {
			li.remove();
		} else {
			li.querySelector('span').style.textDecoration = 'line-through';
		}
	};
	console.log('Щёлкайте по ссылкам');
})();

// Задание 6
task('practice-elements-changing-training', 6, function (box) {
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600},
	];
	let table = box.querySelector('#table');
	for (let emp of employees) {
		let tr = document.createElement('tr');
		for (let key in emp) {
			let td = document.createElement('td');
			td.textContent = emp[key];
			tr.append(td);
		}
		table.append(tr);
	}
});

// Задание 7
(function () {
	let box = getBox('practice-elements-changing-training-7');
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600},
	];
	let table = box.querySelector('#table');
	for (let emp of employees) {
		let tr = document.createElement('tr');
		for (let key in emp) {
			let td = document.createElement('td');
			td.textContent = emp[key];
			tr.append(td);
		}
		table.append(tr);
	}
	table.onclick = function (event) {
		let td = event.target.closest('td');
		if (!td || td.querySelector('input')) return;
		let inp = document.createElement('input');
		inp.value = td.textContent;
		inp.size = 8;
		inp.onblur = function () { td.textContent = this.value; };
		td.textContent = '';
		td.append(inp);
		inp.focus();
	};
	console.log('Щёлкайте по ячейкам');
})();

// Задание 8
(function () {
	let box = getBox('practice-elements-changing-training-8');
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600},
	];
	let table = box.querySelector('#table');
	for (let emp of employees) {
		let tr = document.createElement('tr');
		for (let key in emp) {
			let td = document.createElement('td');
			td.textContent = emp[key];
			tr.append(td);
		}
		let td = document.createElement('td');
		let link = document.createElement('a');
		link.href = '#';
		link.textContent = 'удалить';
		td.append(link);
		tr.append(td);
		table.append(tr);
	}
	table.onclick = function (event) {
		if (event.target.matches('a')) {
			event.preventDefault();
			event.target.closest('tr').remove();
		}
	};
	console.log('Щёлкайте по ссылкам «удалить»');
})();

// Задание 9
(function () {
	let box = getBox('practice-elements-changing-training-9');
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600},
	];
	let table = box.querySelector('#table');
	function addRow(emp) {
		let tr = document.createElement('tr');
		for (let key in emp) {
			let td = document.createElement('td');
			td.textContent = emp[key];
			tr.append(td);
		}
		table.append(tr);
	}
	for (let emp of employees) {
		addRow(emp);
	}
	box.querySelector('#btn').onclick = function () {
		addRow({
			name: box.querySelector('#n').value,
			age: box.querySelector('#a').value,
			salary: box.querySelector('#s').value,
		});
	};
})();

// Задание 10
task('practice-elements-changing-training', 10, function (box) {
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600},
	];
	let ul = box.querySelector('#elem');
	for (let emp of employees) {
		let li = document.createElement('li');
		li.textContent = emp.name + ', ' + emp.age + ' лет, ' + emp.salary;
		ul.append(li);
	}
});

// Задание 11
(function () {
	let box = getBox('practice-elements-changing-training-11');
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600},
	];
	let ul = box.querySelector('#elem');
	for (let emp of employees) {
		let li = document.createElement('li');
		for (let key in emp) {
			let span = document.createElement('span');
			span.textContent = emp[key] + ' ';
			li.append(span);
		}
		ul.append(li);
	}
	ul.onclick = function (event) {
		if (!event.target.matches('span')) return;
		let span = event.target;
		let inp = document.createElement('input');
		inp.value = span.textContent.trim();
		inp.size = 8;
		inp.onblur = function () {
			span.textContent = this.value + ' ';
			this.replaceWith(span);
		};
		span.replaceWith(inp);
		inp.focus();
	};
	console.log('Щёлкайте по имени, возрасту или зарплате');
})();

// Задание 12
(function () {
	let box = getBox('practice-elements-changing-training-12');
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600},
	];
	let ul = box.querySelector('#elem');
	for (let emp of employees) {
		let li = document.createElement('li');
		li.textContent = emp.name + ', ' + emp.age + ', ' + emp.salary + ' ';
		let link = document.createElement('a');
		link.href = '#';
		link.textContent = 'удалить';
		li.append(link);
		ul.append(li);
	}
	ul.onclick = function (event) {
		if (event.target.matches('a')) {
			event.preventDefault();
			event.target.closest('li').remove();
		}
	};
	console.log('Щёлкайте по ссылкам «удалить»');
})();

// Задание 13
(function () {
	let box = getBox('practice-elements-changing-training-13');
	let ul = box.querySelector('#elem');
	box.querySelector('#btn').onclick = function () {
		let li = document.createElement('li');
		li.textContent = box.querySelector('#n').value + ', '
		               + box.querySelector('#a').value + ', '
		               + box.querySelector('#s').value;
		ul.append(li);
	};
})();

// 119. Функции для работы с DOM элементом на JavaScript
lesson('119. Функции для работы с DOM элементом на JavaScript');
// Задание 1
task('functions-dom-element-functions', 1, function (box) {
	function getText(selector) {
		return box.querySelector(selector).textContent;
	}
	console.log(getText('#elem'));
	console.log(getText('.www'));
	console.log(getText('p'));
});

// Задание 2
task('functions-dom-element-functions', 2, function (box) {
	function setAttr(selector, name, value) {
		box.querySelector(selector).setAttribute(name, value);
	}
	setAttr('#elem', 'title', 'подсказка');
	console.log('Атрибут title: ' + box.querySelector('#elem').getAttribute('title'));
});

// 120. Функции для работы с группой DOM элементов на JavaScript
lesson('120. Функции для работы с группой DOM элементов на JavaScript');
// Задание 1
task('functions-elements-group-functions', 1, function (box) {
	function appendText(selector, text) {
		let elems = box.querySelectorAll(selector);
		for (let elem of elems) {
			elem.textContent = elem.textContent + text;
		}
	}
	appendText('p', '!');
	console.log('Знак добавлен ко всем абзацам');
});

// 121. Передача коллбэка для работы с DOM на JavaScript
lesson('121. Передача коллбэка для работы с DOM на JavaScript');
// Задание 1
task('functions-callback-passing', 1, function (box) {
	function forEach(selector, callback) {
		let elems = box.querySelectorAll(selector);
		for (let elem of elems) {
			callback(elem);
		}
	}
	forEach('p', function (elem) {
		elem.textContent = elem.textContent + '!';
	});
	console.log('Знак добавлен ко всем абзацам');
});

// 122. Передача порядкового номера в коллбэк на JavaScript
lesson('122. Передача порядкового номера в коллбэк на JavaScript');
// Задание 1
task('functions-callback-sequence-number-passing', 1, function (box) {
	function forEach(selector, callback) {
		let elems = box.querySelectorAll(selector);
		for (let i = 0; i < elems.length; i++) {
			callback(elems[i], i);
		}
	}
	forEach('p', function (elem, i) {
		elem.textContent = (i + 1) + '. ' + elem.textContent;
	});
	console.log('Номера добавлены');
});

// 123. Передача DOM элемента параметром функции на JavaScript
lesson('123. Передача DOM элемента параметром функции на JavaScript');
// Задание 1
task('functions-passing-element-as-parameter', 1, function (box) {
	function appendText(elem, text) {
		elem.textContent = elem.textContent + text;
	}
	appendText(box.querySelector('p'), '!');
	console.log('Знак добавлен первому абзацу');
});

// Задание 2
task('functions-passing-element-as-parameter', 2, function (box) {
	function appendText(elem, text) {
		elem.textContent = elem.textContent + text;
	}
	for (let p of box.querySelectorAll('p')) {
		appendText(p, '!');
	}
	console.log('Знак добавлен всем абзацам');
});

// Задание 3
task('functions-passing-element-as-parameter', 3, function (box) {
	function setValue(inp, text) {
		inp.value = text;
	}
	setValue(box.querySelector('#inp'), 'новый текст');
	console.log('Значение установлено');
});

// 124. Передача группы DOM элементов параметрами функций на JavaScript
lesson('124. Передача группы DOM элементов параметрами функций на JavaScript');
// Задание 1
task('functions-passing-group-as-parameter', 1, function (box) {
	function appendText(elems, text) {
		for (let elem of elems) {
			elem.textContent = elem.textContent + text;
		}
	}
	appendText(box.querySelectorAll('p'), '!');
	console.log('Знак добавлен всем абзацам');
});

// Задание 2
task('functions-passing-group-as-parameter', 2, function (box) {
	function appendElem(ul, text) {
		let li = document.createElement('li');
		li.textContent = text;
		ul.append(li);
	}
	appendElem(box.querySelector('#elem'), 'новый пункт');
	console.log('Пункт добавлен');
});

// Задание 3
task('functions-passing-group-as-parameter', 3, function (box) {
	function appendElem(ul, text) {
		let li = document.createElement('li');
		li.textContent = text;
		ul.append(li);
	}
	let arr = ['один', 'два', 'три'];
	let ul = box.querySelector('#elem');
	for (let item of arr) {
		appendElem(ul, item);
	}
});

// 125. Функция для создания HTML таблиц на JavaScript
lesson('125. Функция для создания HTML таблиц на JavaScript');
// Задание 1
task('functions-tables-creating-function', 1, function (box) {
	function createTable(rows, cols, parent) {
		let table = document.createElement('table');
		table.border = 1;
		for (let i = 0; i < rows; i++) {
			let tr = document.createElement('tr');
			for (let j = 0; j < cols; j++) {
				let td = document.createElement('td');
				td.textContent = ' ';
				tr.append(td);
			}
			table.append(tr);
		}
		parent.append(table);
	}
	createTable(3, 4, box.querySelector('#place'));
	console.log('Создана таблица 3 на 4');
});

// 126. Возврат таблицы из функции на JavaScript
lesson('126. Возврат таблицы из функции на JavaScript');
// Задание 1
task('functions-returning-table', 1, function (box) {
	function createTable(rows, cols) {
		let table = document.createElement('table');
		table.border = 1;
		for (let i = 0; i < rows; i++) {
			let tr = document.createElement('tr');
			for (let j = 0; j < cols; j++) {
				let td = document.createElement('td');
				td.textContent = ' ';
				tr.append(td);
			}
			table.append(tr);
		}
		return table;
	}
	box.querySelector('#place').append(createTable(2, 3));
	console.log('Таблица создана и вставлена');
});

// Задание 2
task('functions-returning-table', 2, function (box) {
	function createTable(rows, cols) {
		let table = document.createElement('table');
		table.border = 1;
		for (let i = 0; i < rows; i++) {
			let tr = document.createElement('tr');
			for (let j = 0; j < cols; j++) {
				let td = document.createElement('td');
				td.textContent = ' ';
				tr.append(td);
			}
			table.append(tr);
		}
		return table;
	}
	box.querySelector('#elem').append(createTable(2, 2));
	console.log('Таблица добавлена в конец дива');
});

// 127. Функция для создания таблицы из массива на JavaScript
lesson('127. Функция для создания таблицы из массива на JavaScript');
// Задание 1
task('functions-tables-creating-function-array', 1, function (box) {
	function createTableFromArray(arr) {
		let table = document.createElement('table');
		table.border = 1;
		for (let row of arr) {
			let tr = document.createElement('tr');
			for (let elem of row) {
				let td = document.createElement('td');
				td.textContent = elem;
				tr.append(td);
			}
			table.append(tr);
		}
		return table;
	}
	let arr = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
	box.querySelector('#place').append(createTableFromArray(arr));
	console.log('Таблица построена из массива');
});
