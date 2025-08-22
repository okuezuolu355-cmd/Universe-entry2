let countEl = document.getElementById("count-el")
let count = 0
function Increase() {
    count = count + 1
    countEl.innerText=count
}
function save() {
    console.log(count)
}
function reset() {
    count = 0
    countEl.innerText=count
}

