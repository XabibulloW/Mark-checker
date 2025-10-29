const mark = document.getElementById("mark");

let ball = prompt('ballingizni kiriting');
console.log(ball);

let baho;
if (ball >= 90) {
    console.log('5');
    baho = 5;
} else if (ball >= 75) {
    console.log('4');
    baho = 4;
} else if (ball >= 40) {
    console.log('3');
    baho = 3;
} else if (ball <= 40) {
    console.log('2');
    baho = 2;
} else {
    baho = "<Xatolik>"
    console.log('ERROR');
}

console.log(mark);
mark.textContent = 'Sizning bahoingiz ' + baho;

alert("Sizning bahoingiz " + baho);


const inp = document.querySelector("input");
const btn = document.querySelector("button");
let ball2;
let baho2;

btn.onclick = function(){
    ball2 = inp.value;
    console.log(ball2);
    inp.value = "";

if (ball2 >= 90) {
    console.log('5');
    baho2 = 5;
} else if (ball2 >= 75) {
    console.log('4');
    baho2 = 4;
} else if (ball2 >= 40) {
    console.log('3');
    baho2 = 3;
} else if (ball2 <= 40) {
    console.log('2');
    baho2 = 2;
} else {
    baho = "<Xatolik>"
    console.log('ERROR');
}
console.log(mark);
mark.textContent = 'Sizning bahoingiz ' + baho2;
}

