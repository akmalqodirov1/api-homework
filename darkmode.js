let body = document.body

let darkBtn = document.getElementById(`darkBtn`)
let lightBtn = document.getElementById(`lightBtn`)
let box = document.querySelectorAll(`.box`)
let input = document.getElementById(`search`)

console.log(input)
const toggleBtns = () => {
    darkBtn.classList.toggle(`hidden`)
    lightBtn.classList.toggle(`hidden`)
}

darkBtn.addEventListener(`click` , (e) => {
    e.preventDefault()
    toggleBtns()
    body.classList.add(`dark`)
    box.forEach((e) => {
        e.classList.add(`boxDark`)
    })
    input.classList.add(`inputDark`)
} )

lightBtn.addEventListener(`click` , (e) => {
    e.preventDefault()
    toggleBtns()
    body.classList.remove(`dark`)
    box.forEach((e) => {
        e.classList.remove(`boxDark`)
    })
    input.classList.remove(`inputDark`)
} )

