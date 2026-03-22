let form = document.getElementById("loveform");

form.addEventListener('submit' ,function(e){
    e.preventDefault();

    let boy = document.getElementById("boy").value;
    let girl = document.getElementById("girl").value;

    let result = document.getElementById("result");
    let message = document.getElementById("message");

    let progress = document.getElementById("progress");

    if(boy === '' || girl === ''){
        result.textContent = "please enter both names!"
        return
    }
    result.textContent = "calculating... 💖";

    setTimeout(()=>{
        
    result.textContent = boy + " 💔 " +girl;

     let score = Math.floor(Math.random()*101);

    progress.style.width = score + "%";

    let text = "";

    if(score>80){
        text = "Perfect Match 💘";
    }
    else if(score>60){
        text = "Strong Love 💕"
    }
    else if(score>40){
        text = "Good Friendship 🙁"
    }
    else{
        text = "Maybe just friends 😅"
    }
    message.textContent = `Love Score: ${score}% - ${text}`;
    },1000);

    form.reset();
});
