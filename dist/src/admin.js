"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
console.log("Admin Carreagado!");
//export {};
const apiAlunos = "http://localhost:8080/alunos";
const form = document.getElementById("formAluno");
const lista = document.getElementById("listaAluno");
const bntLogout = document.getElementById("bntLogout");
const usuario = localStorage.getItem("usuario");
if (!usuario) {
    window.location.href = "/html/login.html";
}
const user = JSON.parse(usuario);
const usuarioLogado = document.getElementById("usuarioLogado");
usuarioLogado.textContent = user.email + " (" + user.role + ")";
function listarAlunos() {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetch(apiAlunos);
        const data = yield response.json();
        const alunos = data.content || data;
        lista.innerHTML = "";
        alunos.forEach((aluno) => {
            const li = document.createElement("li");
            li.innerHTML = ` ${aluno.nome} - ${aluno.idade} anos - ${aluno.email} - ${aluno.matricula} 
        <button onclick="deletar(${aluno.id})">Excluir</button> `;
            lista.appendChild(li);
        });
    });
}
form.addEventListener("submit", (e) => __awaiter(void 0, void 0, void 0, function* () {
    e.preventDefault();
    const aluno = {
        nome: document.getElementById("nome").value,
        idade: Number(document.getElementById("idade").value),
        email: document.getElementById("email").value,
        matricula: document.getElementById("matricula").value
    };
    yield fetch(apiAlunos, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(aluno)
    });
    alert("Aluno cadastrado!");
    form.reset();
    listarAlunos();
}));
function deletar(id) {
    return __awaiter(this, void 0, void 0, function* () {
        yield fetch(`${apiAlunos}/${id}`, {
            method: "DELETE"
        });
        alert("Aluno removido!");
        listarAlunos();
    });
}
bntLogout.addEventListener("click", () => {
    localStorage.removeItem("usuario");
    window.location.href = "/html/login.html";
});
listarAlunos();
