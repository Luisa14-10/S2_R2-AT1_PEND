let inputTarefa = document.querySelector("#inputTarefa");
let botao = document.querySelector("#btnAdicionar");
let lista = document.querySelector("#listaTarefas");
let mensagem = document.querySelector("#mensagem");


botao.addEventListener("click", ()=>{
    let tarefa = inputTarefa.value;
    mensagem.innerText = "";
    if(tarefa === ""){
        mensagem.innerText = "Tarefa vazia!";
        mensagem.className = "text-danger fw-bold";
    }else{
        let li = document.createElement("li");
        li.innerText = tarefa;
        li.className = "list-group-item";
        lista.appendChild(li);
        inputTarefa.value = "";
        mensagem.innerText = "Tarefa adicionada com sucesso";
        mensagem.className = "text-success fw-bold";

    }

});