const display = document.querySelector('.calc-display__input')
const buttons = document.querySelectorAll('.calc-buttons__btn')
const body = document.body
const themeNumbers = document.querySelectorAll('.calc-display__theme-number');


const operators = ['+', '-', 'x', '/']

buttons.forEach((button) => {
    button.addEventListener("click", () => {

        const value = button.textContent
        const lastChar = display.value.slice(-1)

        // reset
        if (value === 'reset') {
            display.value = ''
            return;
        }

        // delete
        if (value === 'del') {
            display.value = display.value.slice(0, -1)
            return;
        }

        // equals 
        if (value === '=') {
            display.value = eval(display.value.replace('x', '*'))
            return;
        }

        // preventing double operator
        if (operators.includes(value) && operators.includes(lastChar)) return

        display.value += value
    })
})



themeNumbers.forEach(number => {
    number.addEventListener('click', () => {
        const selectedTheme = number.dataset.theme;

        // Remove old theme
        body.classList.remove('theme-1', 'theme-2', 'theme-3');

        // Add new theme
        body.classList.add(`theme-${selectedTheme}`);
    });
});