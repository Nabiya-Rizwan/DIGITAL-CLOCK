let hours =document.getElementById("hours");
let min =document.getElementById("min");
let sec =document.getElementById("sec");



setInterval(()=>{
    let tdydate = new Date();

hours.innerHTML = tdydate.getHours();
    min.innerHTML = tdydate.getMinutes();
    sec.innerHTML = tdydate.getSeconds();
},1000);