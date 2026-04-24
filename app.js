setInterval(createSnow,20)
function createSnow(){
    const snow=document.createElement("i");
    snow.classList.add("fa-solid")
    snow.classList.add("fa-droplet")
    snow.style.left=Math.random()*window.innerWidth + "px";
    snow.style.animationDuration=Math.random()*1+1+ "s";
    snow.style.opacity=Math.random()
    snow.style.fontSize=Math.random()*5+5+"s";
    document.body.append(snow);
    setTimeout(()=>{
        snow.remove()
    },3000)
}