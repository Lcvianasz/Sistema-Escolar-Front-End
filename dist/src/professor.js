var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var _a, _b;
const API_URL = "http://localhost:8080";
// ---------------- USUÁRIO ----------------
const usuarioStr = localStorage.getItem("usuario");
if (!usuarioStr) {
    window.location.href = "/html/login.html";
    throw new Error("Usuário não autenticado");
}
// ✅ nome diferente pra evitar conflito global
const usuarioLogadoObj = JSON.parse(usuarioStr);
// valida role
if (usuarioLogadoObj.role !== "PROFESSOR") {
    alert("Acesso negado! Área restrita para professores.");
    if (usuarioLogadoObj.role === "ADMIN") {
        window.location.href = "admin.html";
    }
    else {
        window.location.href = "/html/login.html";
    }
    throw new Error("Acesso negado");
}
// ---------------- UI HEADER ----------------
const usuarioLogadoProf = document.getElementById("usuarioLogado");
if (usuarioLogadoProf) {
    usuarioLogadoProf.textContent =
        `${(_a = usuarioLogadoObj.nome) !== null && _a !== void 0 ? _a : usuarioLogadoObj.email} (Professor)`;
}
// ---------------- ESTADO ----------------
let professorId = null;
// ---------------- API ----------------
function buscarProfessorPorEmail(email) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch(`${API_URL}/professores/email/${email}`);
            if (!response.ok)
                return null;
            return yield response.json();
        }
        catch (error) {
            console.error("Erro ao buscar professor:", error);
            return null;
        }
    });
}
function buscarDisciplinasDoProfessor() {
    return __awaiter(this, void 0, void 0, function* () {
        if (!professorId)
            return [];
        try {
            const response = yield fetch(`${API_URL}/professores/${professorId}/disciplinas`);
            if (!response.ok)
                return [];
            return yield response.json();
        }
        catch (error) {
            console.error("Erro ao buscar disciplinas:", error);
            return [];
        }
    });
}
function listarAlunos() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch(`${API_URL}/alunos?size=100`);
            if (!response.ok)
                return [];
            const data = yield response.json();
            return data.content || data;
        }
        catch (error) {
            console.error("Erro ao buscar alunos:", error);
            return [];
        }
    });
}
function lancarNota(alunoId, disciplinaId, bimestre, valor, faltas) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch(`${API_URL}/professores/lancar-nota`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ alunoId, disciplinaId, bimestre, valor, faltas })
            });
            return response.ok;
        }
        catch (error) {
            console.error("Erro ao lançar nota:", error);
            return false;
        }
    });
}
// ---------------- UI ----------------
function carregarDisciplinas() {
    return __awaiter(this, void 0, void 0, function* () {
        const container = document.getElementById("disciplinas-lista");
        if (!container)
            return;
        const disciplinas = yield buscarDisciplinasDoProfessor();
        if (disciplinas.length === 0) {
            container.innerHTML = "<p>Nenhuma disciplina associada a você.</p>";
            return;
        }
        container.innerHTML = `
        <div class="disciplinas-grid">
            ${disciplinas.map(d => `
                <div class="disciplina-card">
                    <h3>📖 ${d.nome}</h3>
                    <p>Carga Horária: ${d.cargaHoraria}h</p>
                </div>
            `).join("")}
        </div>
    `;
    });
}
function carregarSelectDisciplinas() {
    return __awaiter(this, void 0, void 0, function* () {
        const select = document.getElementById("disciplina");
        if (!select)
            return;
        const disciplinas = yield buscarDisciplinasDoProfessor();
        select.innerHTML = '<option value="">Selecione uma disciplina</option>';
        disciplinas.forEach(d => {
            const option = document.createElement("option");
            option.value = d.id.toString();
            option.textContent = d.nome;
            select.appendChild(option);
        });
    });
}
function carregarSelectAlunos() {
    return __awaiter(this, void 0, void 0, function* () {
        const select = document.getElementById("aluno");
        if (!select)
            return;
        const alunos = yield listarAlunos();
        select.innerHTML = '<option value="">Selecione um aluno</option>';
        alunos.forEach(a => {
            const option = document.createElement("option");
            option.value = a.id.toString();
            option.textContent = `${a.nome} (${a.matricula})`;
            select.appendChild(option);
        });
    });
}
function mostrarMensagem(texto, tipo) {
    const msgDiv = document.getElementById("mensagem");
    if (!msgDiv)
        return;
    msgDiv.textContent = texto;
    msgDiv.className = `mensagem ${tipo}`;
    msgDiv.style.display = "block";
    setTimeout(() => {
        msgDiv.style.display = "none";
    }, 3000);
}
// ---------------- FORM ----------------
const formLancarNota = document.getElementById("formLancarNota");
if (formLancarNota) {
    formLancarNota.addEventListener("submit", (e) => __awaiter(void 0, void 0, void 0, function* () {
        e.preventDefault();
        const disciplinaId = Number(document.getElementById("disciplina").value);
        const alunoId = Number(document.getElementById("aluno").value);
        const bimestre = Number(document.getElementById("bimestre").value);
        const valor = Number(document.getElementById("nota").value);
        const faltas = Number(document.getElementById("faltas").value) || 0;
        if (!disciplinaId || !alunoId || !bimestre || isNaN(valor)) {
            mostrarMensagem("Preencha todos os campos!", "erro");
            return;
        }
        if (valor < 0 || valor > 10) {
            mostrarMensagem("Nota deve ser entre 0 e 10!", "erro");
            return;
        }
        const ok = yield lancarNota(alunoId, disciplinaId, bimestre, valor, faltas);
        if (ok) {
            mostrarMensagem("Nota lançada com sucesso!", "sucesso");
            formLancarNota.reset();
        }
        else {
            mostrarMensagem("Erro ao lançar nota!", "erro");
        }
    }));
}
// ---------------- TABS ----------------
const tabs = document.querySelectorAll(".tab-btn");
tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        var _a, _b, _c;
        const tabId = tab.getAttribute("data-tab");
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        document.querySelectorAll(".tab-conteudo")
            .forEach(c => c.classList.remove("active"));
        if (tabId === "disciplinas") {
            (_a = document.getElementById("tab-disciplinas")) === null || _a === void 0 ? void 0 : _a.classList.add("active");
            carregarDisciplinas();
        }
        else if (tabId === "lancar-notas") {
            (_b = document.getElementById("tab-lancar-notas")) === null || _b === void 0 ? void 0 : _b.classList.add("active");
            carregarSelectDisciplinas();
            carregarSelectAlunos();
        }
        else if (tabId === "turmas") {
            (_c = document.getElementById("tab-turmas")) === null || _c === void 0 ? void 0 : _c.classList.add("active");
        }
    });
});
// ---------------- LOGOUT ----------------
(_b = document.getElementById("btnLogout")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", () => {
    localStorage.removeItem("usuario");
    window.location.href = "/html/login.html";
});
// ---------------- INIT ----------------
function inicializar() {
    return __awaiter(this, void 0, void 0, function* () {
        const email = usuarioLogadoObj.email;
        const professor = yield buscarProfessorPorEmail(email);
        if (professor) {
            professorId = professor.id;
            if (usuarioLogadoProf) {
                usuarioLogadoProf.textContent = `${professor.nome} (Professor)`;
            }
        }
        else {
            console.warn("Professor não encontrado:", email);
        }
        yield carregarDisciplinas();
    });
}
inicializar();
export {};
