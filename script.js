const motivationMessages = [
  "Ти можеш більше, ніж думаєш — просто зроби перший крок!",
  "Кожна маленька дія наближає тебе до великої мети.",
  "Не чекай ідеального моменту — створи його сам.",
  "Помилки — це сходинки до успіху, а не перепони.",
  "Віра в себе — твій головний інструмент для досягнень.",
  "Щодня ти стаєш кращим, ніж був учора.",
  "Сьогодні — найкращий день, щоб почати діяти.",
  "Успіх приходить до тих, хто не здається."
];
const stopBtn = document.getElementById("stop")
const refreshBtn = document.getElementById("refresh") 
const clearBtn = document.getElementById("clear")
const messages = document.getElementById("messages")
let interval = null;
let index = 0
function createMessage(){
    const p = document.createElement("p")
    p.classList.add("message")
    p.textContent = motivationMessages[index]
    index = (index+1)%motivationMessages.length
    console.log(index);
    
    messages.append(p)
}
function startTimer(){
    interval = setInterval(createMessage, 2000);
}
function clearMessages(){
    messages.replaceChildren()
}
function stopTimer(){
    clearInterval(interval)
    interval = null
}
function refreshTimer(){
    stopTimer()
    startTimer()
}
startTimer()
clearBtn.addEventListener("click" , clearMessages)
stopBtn.addEventListener("click" , stopTimer)
refreshBtn.addEventListener("click" , refreshTimer)

