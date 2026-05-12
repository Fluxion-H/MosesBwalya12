let greeting = document.getElementById("greeting")
if(greeting){let hour = new Date().getHours();
    if(hour < 12)
        greeting.innerHTML="GoodMorning!";
    else if (hour < 18)
        greeting.innerHTML="GoodAfternoon!";
    else greeting.innerHTML="GoodEvening!";
}

function changeMessage(){
    document.getElementById("Message").innerHTML="Thanks for visiting my website!";
}

function submitForm(){
    document.getElementById("formMsg").innerHTML="Message sent successfully!";
    return false;
}