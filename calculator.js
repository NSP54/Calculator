let string = " "

let buttons = document.querySelectorAll("button")


Array.from(buttons).forEach((each)=>{
    each.addEventListener("click",(e)=>{
        if(e.target.innerHTML == "="){
            string = eval(string);
            document.querySelector("input").value="ANS: "+string;

        }else if(e.target.innerHTML == "AC"){
            string = " ";
            document.querySelector("input").value = string;

        }else if(e.target.innerHTML == "Back"){
            string = string.slice(0,-1);
            document.querySelector("input").value=string;

        }else{
        console.log(e.target)
        string = string + e.target.innerHTML;
        document.querySelector("input").value = string;
        }
    })
})
