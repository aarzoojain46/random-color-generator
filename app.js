let btn=document.querySelector("button");

btn.addEventListener("click", function() {
    let h3=document.querySelector("h3");
    let color = getRandomColor();
    h3.innerText=color;
    let div=document.querySelector("div");
    div.style.backgroundColor=color;
    console.log("Generated color:", color);
});

function getRandomColor(){
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);

    return `rgb(${red}, ${green}, ${blue})`;
}