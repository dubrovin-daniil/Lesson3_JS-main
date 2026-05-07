// const user = {
//     name: "Anton",
//     age: 28,
//     isDeveloper: true,
//     skills: ['JS', 'React']
// }

// function User(name, age, isDeveloper, skills) {
//     this.name = name;
//     this.age = age;
//     this.isDeveloper = isDeveloper;
//     this.skills = skills;
// }

// const user2 = new User(
//     "Anastasia",
//     32,
//     true,
//     [".Net C#", "Java", "C++"]
// );

// user2.city = "Odesa";

// console.log(typeof user)
// console.log(user.name)
// console.log(user['age'])
// console.log(user.salary)

// user.salary = 45000;
// console.log(user.salary)

// delete user.isDeveloper;

// const car = {
//     brand: "Toyota",
//     model: "Camry",
//     startEngine: function() {
//         console.log("Engine started! Vruum!");
//     }
// }
// car.startEngine();

// console.log(Object.keys(user));
// console.log(Object.values(car));
// console.log(Object.entries(user));

// const today = new Date();
// console.log(today)

// const day = new Date("2024-05-10T12:30:00");
// console.log(day);

// const day2 = new Date(21312213431);
// console.log(day2);

// const fromComponents = new Date(2234, 2, 12, 14, 25, 10, 0);
// console.log(fromComponents);

// console.log(day.getFullYear());
// console.log(day.getMonth());
// console.log(day.getDay());
// console.log(day.getHours());
// console.log(day.getMinutes());
// console.log(day.getFullYear());
// console.log(day.getSeconds());

// const formator = new Intl.DateTimeFormat("uk-UK", {
//     weekday: "narrow",
//     year: "2-digit",
//     month: "narrow",
//     day: "2-digit"
// });

// console.log(formator.format(day2))
// console.log(Math.PI);
// console.log(Math.E);

// console.log(Math.round(12.5));
// console.log(Math.floor(12.5));
// console.log(Math.ceil(12.4));
// console.log(Math.trunc(12.5));

// console.log(Math.random());
// console.log((Math.floor(Math.random() * 14)) + 1);

// const Random = {
//     generateInt: function(min, max) {
//         return (Math.floor(Math.random() * max)) + min;
//     },
//     generateFloat: function(min, max) {
//         return (Math.random() * max) + min;
//     }

// }

// console.log(Random.generateInt(1, 6));
// console.log(Random.generateFloat(1, 6));

// console.log(Math.min(10, -5, 7, 8, 10, -98));
// console.log(Math.max(10, -5, 7, 8, 10, -98));

// const fruits = ["apple", "lemon", "orange"];
// fruits.push("banana");
// fruits.pop(); //delete last element

// Object.seal(fruits)

// const numbers = [10, 12, 14, 16, 18, 20];
// const doubled = numbers.map(num => num * 2);
// console.log(numbers);
// console.log(doubled);

// const removeEven = numbers.filter(num => num % 2 !== 0);

//--------- ПРАКТИКА ---------
function Point(x, y) {
    this.x = x;
    this.y = y;
}
const rectangle = {
    leftTopPoint: new Point(-5,12),
    rightBottomPoint: new Point(8,-6)
}


function rectangleInfo(rect) {
    console.log(`Left top point - x:${rect.leftTopPoint.x}, y:${rect.leftTopPoint.y}`);
    console.log(`Right bottom point - x:${rect.rightBottomPoint.x}, y:${rect.rightBottomPoint.y}`);
}

function getRectWidth(rect) {
    let width = Math.abs(rect.leftTopPoint.x) + Math.abs(rect.rightBottomPoint.x);
    return width;
}

function getRectHeight(rect) {
    let height = Math.abs(rect.leftTopPoint.y) + Math.abs(rect.rightBottomPoint.y);
    return height;
}

function getRectArea(rect) {
    let area = getRectWidth(rect) * getRectHeight(rect);
    return area;
}

function getPerimeter(rect) {
    let perimeter = 2 * (getRectWidth(rect) + getRectHeight(rect));
    return perimeter;
}

function changeWidth(rect, unit) {
    rect.rightBottomPoint.x += unit;

}

function changeHeight(rect, unit) {
    rect.leftTopPoint.y += unit;
}

function changeSize(rect, wUnit, hUnit) {
    rect.rightBottomPoint.x += wUnit;
    rect.leftTopPoint.y += hUnit;
}

function moveRectX(rect, unit) {
    rect.leftTopPoint.x += unit;
    rect.rightBottomPoint.x += unit;
}

function moveRectY(rect, unit) {
    rect.leftTopPoint.y += unit;
    rect.rightBottomPoint.y += unit;
}

function moveRect(rect, xUnit, yUnit) {
    rect.leftTopPoint.x += xUnit;
    rect.leftTopPoint.y += yUnit;
    rect.rightBottomPoint.x += xUnit;
    rect.rightBottomPoint.y += yUnit;
}

function pointInRectCenter(rect, point) {
    let centerX = (Math.abs(rect.leftTopPoint.x) + Math.abs(rect.rightBottomPoint.x)) / 2;
    let centerY = (Math.abs(rect.leftTopPoint.y) + Math.abs(rect.rightBottomPoint.y)) / 2;
    if (point.x === centerX && point.y === centerY) {
        return true;
    }
    else {
        return false;
    }
}

rectangleInfo(rectangle);
console.log(`Width: ${getRectWidth(rectangle)}`);
console.log(`Height: ${getRectHeight(rectangle)}`);
console.log(`Area: ${getRectArea(rectangle)}`);
console.log(`Perimeter: ${getPerimeter(rectangle)}`);
changeWidth(rectangle, -4);
changeHeight(rectangle, 9);
rectangleInfo(rectangle);
changeSize(rectangle, 7, -1);
rectangleInfo(rectangle);
moveRectX(rectangle, 5);
moveRectY(rectangle, -3);
rectangleInfo(rectangle);
moveRect(rectangle, -3, 5);
rectangleInfo(rectangle);
const point1 = new Point(1, 2);
const point2 = new Point(8, 13);
console.log(pointInRectCenter(rectangle, point1));
console.log(pointInRectCenter(rectangle, point2));