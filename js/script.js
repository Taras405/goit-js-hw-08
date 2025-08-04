const redRadio = document.querySelector('[value="red"]');
const whiteRadio = document.querySelector('[value="white"]');
const greenRadio = document.querySelector('[value="green"]');

const bodyElem = document.body;
bodyElem.style.backgroundColor = 'red';

function onBackgroundColorRadioChange(event) {
    const selectedColor = event.target.value;
    bodyElem.style.backgroundColor = selectedColor;
    // console.log(`Вибраний колір ${selectedColor}`);
}

redRadio.addEventListener('change', onBackgroundColorRadioChange);
whiteRadio.addEventListener('change', onBackgroundColorRadioChange);
greenRadio.addEventListener('change', onBackgroundColorRadioChange);



const nameInput = document.getElementById('name-input');
const nameOutput = document.getElementById('name-output');


function onNameInput() {
    const name = nameInput.value.trim();
    nameOutput.textContent = name !== '' ? name : 'незнайомець';
}

nameInput.addEventListener('input', onNameInput);


const inputValidation = document.getElementById('validation-input');
const inputLength = Number(inputValidation.dataset.length);

function onValidationInput() {
    if (inputValidation.value.length !== inputLength) {
        alert('Введіть 6 символів');
        inputValidation.classList.add('invalid');
        inputValidation.classList.remove('valid');

    } else {
        inputValidation.classList.add('valid');
        inputValidation.classList.remove('invalid');
    }
}

inputValidation.addEventListener('blur', onValidationInput);



const controledText = document.getElementById('font-size-control');
const textElem = document.getElementById('text');

function onControlRange() {
    textElem.style.fontSize = controledText.value + 'px';
}

controledText.addEventListener('input', onControlRange);