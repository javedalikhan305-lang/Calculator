let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn")
let clearBtn = document.getElementById("clear")


buttons.forEach( btn =>{
    btn.addEventListener("click" ,() =>{

        let value = btn.textContent ; 

        if (value === "="){
            try{
                display.value = eval(display.value);
            }
            catch{
                display.value = "Error";
            }
        }
        else{
            if( display.value ==="Error") display.value = "";
             display.value += value
        }
     
    });
});

console.log()
clearBtn.addEventListener("click" , () =>{
    display.value = "";
})

