// NAVBAR COLOR CHANGE ON SCROLL

window.addEventListener("scroll", function(){

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.style.background = "#0f172a";

    }

    else{

        navbar.style.background = "#1e293b";

    }

});