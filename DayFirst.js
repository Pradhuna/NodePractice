console.log('Hello, World!');

let x = 5;
let y = 10;
let z;
x = x + y;
console.log(x); 

const PI = 3.14;
const r = 5;
const area = PI * r * r;
console.log(area);

function myFunction() {
    console.log('Hello from myFunction!');
}
myFunction();

function add(a, b) {
    return a + b;
}
let sum = add(3, 4);
console.log(sum);

function nameFunction(){
    console.log('Pradhuna!');
}
for(let i=0; i<5; i++){
    nameFunction();
}


const button = document.getElementById("myButton");

button.addEventListener("click", function() {
    console.log('Button was clicked!');
});

for(let i=1; i<10; i++){
    while(i % 2 === 0){
        console.log(i);
        i++;
    }
}