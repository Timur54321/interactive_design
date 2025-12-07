const closesomething = document.querySelector("#close");
const purchase = document.querySelector("#purchase");
const complete = document.querySelector("#send");

closesomething.addEventListener("click", () => {
    document.querySelector("#cool_block").style.display = "none";
});

purchase.addEventListener("click", () => {
    document.querySelector("#cool_block").style.display = "flex";
});

complete.addEventListener("click", () => {
    alert("Заявка успешно сформирована");
    document.querySelector("#cool_block").style.display = "flex";
});