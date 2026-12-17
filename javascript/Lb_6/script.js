// Лабораторная работа 6. Многомерность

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

// 1. Многомерные массивы в JavaScript
lesson('1. Многомерные массивы в JavaScript');
// Задание 1
task('arrays', 1, function (box) {
	let arr = [
		['a', 'b', 'c'],
		['d', 'e', 'f'],
		['g', 'h', 'i'],
		['j', 'k', 'l'],
	];
	console.log(arr[3][2]);
	console.log(arr[1][1]);
	console.log(arr[2][0]);
	console.log(arr[0][0]);
});

// Задание 2
task('arrays', 2, function (box) {
	let arr = [[1, 2], [3, 4], [5, 6]];
	let sum = arr[0][0] + arr[0][1]
	        + arr[1][0] + arr[1][1]
	        + arr[2][0] + arr[2][1];
	console.log(sum);
});

// 2. Трехмерный массив в JavaScript
lesson('2. Трехмерный массив в JavaScript');
// Задание 1
task('arrays-three-dimensional', 1, function (box) {
	let arr = [
		[
			[1, 2],
			[3, 4],
		],
		[
			[5, 6],
			[7, 8],
		],
	];
	let sum = arr[0][0][0] + arr[0][0][1]
	        + arr[0][1][0] + arr[0][1][1]
	        + arr[1][0][0] + arr[1][0][1]
	        + arr[1][1][0] + arr[1][1][1];
	console.log(sum);
});

// 3. Произвольные массивы в JavaScript
lesson('3. Произвольные массивы в JavaScript');
// Задание 1
task('arrays-arbitrary', 1, function (box) {
	let arr = [[1, 2, 3, [4, 5, [6, 7]]], [8, [9, 10]]];
	let sum = arr[0][0] + arr[0][1] + arr[0][2]
	        + arr[0][3][0] + arr[0][3][1]
	        + arr[0][3][2][0] + arr[0][3][2][1]
	        + arr[1][0]
	        + arr[1][1][0] + arr[1][1][1];
	console.log(sum);
});

// 4. Перебор многомерных массивов в JavaScript
lesson('4. Перебор многомерных массивов в JavaScript');
// Задание 1
task('arrays-iteration', 1, function (box) {
	let arr = [[1, 2, 3], [4, 5], [6]];
	let sum = 0;
	for (let row of arr) {
		for (let elem of row) {
			sum += elem;
		}
	}
	console.log(sum);
});

// Задание 2
task('arrays-iteration', 2, function (box) {
	let arr = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]];
	let sum = 0;
	for (let block of arr) {
		for (let row of block) {
			for (let elem of row) {
				sum += elem;
			}
		}
	}
	console.log(sum);
});

// 5. Перебор через обычный for в JavaScript
lesson('5. Перебор через обычный for в JavaScript');
// Задание 1
task('arrays-iteration-for', 1, function (box) {
	let arr1 = [[1, 2, 3], [4, 5], [6]];
	let sum1 = 0;
	for (let i = 0; i < arr1.length; i++) {
		for (let j = 0; j < arr1[i].length; j++) {
			sum1 += arr1[i][j];
		}
	}
	console.log('Двухмерный: ' + sum1);
	let arr2 = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]];
	let sum2 = 0;
	for (let i = 0; i < arr2.length; i++) {
		for (let j = 0; j < arr2[i].length; j++) {
			for (let k = 0; k < arr2[i][j].length; k++) {
				sum2 += arr2[i][j][k];
			}
		}
	}
	console.log('Трёхмерный: ' + sum2);
});

// 6. Заполнение многомерных массивов JavaScript
lesson('6. Заполнение многомерных массивов JavaScript');
// Задание 1
task('arrays-filling', 1, function (box) {
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 2
task('arrays-filling', 2, function (box) {
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 4; j++) {
			arr[i].push('x');
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 3
task('arrays-filling', 3, function (box) {
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 2; j++) {
			arr[i][j] = [];
			for (let k = 1; k <= 5; k++) {
				arr[i][j].push(k);
			}
		}
	}
	console.log(JSON.stringify(arr));
});

// 7. Проблемы при заполнении многомерных массивов в JavaScript
lesson('7. Проблемы при заполнении многомерных массивов в JavaScript');
// Задание 1
task('arrays-filling-ploblems', 1, function (box) {
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 2
task('arrays-filling-ploblems', 2, function (box) {
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 3
task('arrays-filling-ploblems', 3, function (box) {
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 4
task('arrays-filling-ploblems', 4, function (box) {
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 5
task('arrays-filling-ploblems', 5, function (box) {
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 6
task('arrays-filling-ploblems', 6, function (box) {
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
	console.log(JSON.stringify(arr));
});

// 8. Заполнение многомерных массивов по порядку в JavaScript
lesson('8. Заполнение многомерных массивов по порядку в JavaScript');
// Задание 1
task('arrays-filling-order', 1, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 4; i++) {
		arr[i] = [];
		for (let j = 0; j < 2; j++) {
			arr[i][j] = k;
			k++;
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 2
task('arrays-filling-order', 2, function (box) {
	let arr = [];
	let k = 2;
	for (let i = 0; i < 4; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i][j] = k;
			k += 2;
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 3
task('arrays-filling-order', 3, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 2; i++) {
		arr[i] = [];
		for (let j = 0; j < 2; j++) {
			arr[i][j] = [];
			for (let m = 0; m < 2; m++) {
				arr[i][j][m] = k;
				k++;
			}
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 4
task('arrays-filling-order', 4, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i][j] = k;
			k++;
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 5
task('arrays-filling-order', 5, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i][j] = k;
			k++;
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 6
task('arrays-filling-order', 6, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i][j] = k;
			k++;
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 7
task('arrays-filling-order', 7, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i][j] = k;
			k++;
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 8
task('arrays-filling-order', 8, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i][j] = k;
			k++;
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 9
task('arrays-filling-order', 9, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i][j] = k;
			k++;
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 10
task('arrays-filling-order', 10, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i][j] = k;
			k++;
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 11
task('arrays-filling-order', 11, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i][j] = k;
			k++;
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 12
task('arrays-filling-order', 12, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i][j] = k;
			k++;
		}
	}
	console.log(JSON.stringify(arr));
});

// Задание 13
task('arrays-filling-order', 13, function (box) {
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i][j] = k;
			k++;
		}
	}
	console.log(JSON.stringify(arr));
});

// 9. Многомерные объекты в JavaScript
lesson('9. Многомерные объекты в JavaScript');
// Задание 1
task('objects', 1, function (box) {
	let obj = {
		key1: {key1: 1, key2: 2, key3: 3},
		key2: {key1: 4, key2: 5, key3: 6},
		key3: {key1: 7, key2: 8, key3: 9},
	};
	let sum = obj.key1.key1 + obj.key1.key2 + obj.key1.key3
	        + obj.key2.key1 + obj.key2.key2 + obj.key2.key3
	        + obj.key3.key1 + obj.key3.key2 + obj.key3.key3;
	console.log(sum);
});

// Задание 2
task('objects', 2, function (box) {
	let obj = {
		1: {1: 'a1', 2: 'a2', 3: 'a3'},
		2: {1: 'b1', 2: 'b2', 3: 'b3'},
		3: {1: 'c1', 2: 'c2', 3: 'c3'},
	};
	console.log(obj[2][2]);
	console.log(obj[3][1]);
});

// Задание 3
task('objects', 3, function (box) {
	let obj = {
		key1: {
			a: 1,
			b: 2,
			c: {d: 3, e: 4},
			f: 5,
		},
		key2: {g: 6, h: 7},
	};
	let sum = obj.key1.a + obj.key1.b
	        + obj.key1.c.d + obj.key1.c.e
	        + obj.key1.f
	        + obj.key2.g + obj.key2.h;
	console.log(sum);
});

// 10. Перебор многомерных объектов в JavaScript
lesson('10. Перебор многомерных объектов в JavaScript');
// Задание 1
task('objects-iteration', 1, function (box) {
	let obj = {
		1: {1: 11, 2: 12, 3: 13},
		2: {1: 21, 2: 22, 3: 23},
		3: {1: 24, 2: 25, 3: 26},
	};
	let sum = 0;
	for (let key1 in obj) {
		for (let key2 in obj[key1]) {
			sum += obj[key1][key2];
		}
	}
	console.log(sum);
});

// Задание 2
task('objects-iteration', 2, function (box) {
	let obj = {
		1: {1: {1: 111, 2: 112, 3: 113}, 2: {1: 121, 2: 122, 3: 123}},
		2: {1: {1: 211, 2: 212, 3: 213}, 2: {1: 221, 2: 222, 3: 223}},
		3: {1: {1: 311, 2: 312, 3: 313}, 2: {1: 321, 2: 322, 3: 323}},
	};
	let sum = 0;
	for (let key1 in obj) {
		for (let key2 in obj[key1]) {
			for (let key3 in obj[key1][key2]) {
				sum += obj[key1][key2][key3];
			}
		}
	}
	console.log(sum);
});

// 11. Многомерные структуры в JavaScript
lesson('11. Многомерные структуры в JavaScript');
// Задание 1
task('structures', 1, function (box) {
	let students = {
		group1: ['name11', 'name12', 'name13'],
		group2: ['name21', 'name22', 'name23'],
		group3: ['name31', 'name32', 'name33'],
	};
	console.log(students.group3[0]);
});

// 12. Перебор многомерных структур JavaScript
lesson('12. Перебор многомерных структур JavaScript');
// Задание 1
task('structures-iteration', 1, function (box) {
	let data = {
		1: ['data11', 'data12', 'data13'],
		2: ['data21', 'data22', 'data23'],
		3: ['data31', 'data32', 'data33'],
		4: ['data41', 'data42', 'data43'],
	};
	for (let key in data) {
		for (let elem of data[key]) {
			console.log(elem);
		}
	}
});

// Задание 2
task('structures-iteration', 2, function (box) {
	let data = [
		{1: 'data11', 2: 'data12', 3: 'data13'},
		{1: 'data21', 2: 'data22', 3: 'data33'},
		{1: 'data31', 2: 'data32', 3: 'data33'},
	];
	for (let obj of data) {
		for (let key in obj) {
			console.log(obj[key]);
		}
	}
});

// Задание 3
task('structures-iteration', 3, function (box) {
	let data = [
		{1: ['data111', 'data112', 'data113'], 2: ['data121', 'data122', 'data123']},
		{1: ['data211', 'data212', 'data213'], 2: ['data221', 'data222', 'data223']},
		{1: ['data411', 'data412', 'data413'], 2: ['data421', 'data422', 'data423']},
	];
	for (let obj of data) {
		for (let key in obj) {
			for (let elem of obj[key]) {
				console.log(elem);
			}
		}
	}
});

// 13. Массив объектов в JavaScript
lesson('13. Массив объектов в JavaScript');
// Задание 1
task('array-of-objects', 1, function (box) {
	let employees = [
		{name: 'name1', salary: 300},
		{name: 'name2', salary: 400},
		{name: 'name3', salary: 500},
	];
	for (let emp of employees) {
		console.log(emp.name + ' - ' + emp.salary);
	}
});

// Задание 2
task('array-of-objects', 2, function (box) {
	let employees = [
		{name: 'name1', salary: 300},
		{name: 'name2', salary: 400},
		{name: 'name3', salary: 500},
	];
	let sum = 0;
	for (let emp of employees) {
		sum += emp.salary;
	}
	console.log(sum);
});

// Задание 3
task('array-of-objects', 3, function (box) {
	let employees = [
		{name: 'name1', salary: 300, age: 28},
		{name: 'name2', salary: 400, age: 29},
		{name: 'name3', salary: 500, age: 30},
		{name: 'name4', salary: 600, age: 31},
		{name: 'name5', salary: 700, age: 32},
	];
	let sum = 0;
	for (let emp of employees) {
		if (emp.age >= 30) {
			sum += emp.salary;
		}
	}
	console.log(sum);
});

// 14. Ключи из переменных в многомерных структурах JavaScript
lesson('14. Ключи из переменных в многомерных структурах JavaScript');
// Задание 1
task('vars-keys', 1, function (box) {
	let affairs = {
		'2018': {
			11: {
				29: ['name111', 'name112', 'name113'],
				30: ['name121', 'name122', 'name123'],
			},
			12: {
				30: ['name211', 'name212', 'name213'],
				31: ['name221', 'name222', 'name223'],
			},
		},
		'2019': {
			12: {
				29: ['name311', 'name312', 'name313'],
				30: ['name321', 'name322', 'name323'],
				31: ['name331', 'name332', 'name333'],
			},
		},
	};
	let year = '2019';
	let month = 12;
	let day = 30;
	console.log(affairs[year][month][day]);
});

// Задание 2
task('vars-keys', 2, function (box) {
	let obj = {
		key1: {key2: '12', key3: '13'},
		key2: {key4: '24', key5: '25'},
	};
	let key1 = 'key2';
	let key2 = 'key4';
	console.log(obj[key1][key2]);
});

// Задание 3
task('vars-keys', 3, function (box) {
	let obj = {
		key1: {key2: '12', key3: '13'},
		key2: {key4: '24', key5: '25'},
	};
	let key1 = 'key2';
	let key2 = 'key4';
	console.log(obj[key1][key2]);
});

// Задание 4
task('vars-keys', 4, function (box) {
	let obj = {
		key1: {key2: '12', key3: '13'},
		key2: {key4: '24', key5: '25'},
	};
	let key1 = 'key2';
	let key2 = 'key4';
	console.log(obj[key1][key2]);
});

// Задание 5
task('vars-keys', 5, function (box) {
	let obj = {
		key1: {key2: '12', key3: '13'},
		key2: {key4: '24', key5: '25'},
	};
	let key1 = 'key2';
	let key2 = 'key4';
	console.log(obj[key1][key2]);
});

// 15. Добавление элементов в многомерные массивы JavaScript
lesson('15. Добавление элементов в многомерные массивы JavaScript');
// Задание 1
task('arrays-elements-adding', 1, function (box) {
	let employees = [
		{name: 'name1', salary: 300, age: 28},
		{name: 'name2', salary: 400, age: 29},
		{name: 'name3', salary: 500, age: 30},
	];
	employees.push({name: 'name4', salary: 600, age: 31});
	for (let emp of employees) {
		console.log(emp.name + ' - ' + emp.salary + ' - ' + emp.age);
	}
});

// 16. Добавление элементов в многомерные объекты JavaScript
lesson('16. Добавление элементов в многомерные объекты JavaScript');
// Задание 1
task('objects-elements-adding', 1, function (box) {
	let affairs = {
		'2019-12-28': ['data11', 'data12', 'data13'],
		'2019-12-29': ['data21', 'data22', 'data23'],
		'2019-12-30': ['data31', 'data32', 'data33'],
	};
	console.log(JSON.stringify(affairs));
});

// Задание 2
task('objects-elements-adding', 2, function (box) {
	let affairs = {
		'2019-12-28': ['data11', 'data12', 'data13'],
		'2019-12-29': ['data21', 'data22', 'data23'],
		'2019-12-30': ['data31', 'data32', 'data33'],
	};
	affairs['2019-12-29'].push('data24');
	console.log(JSON.stringify(affairs['2019-12-29']));
});

// Задание 3
task('objects-elements-adding', 3, function (box) {
	let affairs = {
		'2019-12-28': ['data11', 'data12', 'data13'],
		'2019-12-29': ['data21', 'data22', 'data23'],
		'2019-12-30': ['data31', 'data32', 'data33'],
	};
	affairs['2019-12-31'] = [];
	affairs['2019-12-31'].push('data41');
	affairs['2019-12-31'].push('data42');
	console.log(JSON.stringify(affairs['2019-12-31']));
});

// Задание 4
task('objects-elements-adding', 4, function (box) {
	let students = {
		group1: {
			subgroup11: ['student111', 'student112', 'student113'],
			subgroup12: ['student121', 'student122', 'student123'],
		},
		group2: {
			subgroup21: ['student211', 'student212', 'student213'],
			subgroup22: ['student221', 'student222', 'student223'],
		},
		group3: {
			subgroup31: ['student311', 'student312', 'student313'],
			subgroup32: ['student321', 'student322', 'student323'],
		},
	};
	console.log(JSON.stringify(students.group1));
});

// Задание 5
task('objects-elements-adding', 5, function (box) {
	let students = {
		group1: {
			subgroup11: ['student111', 'student112', 'student113'],
			subgroup12: ['student121', 'student122', 'student123'],
		},
	};
	students.group1.subgroup11.push('student114');
	console.log(JSON.stringify(students.group1.subgroup11));
});

// Задание 6
task('objects-elements-adding', 6, function (box) {
	let students = {
		group1: {
			subgroup11: ['student111', 'student112', 'student113'],
			subgroup12: ['student121', 'student122', 'student123'],
		},
	};
	students.group1.subgroup13 = ['student131', 'student132'];
	console.log(JSON.stringify(students.group1));
});

// Задание 7
task('objects-elements-adding', 7, function (box) {
	let students = {
		group1: {
			subgroup11: ['student111', 'student112', 'student113'],
		},
	};
	students.group4 = {};
	students.group4.subgroup41 = [];
	students.group4.subgroup41.push('student411');
	students.group4.subgroup41.push('student412');
	console.log(JSON.stringify(students.group4));
});
