let contain = document.querySelector(".container")
let loveIcon = document.querySelector("#love-img, #love-icon")

contain.addEventListener("dblclick", function(){
    console.log("hello")
    loveIcon.style.opacity = 3
})