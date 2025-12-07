const image_holders = document.querySelectorAll(".sell_image_holder");
const photo_inputs = document.querySelectorAll(".photo_input");
const add_btn = document.querySelector(".add_parameter");
const htmlParameter = `<div class="parameter_holder">
                            <h3 class="parameter_header">Название параметра</h3>
                            <input class="parameter_input param_name" type="text" placeholder="Местоположение">
                        </div>
                        <div class="parameter_holder">
                            <h3 class="parameter_header">Описание</h3>
                            <input class="parameter_input param_desc" type="text" placeholder="Ул. Шевченко 12А">
                        </div>`;
let images = [];

photo_inputs.forEach(el => {
    el.addEventListener("change", item => {
        let curent_item = item.target;
        console.log(`url(../data/flats/${curent_item.files[0].name.split("_")[0]}/${curent_item.files[0].name})`);
        curent_item.parentNode.style.backgroundImage = `url(../data/flats/${curent_item.files[0].name})`;
        images[curent_item.dataset.photo-1] = curent_item.files[0].name;
    });
});

add_btn.addEventListener("click", el => {
    el.preventDefault();

    parameters_form.insertAdjacentHTML('beforeend', htmlParameter);
});
