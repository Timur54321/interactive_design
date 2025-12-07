const file_input = document.querySelector("#file-input");
const img_btn = document.querySelector(".load_image--btn");

let b_img = undefined;

file_input.addEventListener("change", el => {
    img_btn.style.backgroundImage = `url(../data/users/${el.target.files[0].name})`;
    b_img = el.target.files[0].name;
    img_btn.innerHTML = "";
});