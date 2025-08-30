// intialize the count as 0
// listen for clicks on the increment button
// increment the count variable when the button is clicked
// change the count-el in the HTML to reflect the new count


let saveEl = document.getElementById("saved-count");
let countEl = document.getElementById("count-el");

console.log(countEl);
console.log(saveEl);

let count = 0;

function increment () {
    count = count + 1;
    countEl.innerText = count;
}

/*
function decrement () {
    count => count - 1;
    countEl.innerText = count;
}
*/

function save() {
    let countStr = count + ' - '
    count = 0
    saveEl.textContent += countStr;
    countEl.textContent = count;

    console.log(count);
}
