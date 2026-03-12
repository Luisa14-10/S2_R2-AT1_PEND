let item = document.querySelector("#item");
let botao = document.querySelector("#botao");
let lista = document.querySelector("#lista");


botao.addEventListener("click", ()=>{
    let textoItem = item.value;
    let li = document.createElement("li");
    li.innerText = textoItem;
    li.className = "list-group-item";
    lista.appendChild(li);

});