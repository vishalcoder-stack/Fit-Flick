let slides = document.querySelectorAll(".slide");
let index = 0;

function autoSlide(){
    slides.forEach((slide)=>{
        slide.classList.remove("active");
    });

    index++;

    if(index >= slides.length){
        index = 0;
    }

    slides[index].classList.add("active");
}

// Change image every 3 seconds
setInterval(autoSlide, 3000);