let valueBtns = document.querySelectorAll ( ".value-btn")

var text = document.getElementById("text")

let mathOp = document.querySelectorAll (".once-btn")

let delBtn = document.querySelector(".del-btn")

let clBtn = document.querySelector(".cl-btn")

let result = document.querySelector(".result")

const operators = ["+","-","%","/","*","."]
const dontStartOpr = ["+","%","/","*","00","0"]

function handleButtonClick (btnText){
    const lastChar = text.value.slice(-1);
    if( text.value == "" && dontStartOpr.includes(btnText))
         return;
    if( operators.includes(lastChar) && operators.includes.btnText) 
        return;
    text.value += btnText;
}

valueBtns.forEach(btn => {
    btn.onclick = () => handleButtonClick(btn.textContent)
})

mathOp.forEach(btn => {
    btn.onclick = () => handleButtonClick(btn.textContent)
})

delBtn.onclick = () => text.value = text.value.slice(0, -1)

clBtn.onclick = () => text.value = ""

result.onclick = () => text.value = eval(text.value)

