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

        li.className = "list-group-item";

        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.className = "form-check-input me-2";


        checkbox.addEventListener("change", ()=>{

            if(checkbox.checked){

                li.style.textDecoration = "line-through";

                li.style.color = "pink";

            }else{

                li.style.textDecoration = "none";

                li.style.color = "black";

            }

        });


        let texto = document.createElement("span");

        texto.innerText = tarefa;


        let btnRemover = document.createElement("button");

        btnRemover.innerText = "Remover";

        btnRemover.className = "btn btn-danger btn-sm ms-2";


        btnRemover.addEventListener("click", ()=>{

            li.remove();

        });


        li.appendChild(checkbox);

        li.appendChild(texto);

        li.appendChild(btnRemover);

        lista.appendChild(li);

        inputTarefa.value = "";

        mensagem.innerText = "Tarefa adicionada com sucesso";

        mensagem.className = "text-success fw-bold";

    }

})