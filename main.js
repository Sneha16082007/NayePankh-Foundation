const toggle =
document.getElementById("themeToggle");

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark");
}

toggle.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
localStorage.setItem("theme","dark");
}
else{
localStorage.setItem("theme","light");
}
});

window.addEventListener("scroll",()=>{

const scrollTop=
document.documentElement.scrollTop;

const scrollHeight=
document.documentElement.scrollHeight-
document.documentElement.clientHeight;

const progress=
(scrollTop/scrollHeight)*100;

document.getElementById("progressBar")
.style.width=progress+"%";
});