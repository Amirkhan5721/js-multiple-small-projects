const counterDisplayElement = document.querySelector('#counterNumber');
const addBtnElement = document.querySelector('#counterAddBtn')
const subBtnElement = document.querySelector('#counterSubBtn')

total = 0;
const limit = 20;

const updateCounterDisplay = () => {
    if (total > limit) {
        total = limit;
    }
    if (total < 0 ) {
        total = 0;
    }
    counterDisplayElement.textContent = total;
    document.body.style.setProperty('background-color', `rgb(${(total/limit) * 255},65, 155)`)
}

addBtnElement.addEventListener('click', () => {
    total += 1;
    updateCounterDisplay();
});

subBtnElement.addEventListener('click', () => {
    total -= 1;
    updateCounterDisplay();
});

updateCounterDisplay();