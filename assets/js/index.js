
//start of nav links
var sections = document.querySelectorAll("section");

// button of dark and light mode
var button = document.querySelector("#theme-toggle-button");
var htmlElement = document.documentElement;
// end of button of dark and light mode
var btn = document.querySelectorAll(".portfolio-filter"); 
var portfolioItems = document.querySelectorAll(".portfolio-item");
// start of navs and tabs 
var btn = document.querySelectorAll(".portfolio-filter") // nodelist
var btnImages = document.querySelectorAll("#portfolio-grid"); 
// start of carousel 
var nextBtn = document.querySelector("#next-testimonial")
var prevBtn = document.querySelector("#prev-testimonial")
var carousel = document.querySelector("#testimonials-carousel");
var items = document.querySelectorAll(".testimonial-card");
var indicators = Array.from(document.querySelectorAll(".carousel-indicator"));
var currentIndex = 0
// end of  of carousel 

// button of scroll at end of page
var scrollButton = document.querySelector("#scroll-to-top");

// start of nav links
window.addEventListener("DOMContentLoaded", function()  {
    scrollTracker(); 
});

function scrollTracker() {
    var currentYScroll = window.scrollY;

    for (var i = 0; i < sections.length; i++) {
        var section = sections[i];
        var sectionHeight = section.offsetHeight;
        var sectionTop = section.offsetTop - 150; 
        var id = section.getAttribute("id");
        
        var currentNavLink = document.querySelector(`.nav-links a[href='#${id}']`);

        if (currentNavLink) {
            if (currentYScroll > sectionTop && currentYScroll <= sectionTop + sectionHeight) {
                currentNavLink.classList.add("active");
                
            } else {
                currentNavLink.classList.remove("active");
            }
        }
    }
}

window.addEventListener("scroll", scrollTracker);


// end of nav links

// dark and light mode
button.addEventListener("click", function() {
    htmlElement.classList.toggle("dark");
});

//  start of navs and tabs 
for (var i = 0; i < btn.length; i++) {
    btn[i].addEventListener("click", function(e) {
        var clickedBtn = e.currentTarget;

        for (var k = 0; k < btn.length; k++) {
            btn[k].classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
            btn[k].setAttribute("aria-pressed", "false");
            
            btn[k].classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
        }

        clickedBtn.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
        clickedBtn.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
        clickedBtn.setAttribute("aria-pressed", "true");

        var filterValue = clickedBtn.getAttribute("data-filter");
        for (var j = 0; j < portfolioItems.length; j++) {
            var item = portfolioItems[j];
            if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        } 
    });
}
// end of navs and tabs 
// start of carousel
// events
nextBtn.addEventListener("click", function(){
    nextSlide();
})
prevBtn.addEventListener("click", function(){
    prevSlide();
})


function nextSlide() {

    currentIndex++;

    if (currentIndex > items.length - 3) {

        currentIndex = 0;

    }

    carousel.style.transform =
        `translateX(${currentIndex * 33.333}%)`;

    updateIndicators();

}
function prevSlide() {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = items.length - 3;

    }

    carousel.style.transform =
        `translateX(${currentIndex * 33.333}%)`;

    updateIndicators();

}

function updateIndicators() {
    for (var i = 0; i < indicators.length; i++) {
        indicators[i].classList.remove("bg-accent", "bg-slate-400", "dark:bg-slate-600");
        
        indicators[i].classList.add("bg-slate-400");
    }

    var activeIndex = currentIndex % indicators.length;

    if (indicators[activeIndex]) {
        indicators[activeIndex].classList.remove("bg-slate-400");
        indicators[activeIndex].classList.add("bg-accent");
    }
}
for (var i = 0; i < indicators.length; i++) {
    indicators[i].addEventListener("click", function () {
        
        currentIndex = indicators.indexOf(this);
        
        carousel.style.transform = `translateX(${currentIndex * 33.333}%)`;
        
        updateIndicators();
    });
}
updateIndicators();
// end of carousel

// scroll  scroll at end of page to top
window.addEventListener("scroll" , function(){
if ( scrollY > 300){
    scrollButton.classList.remove("opacity-0", "invisible")

}else{
scrollButton.classList.add("opacity-0", "invisible")

}
})
scrollButton.addEventListener("click" ,function(){
window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });    
})
// end of scroll  scroll at end of page to top






var myForm = document.getElementById("contact-form");

myForm.addEventListener("submit", function(e) {
    e.preventDefault(); 
    
});

// start of sidebar
var sidebar = document.getElementById("settings-sidebar");

var settingsBtn = document.querySelector(".fa-sliders")?.closest("button")

                   || document.querySelector(".fa-gear")?.closest("button");

var closeBtn = document.getElementById("close-settings");

function openSidebar() {

  sidebar.classList.remove("translate-x-full");

  sidebar.classList.add("translate-x-0");

  sidebar.setAttribute("aria-hidden", "false");

 settingsBtn.style.right = "320px";


}



function closeSidebar() {

  sidebar.classList.add("translate-x-full");

  sidebar.classList.remove("translate-x-0");

  sidebar.setAttribute("aria-hidden", "true");
  settingsBtn.style.right = "";

}

settingsBtn.addEventListener("click", function(){
    openSidebar()
});

closeBtn.addEventListener("click", function(){
    closeSidebar()
}); 

// end of sidebar

// fonts 
var fontBtn = document.querySelectorAll(".font-option");
for ( var i = 0 ; i < fontBtn.length ; i++){
    fontBtn[i].addEventListener("click" ,function(){
    var fontName = this.getAttribute("data-font");
    document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    document.body.classList.add(`font-${fontName}`);
    for (var j = 0; j < fontBtn.length; j++) {
            fontBtn[j].classList.remove("active");
        }
        this.classList.add("active");
    })
}
// end of fonts
// pallet color 


var themeData = [
    { title: "Purple Blue", primary: "#6366f1", secondary: "#8b5cf6" },
    { title: "Pink Orange", primary: "#ec4899", secondary: "#f97316" },
    { title: "Green Emerald", primary: "#10b981", secondary: "#059669" },
    { title: "Blue Cyan", primary: "#3b82f6", secondary: "#06b6d4" },
    { title: "Red Rose", primary: "#ef4444", secondary: "#f43f5e" },
    { title: "Amber Orange", primary: "#f59e0b", secondary: "#ea580c" }
];

var grid = document.getElementById("theme-colors-grid");
var resetBtn = document.getElementById("reset-settings");

for (var i = 0; i < themeData.length; i++) {
    (function(item, index) {
        var btn = document.createElement("button");
        btn.className = "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 shadow-sm";
        btn.style.background = "linear-gradient(135deg, " + item.primary + ", " + item.secondary + ")";
        
        btn.addEventListener("click", function() {
            applyTheme(item, btn);
            localStorage.setItem("selected-theme-index", index);
        });
        grid.appendChild(btn);
    })(themeData[i], i);
}

function applyTheme(data, activeBtn) {
    if (!data) {
        document.documentElement.style.removeProperty('--color-primary');
        document.documentElement.style.removeProperty('--color-secondary');
        
        var coloredElements = document.querySelectorAll(".theme-text");
        for (var i = 0; i < coloredElements.length; i++) { coloredElements[i].style.color = ""; }
        
        var btns = document.querySelectorAll("button:not(.font-option):not(#theme-colors-grid button):not(#reset-settings):not(#close-settings)");
        for (var i = 0; i < btns.length; i++) { 
            btns[i].style.backgroundImage = ""; 
            btns[i].style.color = ""; 
        }
        
        document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
        document.body.classList.add("font-tajawal");
        
        var fontBtns = document.querySelectorAll(".font-option");
        for (var i = 0; i < fontBtns.length; i++) {
            fontBtns[i].classList.remove("active");
            if (fontBtns[i].getAttribute("data-font") === "tajawal") {
                fontBtns[i].classList.add("active");
            }
        }
        
        var navLinks = document.querySelectorAll("nav a, .navbar a");
        for (var i = 0; i < navLinks.length; i++) {
            navLinks[i].style.removeProperty('color');
            navLinks[i].style.borderBottomColor = "";
        }
        
        var gridBtns = document.querySelectorAll("#theme-colors-grid button");
        for (var i = 0; i < gridBtns.length; i++) {
            gridBtns[i].classList.remove("ring-2", "ring-primary", "ring-offset-2");
        }
        
        localStorage.removeItem("selected-theme-index");
        return;
    }

    document.documentElement.style.setProperty('--color-primary', data.primary);
    document.documentElement.style.setProperty('--color-secondary', data.secondary);

    var coloredElements = document.querySelectorAll(".theme-text");
    for (var i = 0; i < coloredElements.length; i++) {
        if (coloredElements[i].closest('#settings-sidebar') || coloredElements[i].classList.contains('theme-toggle-circle')) continue;
        coloredElements[i].style.color = data.primary;
    }

var fontOptionElements = document.querySelectorAll(".font-option span");
    for (var i = 0; i < fontOptionElements.length; i++) {
        fontOptionElements[i].style.color = "#ffffff"; 
    }
    
    var checkIcons = document.querySelectorAll(".font-option i.fa-check-circle");
    for (var i = 0; i < checkIcons.length; i++) {
        checkIcons[i].style.color = data.primary; 
    }
    var activeLinks = document.querySelectorAll("nav .active, .navbar .active");
    for (var i = 0; i < activeLinks.length; i++) {
        if (activeLinks[i].closest('#settings-sidebar')) continue;
        activeLinks[i].style.color = data.primary;
        activeLinks[i].style.borderBottomColor = data.primary;
    }

    var gridBtns = document.querySelectorAll("#theme-colors-grid button");
    for (var i = 0; i < gridBtns.length; i++) {
        gridBtns[i].classList.remove("ring-2", "ring-primary", "ring-offset-2");
    }
    if (activeBtn) activeBtn.classList.add("ring-2", "ring-primary", "ring-offset-2");
}
if (resetBtn) {
    resetBtn.addEventListener("click", function() { applyTheme(null, null); });
}

