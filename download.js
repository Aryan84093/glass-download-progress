let count = 0;
let sec = 10;
let progress_bar = document.querySelector(".fill");
let text = document.querySelector("#text");
let download = document.querySelector("h3");
let timer = setInterval(()=>{
    if(count<=100){
        progress_bar.style.width=`${count}%`;
        text.textContent=`${count}%`;
        count++;
    }
    else{
        download.textContent="Downloaded"
        clearInterval(timer);
    }
},50);