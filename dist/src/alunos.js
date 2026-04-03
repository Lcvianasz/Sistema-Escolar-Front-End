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
const alunoId = 1; // depois você pode pegar do login
function carregarBoletim() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch(`http://localhost:8080/alunos/${alunoId}/boletim`);
            const dados = yield response.json();
            const tabela = document.querySelector("#tabelaBoletim tbody");
            tabela.innerHTML = "";
            dados.forEach((item) => {
                const linha = document.createElement("tr");
                linha.innerHTML = `
        <td>${item.materia}</td>
        <td>${item.nota}</td>
        <td>${item.faltas}</td>
        <td style="color: ${item.situacao === "APROVADO" ? "green" : "red"}; font-weight: bold;">
          ${item.situacao}
        </td>
      `;
                tabela.appendChild(linha);
            });
        }
        catch (error) {
            console.error("Erro ao carregar boletim:", error);
        }
    });
}
carregarBoletim();
