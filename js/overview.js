const left_buttons = document.querySelectorAll(".left_one");
const right_buttons = document.querySelectorAll(".right_one");
const nav_items = document.querySelectorAll(".navigation_item");
const rooms = document.querySelectorAll(".room_count");
const filters = document.querySelectorAll(".filter_floor");
const login_btn = document.querySelector("#login_btn");
const black_overlay = document.querySelector(".black_overlay");
const login_box = document.querySelector(".login_box");
const close_icon_l = document.querySelector(".close_icon_login");
const appartment_items = document.querySelectorAll(".coolButton");
const userLink = document.querySelector(".user_name");
const what = document.querySelector("#pushthat");

appartment_items.forEach(el => {
    el.addEventListener("click", function(event) {
        window.location.href = "/object.html"
    });
});

userLink.addEventListener("click", function() {
    window.location.href = "/profile.html";
});

what.addEventListener("click", () => {
    window.location.href = "/sell.html";
});

left_buttons.forEach(el => {
    el.parentNode.children[0].style.transform = "translate(0%)";
    el.addEventListener("click", btn => {
        let cur_element = btn.target.parentNode.parentNode.children[0];
        let cur_slide = cur_element.dataset.slide;

        if (!cur_slide) {
            cur_element = btn.target.parentNode.children[0];
            cur_slide = cur_element.dataset.slide;
        }
        
        if (cur_slide > 1) {
            cur_element.dataset.slide = --cur_slide;
            cur_element.style.transform = `translateX(${cur_slide*(-25)+25}%)`;
        }
    });
});

right_buttons.forEach(el => {
    el.parentNode.children[0].style.transform = el.parentNode.children[0].style.transform = "translate(0%)";
    el.addEventListener("click", btn => {
        let cur_element = btn.target.parentNode.parentNode.children[0];
        let cur_slide = cur_element.dataset.slide;
        if (!cur_slide) {
            cur_element = btn.target.parentNode.children[0];
            cur_slide = cur_element.dataset.slide;
        }        

        if (cur_slide < 4)
        {
            cur_element.dataset.slide = ++cur_slide;
            cur_element.style.transform = `translateX(${cur_slide*(-25)+25}%)`;
        }
    });
});

nav_items.forEach(el => {
    el.addEventListener("click", btn => {
        document.querySelector(".active_nav_item").classList.toggle("active_nav_item");
        btn.target.classList.toggle("active_nav_item");
    });
});

rooms.forEach(el => {
    el.addEventListener("click", btn => {
        btn.target.classList.toggle("filter_active");
    });
});

filters.forEach(el => {
    el.addEventListener("click", btn => {
        btn.target.classList.toggle("floor_active");
    });
});

login_btn.addEventListener("click", el => {
    el.preventDefault();
    [black_overlay, login_box].forEach(el => el.classList.remove("display_none"));
});

close_icon_l?.addEventListener("click", function(el) {
    el.preventDefault();
    [black_overlay, login_box].forEach(el => el.classList.add("display_none"));
});


