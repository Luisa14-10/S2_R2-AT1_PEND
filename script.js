let nome = document.querySelector("#nome");

let botao = document.querySelector("#botao");

let mensagem = document.querySelector("#mensagem");


botao.addEventListener("click", ()=>{

    let nomeInput = nome.value;

    mensagem.innerText = "Olá, " + nomeInput + "! Seja bem vindo.";

})