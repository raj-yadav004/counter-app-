let sub = document.querySelector("#min");
let add = document.querySelector("#increa");
let reset = document.querySelector("#reset");

let count = document.querySelector("#counter");

let value = 0;

add.addEventListener("click", () => {
    value++;
    count.innerText = value;
});

reset.addEventListener("click", () => {
    value = 0;
    count.innerText = value;
});

sub.addEventListener("click", () => {
    if(value > 0){

    
    value--;
    
    count.innerText = value;
    }
});