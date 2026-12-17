// Лабораторная работа 16. Таймеры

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

// 1. Основы работы с функцией setInterval в JavaScript
lesson('1. Основы работы с функцией setInterval в JavaScript');
// Задание 1
task('launching', 1, function (box) {
	let count = 0;
	let timer = setInterval(function () {
		count++;
		console.log('Сработал таймер, раз: ' + count);
		console.log('таймер');
		if (count >= 3) clearInterval(timer);
	}, 3000);
	console.log('Таймер запущен, интервал 3 секунды');
});

// 2. Счетчик через функцию setInterval в JavaScript
lesson('2. Счетчик через функцию setInterval в JavaScript');
// Задание 1
task('counter', 1, function (box) {
	let num = 100;
	let timer = setInterval(function () {
		num--;
		console.log(num);
		console.log(num);
		if (num <= 95) clearInterval(timer);
	}, 1000);
	console.log('Отсчёт пошёл');
});

// 3. Остановка таймера JavaScript
lesson('3. Остановка таймера JavaScript');
// Задание 1
task('timer-stopping', 1, function (box) {
	let num = 10;
	let timer = setInterval(function () {
		num--;
		console.log(num);
		if (num === 0) {
			clearInterval(timer);
			console.log('Таймер остановлен');
		}
	}, 500);
});

// 4. Кнопка для запуска таймера на JavaScript
lesson('4. Кнопка для запуска таймера на JavaScript');
// Задание 1
(function () {
	let box = getBox('launch-button-1');
	box.querySelector('#btn').onclick = function () {
		let num = 100;
		let timer = setInterval(function () {
			num--;
			console.log(num);
			if (num <= 95) clearInterval(timer);
		}, 500);
	};
})();

// 5. Многократное нажатие на кнопку для запуска таймера на JavaScript
lesson('5. Многократное нажатие на кнопку для запуска таймера на JavaScript');
// Задание 1
(function () {
	let box = getBox('multiple-launch-1');
	let timer = null;
	let num = 100;
	box.querySelector('#btn').onclick = function () {
		clearInterval(timer);
		num = 100;
		timer = setInterval(function () {
			num--;
			console.log(num);
			if (num <= 95) clearInterval(timer);
		}, 500);
	};
	console.log('Нажимайте кнопку несколько раз — ускорения не будет');
})();

// 6. Кнопки для запуска и остановки таймера на JavaScript
lesson('6. Кнопки для запуска и остановки таймера на JavaScript');
// Задание 1
(function () {
	let box = getBox('stop-button-1');
	let timer = null;
	let num = 100;
	box.querySelector('#start').onclick = function () {
		clearInterval(timer);
		timer = setInterval(function () {
			num--;
			console.log(num);
			if (num === 0) clearInterval(timer);
		}, 500);
	};
	box.querySelector('#stop').onclick = function () {
		clearInterval(timer);
		console.log('Остановлено');
	};
})();

// Задание 2
(function () {
	let box = getBox('stop-button-2');
	let timer = null;
	box.querySelector('#start').onclick = function () {
		timer = setInterval(function () {
			console.log(new Date().toLocaleTimeString());
		}, 1000);
	};
	box.querySelector('#stop').onclick = function () {
		clearInterval(timer);
		console.log('Остановлено');
	};
})();

// Задание 3
(function () {
	let box = getBox('stop-button-3');
	let timer = null;
	box.querySelector('#start').onclick = function () {
		timer = setInterval(function () {
			console.log(new Date().toLocaleTimeString());
		}, 1000);
	};
	box.querySelector('#stop').onclick = function () {
		clearInterval(timer);
		console.log('Остановлено');
	};
})();

// Задание 4
(function () {
	let box = getBox('stop-button-4');
	let timer = null;
	let start = box.querySelector('#start');
	let stop = box.querySelector('#stop');
	start.onclick = function () {
		timer = setInterval(function () {
			console.log(new Date().toLocaleTimeString());
		}, 1000);
	};
	stop.onclick = function () {
		clearInterval(timer);
		console.log('Остановлено');
	};
})();

// Задание 5
(function () {
	let box = getBox('stop-button-5');
	let timer = null;
	let start = box.querySelector('#start');
	let stop = box.querySelector('#stop');
	start.onclick = function () {
		clearInterval(timer);
		timer = setInterval(function () {
			console.log(new Date().toLocaleTimeString());
		}, 1000);
	};
	stop.onclick = function () {
		clearInterval(timer);
		console.log('Остановлено');
	};
})();

// Задание 6
(function () {
	let box = getBox('stop-button-6');
	let timer = null;
	let start = box.querySelector('#start');
	let stop = box.querySelector('#stop');
	function startTimer() {
		timer = setInterval(function () {
			console.log(new Date().toLocaleTimeString());
		}, 1000);
		start.removeEventListener('click', startTimer);
	}
	stop.onclick = function () {
		clearInterval(timer);
		start.addEventListener('click', startTimer);
		console.log('Остановлено');
	};
	start.addEventListener('click', startTimer);
})();

// 7. Практика на таймеры и работу с DOM в JavaScript
lesson('7. Практика на таймеры и работу с DOM в JavaScript');
// Задание 1
task('dom', 1, function (box) {
	console.log('value всегда строка, Number превращает её в число');
	console.log('Без Number сложение склеивало бы строки: "10" + 1 = "101"');
});

// Задание 2
task('dom', 2, function (box) {
	let elem = box.querySelector('#elem');
	let timer = setInterval(function () {
		elem.value = Number(elem.value) - 1;
		if (Number(elem.value) <= 5) clearInterval(timer);
	}, 1000);
	console.log('Число в поле уменьшается');
});

// Задание 3
task('dom', 3, function (box) {
	let elem = box.querySelector('#elem');
	let timer = setInterval(function () {
		elem.value = Number(elem.value) - 1;
		if (Number(elem.value) === 0) {
			clearInterval(timer);
			console.log('Отсчёт окончен');
		}
	}, 500);
});

// 8. Таймеры и потеря контекста в JavaScript
lesson('8. Таймеры и потеря контекста в JavaScript');
// Задание 1
(function () {
	let box = getBox('timers-context-losing-1');
	let elem = box.querySelector('#elem');
	let count = 0;
	elem.addEventListener('click', function () {
		let timer = setInterval(() => {
			elem.value = Number(elem.value) + 1;
			count++;
			if (count >= 5) clearInterval(timer);
		}, 500);
	});
	console.log('Щёлкните по кнопке');
})();

// 9. Практика на таймеры и работу с DOM в JavaScript
lesson('9. Практика на таймеры и работу с DOM в JavaScript');
// Задание 1
(function () {
	let box = getBox('practicum-1');
	box.querySelector('#btn').onclick = function () {
		let p = box.querySelector('#elem');
		let count = 0;
		let timer = setInterval(function () {
			p.textContent = Number(p.textContent) + 1;
			count++;
			if (count >= 5) clearInterval(timer);
		}, 500);
	};
})();

// Задание 2
(function () {
	let box = getBox('practicum-2');
	box.querySelector('#btn').onclick = function () {
		let p = box.querySelector('#elem');
		let timer = setInterval(function () {
			p.textContent = Number(p.textContent) - 1;
			if (Number(p.textContent) === 0) {
				clearInterval(timer);
				console.log('Отсчёт окончен');
			}
		}, 500);
	};
})();

// Задание 3
task('practicum', 3, function (box) {
	let elem = box.querySelector('#elem');
	let count = 0;
	let timer = setInterval(function () {
		elem.value = Number(elem.value) ** 2;
		count++;
		if (count >= 3) clearInterval(timer);
	}, 1000);
	console.log('Число в поле возводится в квадрат');
});

// Задание 4
(function () {
	let box = getBox('practicum-4');
	box.querySelector('#inp').onblur = function () {
		let p = box.querySelector('#res');
		p.textContent = this.value;
		let timer = setInterval(function () {
			p.textContent = Number(p.textContent) - 1;
			if (Number(p.textContent) <= 0) clearInterval(timer);
		}, 500);
	};
	console.log('Введите число и уберите фокус');
})();

// Задание 5
(function () {
	let box = getBox('practicum-5');
	box.querySelector('#btn').onclick = function () {
		let p = box.querySelector('#res');
		p.textContent = box.querySelector('#inp').value;
		let timer = setInterval(function () {
			p.textContent = Number(p.textContent) - 1;
			if (Number(p.textContent) <= 0) clearInterval(timer);
		}, 500);
	};
})();

// Задание 6
(function () {
	let box = getBox('practicum-6');
	let timer = null;
	let num = 0;
	box.querySelector('#start').onclick = function () {
		clearInterval(timer);
		timer = setInterval(function () {
			num++;
			box.querySelector('#res').textContent = num;
		}, 500);
	};
	box.querySelector('#stop').onclick = function () {
		clearInterval(timer);
	};
})();

// Задание 7
task('practicum', 7, function (box) {
	let p = box.querySelector('#elem');
	let count = 0;
	let timer = setInterval(function () {
		p.style.color = p.style.color === 'red' ? 'green' : 'red';
		count++;
		if (count >= 6) clearInterval(timer);
	}, 1000);
	console.log('Цвет текста меняется');
});

// Задание 8
task('practicum', 8, function (box) {
	function addZero(num) {
		return num <= 9 ? '0' + num : num;
	}
	let clock = box.querySelector('#clock');
	function showTime() {
		let d = new Date();
		clock.textContent = addZero(d.getHours()) + ':'
		                  + addZero(d.getMinutes()) + ':'
		                  + addZero(d.getSeconds());
	}
	showTime();
	let count = 0;
	let timer = setInterval(function () {
		showTime();
		count++;
		if (count >= 10) clearInterval(timer);
	}, 1000);
});

// 10. Задержка перед выполнением в JavaScript
lesson('10. Задержка перед выполнением в JavaScript');
// Задание 1
task('delay', 1, function (box) {
	setTimeout(function () {
		box.querySelector('#elem').textContent = 'Сообщение появилось';
	}, 3000);
	console.log('Сообщение появится через 3 секунды');
});

// 11. Запуск таймера в JavaScript
lesson('11. Запуск таймера в JavaScript');
// Задание 1
task('delay-timer', 1, function (box) {
	let num = 0;
	function tick() {
		console.log(num);
		console.log(num);
		num++;
		if (num <= 5) {
			setTimeout(tick, 1000);
		}
	}
	tick();
});
