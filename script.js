let texto = document.querySelector("#texto");

let botao = document.querySelector("#botao");


botao.addEventListener("click", ()=>{

    texto.innerText = "Texto alterado com JavaScript!";

});