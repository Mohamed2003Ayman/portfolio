let allSections = document.querySelectorAll("section");
let allNavLinks = document.querySelectorAll("nav a");
let btn = document.getElementById("theme-toggle-button");
let html = document.querySelector("html");
let setting = document.getElementById("settings-toggle");



window.addEventListener("scroll", function () {
    let itemSEction;
    for (let i = 0; i < allSections.length; i++) {
        if (this.scrollY >= allSections[i].offsetTop) {
            itemSEction = allSections[i].getAttribute("id");
        }
    }
    for (let i = 0; i < allNavLinks.length; i++) {
        if (allNavLinks[i].getAttribute("href") == `#${itemSEction}`) {
            allNavLinks[i].classList.add("active");
        } else {
            allNavLinks[i].classList.remove("active");
        }
    }
});



btn.addEventListener("click", function () {
    html.classList.toggle("dark")

});

setting.addEventListener("click", function () {
    document.getElementById("settings-sidebar").classList.toggle("translate-x-full")
});


var widthCard = document.querySelector(".testimonial-card").offsetWidth
console.log( widthCard );

var index = 0

document.getElementById("next-testimonial").addEventListener("click", function () {
    index++
    if (index==4) {
        index = 0
    }
      update()

})
    

    function update() {
        document.getElementById("testimonials-carousel").style.transform=`translateX(${widthCard*index}px)`
    }
        document.getElementById("prev-testimonial").addEventListener("click", function () {
    index--
    if (index < 0) {
        index = 3
    }
        update()

})
