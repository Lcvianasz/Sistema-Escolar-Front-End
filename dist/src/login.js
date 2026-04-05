"use strict";
//export {};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const apiUrl = "http://localhost:8080/auth/login";
const formLogin = document.getElementById("formLogin");
formLogin.addEventListener("submit", login);
function login(event) {
    return __awaiter(this, void 0, void 0, function* () {
        event.preventDefault();
        const email = document.getElementById("email").value;
        const senha = document.getElementById("senha").value;
        if (!email || !senha) {
            alert("preencha todos os campos!");
            return;
        }
        try {
            const response = yield fetch(apiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, senha })
            });
            if (!response.ok) {
                alert("Email ou senha inválidos");
                return;
            }
            const data = yield response.json();
            localStorage.setItem("usuario", JSON.stringify(data));
            localStorage.setItem("role", data.role);
            alert("Login realizado com sucesso!");
            if (data.role === "ADMIN" || data.role === "admin" || data.role === "Admin") {
                window.location.href = "admin.html";
            }
            else if (data.role === "ALUNO" || data.role === "aluno" || data.role === "Aluno") {
                window.location.href = "aluno.html";
            }
            else if (data.role === "PROFESSOR" || data.role === "professor" || data.role === "Professor") {
                window.location.href = "professor.html";
            }
            else {
                alert("Tipo de usuario desconhecido: " + data.role);
            }
        }
        catch (error) {
            console.error(error);
            alert("Erro ao conectar no servidor!");
        }
    });
}
