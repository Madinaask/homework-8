// Task 1 - name and age
const firstname = `Мадина`;
const lastname = `Аскербекова`
const age = `26`
const message = `Меня зоут ${firstname} ${lastname} и мне ${age} лет.`
console.log(message);
// Task 2 - city
const city = `Усть-Каменогорск`
console.log(`Я родом из города`, city);
// Task 3 - password
let password = `12345`;
let hasAccess = password !== "";
console.log(hasAccess);
// Task 4 - isMember
let isMember = false;
let strisMember = String(isMember);
console.log(strisMember, typeof strisMember);
// Task 5 - cartItems
const cartItems = 0;
const cartIsempty = cartItems == 0;
console.log(cartIsempty);
// Task 6 - averageScore
const averageScore = 89.75695;
console.log(averageScore.toFixed(1));
// Task 7 - greetingMessage
let greetingMessage = "      Приветствуем вас в мире программирования!        ";
console.log(greetingMessage.trim());
console.log(greetingMessage.toUpperCase());
console.log(greetingMessage.includes("программирования"));
// Task 8 - age propmt
const ageInput = prompt("Введите ваш возраст");
if (ageInput == "" || ageInput == null) { alert("Введите ваш возраст"); }
else if (isNaN(ageInput)) { alert("Недопустимый формат"); }
else if (ageInput < 18) { alert("Доступ на сайт ограничен"); }
else { alert("Приветствуем ваc на нашем сайте"); };
// // Task 9 - guess the number
const num = 2;
const numInput = prompt("Введите число от 1 до 10");
if (numInput < num) { alert("Число слишком мало"); }
else if (numInput > num) { alert("Число слишком велико"); }
else { alert("Поздравляю! Вы угадали."); };
// Task 10 - drink
let time = prompt("Укажите время суток").toLowerCase();
if (typeof time !== "string") { alert("Введите текст, а не число"); }
else if (time == "") { alert("Поле пустое. Введите текст"); }
else if (time !== "утро" && time !== "день" && time !== "вечер") { alert("Введите 1 из вариантов: утро, день, вечер"); }
else if (time == "утро") { alert("Выпейте чашечку кофе"); }
else if (time == "день") { alert("Можете выпить чашку чая"); }
else { alert("Рекомендуем горячий шоколад"); };






