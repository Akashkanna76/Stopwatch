let [hours,minutes,seconds,milliseconds]=[0,0,0,0];
let int=null;
let timeRef=document.getElementsByClassName("timerDisplay")[0];

document.getElementById("startTimer").addEventListener("click",()=>{
    if(int !==null){
        clearInterval(int);
    }
    int=setInterval(displayTimer,10);
});

document.getElementById("pauseTimer").addEventListener("click",()=>{
    clearInterval(int);
})

document.getElementById("resetTimer").addEventListener("click",()=>{
    clearInterval(int);
    [hours,minutes,seconds,milliseconds]=[0,0,0,0];
    timeRef.innerHTML="00:00:00:000";
})

function displayTimer(){
    milliseconds+=10;
    if(milliseconds==1000){
        milliseconds=0;
        seconds++;
        if(seconds==60){
            seconds=0;
            minutes++;
            if(minutes==60){
                minutes=0;
                hours++;
            }
        }
    }
    let h= hours<10 ? "0"+hours:hours;
    let s= seconds<10 ? "0"+seconds:seconds;
    let m= minutes<10 ? "0"+minutes:minutes;
    let ms=milliseconds<10 ? "00"+milliseconds:milliseconds<100 ? "0"+milliseconds:milliseconds;
    
    timeRef.innerHTML=`${h}:${m}:${s}:${ms}`;
}

