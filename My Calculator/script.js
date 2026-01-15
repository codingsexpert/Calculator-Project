
let isOn = true;
const display = document.getElementById("display")
const buttons = document.querySelectorAll("button")


buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value  === "On/Off") {
            toggglePower()
            return;
        }

        if (!isOn) return;

        if (value === "AC") {
            allClear()
        }

        else if (value === "Delete") {
            deleteLast()
        }

        else if (value === "=") {
            calculate()
        }

        else {
            append(value);
        }

    })
})

function allClear(){
    display.innerText= "0"
}

function deleteLast(){
    if(display.innerText.length === 1){
        display.innerText = "0";
    }

    else{
        display.innerText=display.innerText.slice(0,-1);
    }

}

function toggglePower(){
    isOn = !isOn;
  if(isOn){
    display.innerText ="0"
  }
  else{
    display.innerText =""
  }

  
    }

function append(value){
    if(display.innerText === "0"){
        display.innerText = value
    }
    else{
        display.innerText += value;
    }
}

function calculate (){
    try{

    display.innerText = eval(display.innerText)
     }

     catch {
        display.innerText = "Error"
     }
}
