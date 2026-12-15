let parent = document.getElementById("parent");
let child = document.getElementById("child");
let text = document.getElementById("text");

let progress = 0;

let loading = setInterval(()=>{
    if(progress <=500){
        progress+=50;
        child.style.width =`${progress}px`
        text.innerText = `Loading...${progress/5}%`;
    }else{
        clearInterval(loading);
        text.innerText = `Loading Complete!`
    }   
},1000);