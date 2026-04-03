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
const apiUrl = "http://localhost:8080/auth/login";
const btn = document.getElementById("btnLogin");
btn.addEventListener("click", login);
function login() {
    return __awaiter(this, void 0, void 0, function* () {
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
            redirecionar(data.role);
        }
        catch (error) {
            console.error("Error", error);
            alert("Error ao consnectar no servidor!");
        }
    });
}
function redirecionar(role) {
    if (role === "ADMIN") {
        window.location.href = "admin.html";
    }
    else if (role === "ALUNO") {
        window.location.href = "alunos.html";
    }
    else if (role === "PROFESSOR") {
        window.location.href = "professor.html";
    }
    else {
        alert("Tipo de usuario desconhecido");
    }
}
