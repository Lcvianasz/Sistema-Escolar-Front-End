export {};

const API_URL = "http://localhost:8080";

interface Usuario {
    id: number;
    email: string;
    role: string;
    nome?: string;
}

interface Professor {
    id: number;
    nome: string;
    email: string;
    especialidade: string;
    telefone: string;
    disciplinasNomes: string[];
}

interface Disciplina {
    id: number;
    nome: string;
    cargaHoraria: number;
}

interface Aluno {
    id: number;
    nome: string;
    email: string;
    matricula: string;
}

// ---------------- USUÁRIO ----------------

const usuarioStr = localStorage.getItem("usuario");

if (!usuarioStr) {
    window.location.href = "/html/login.html";
    throw new Error("Usuário não autenticado");
}

// ✅ nome diferente pra evitar conflito global
const usuarioLogadoObj: Usuario = JSON.parse(usuarioStr);

// valida role
if (usuarioLogadoObj.role !== "PROFESSOR") {
    alert("Acesso negado! Área restrita para professores.");

    if (usuarioLogadoObj.role === "ADMIN") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "/html/login.html";
    }

    throw new Error("Acesso negado");
}

// ---------------- UI HEADER ----------------

const usuarioLogadoProf = document.getElementById("usuarioLogado");

if (usuarioLogadoProf) {
    usuarioLogadoProf.textContent =
        `${usuarioLogadoObj.nome ?? usuarioLogadoObj.email} (Professor)`;
}

// ---------------- ESTADO ----------------

let professorId: number | null = null;

// ---------------- API ----------------

async function buscarProfessorPorEmail(email: string): Promise<Professor | null> {
    try {
        const response = await fetch(`${API_URL}/professores/email/${email}`);
        if (!response.ok) return null;
        return await response.json();
    } catch (error) {
        console.error("Erro ao buscar professor:", error);
        return null;
    }
}

async function buscarDisciplinasDoProfessor(): Promise<Disciplina[]> {
    if (!professorId) return [];

    try {
        const response = await fetch(`${API_URL}/professores/${professorId}/disciplinas`);
        if (!response.ok) return [];
        return await response.json();
    } catch (error) {
        console.error("Erro ao buscar disciplinas:", error);
        return [];
    }
}

async function listarAlunos(): Promise<Aluno[]> {
    try {
        const response = await fetch(`${API_URL}/alunos?size=100`);
        if (!response.ok) return [];

        const data = await response.json();
        return data.content || data;
    } catch (error) {
        console.error("Erro ao buscar alunos:", error);
        return [];
    }
}

async function lancarNota(
    alunoId: number,
    disciplinaId: number,
    bimestre: number,
    valor: number,
    faltas: number
): Promise<boolean> {
    try {
        const response = await fetch(`${API_URL}/professores/lancar-nota`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ alunoId, disciplinaId, bimestre, valor, faltas })
        });

        return response.ok;
    } catch (error) {
        console.error("Erro ao lançar nota:", error);
        return false;
    }
}

// ---------------- UI ----------------

async function carregarDisciplinas() {
    const container = document.getElementById("disciplinas-lista");
    if (!container) return;

    const disciplinas = await buscarDisciplinasDoProfessor();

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
}

async function carregarSelectDisciplinas() {
    const select = document.getElementById("disciplina") as HTMLSelectElement | null;
    if (!select) return;

    const disciplinas = await buscarDisciplinasDoProfessor();

    select.innerHTML = '<option value="">Selecione uma disciplina</option>';

    disciplinas.forEach(d => {
        const option = document.createElement("option");
        option.value = d.id.toString();
        option.textContent = d.nome;
        select.appendChild(option);
    });
}

async function carregarSelectAlunos() {
    const select = document.getElementById("aluno") as HTMLSelectElement | null;
    if (!select) return;

    const alunos = await listarAlunos();

    select.innerHTML = '<option value="">Selecione um aluno</option>';

    alunos.forEach(a => {
        const option = document.createElement("option");
        option.value = a.id.toString();
        option.textContent = `${a.nome} (${a.matricula})`;
        select.appendChild(option);
    });
}

function mostrarMensagem(texto: string, tipo: string) {
    const msgDiv = document.getElementById("mensagem");
    if (!msgDiv) return;

    msgDiv.textContent = texto;
    msgDiv.className = `mensagem ${tipo}`;
    msgDiv.style.display = "block";

    setTimeout(() => {
        msgDiv.style.display = "none";
    }, 3000);
}

// ---------------- FORM ----------------

const formLancarNota = document.getElementById("formLancarNota") as HTMLFormElement | null;

if (formLancarNota) {
    formLancarNota.addEventListener("submit", async (e) => {
        e.preventDefault();

        const disciplinaId = Number((document.getElementById("disciplina") as HTMLSelectElement).value);
        const alunoId = Number((document.getElementById("aluno") as HTMLSelectElement).value);
        const bimestre = Number((document.getElementById("bimestre") as HTMLSelectElement).value);
        const valor = Number((document.getElementById("nota") as HTMLInputElement).value);
        const faltas = Number((document.getElementById("faltas") as HTMLInputElement).value) || 0;

        if (!disciplinaId || !alunoId || !bimestre || isNaN(valor)) {
            mostrarMensagem("Preencha todos os campos!", "erro");
            return;
        }

        if (valor < 0 || valor > 10) {
            mostrarMensagem("Nota deve ser entre 0 e 10!", "erro");
            return;
        }

        const ok = await lancarNota(alunoId, disciplinaId, bimestre, valor, faltas);

        if (ok) {
            mostrarMensagem("Nota lançada com sucesso!", "sucesso");
            formLancarNota.reset();
        } else {
            mostrarMensagem("Erro ao lançar nota!", "erro");
        }
    });
}

// ---------------- TABS ----------------

const tabs = document.querySelectorAll(".tab-btn");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const tabId = tab.getAttribute("data-tab");

        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        document.querySelectorAll(".tab-conteudo")
            .forEach(c => c.classList.remove("active"));

        if (tabId === "disciplinas") {
            document.getElementById("tab-disciplinas")?.classList.add("active");
            carregarDisciplinas();
        } else if (tabId === "lancar-notas") {
            document.getElementById("tab-lancar-notas")?.classList.add("active");
            carregarSelectDisciplinas();
            carregarSelectAlunos();
        } else if (tabId === "turmas") {
            document.getElementById("tab-turmas")?.classList.add("active");
        }
    });
});

// ---------------- LOGOUT ----------------

document.getElementById("btnLogout")?.addEventListener("click", () => {
    localStorage.removeItem("usuario");
    window.location.href = "/html/login.html";
});

// ---------------- INIT ----------------

async function inicializar() {
    const email = usuarioLogadoObj.email;

    const professor = await buscarProfessorPorEmail(email);

    if (professor) {
        professorId = professor.id;

        if (usuarioLogadoProf) {
            usuarioLogadoProf.textContent = `${professor.nome} (Professor)`;
        }
    } else {
        console.warn("Professor não encontrado:", email);
    }

    await carregarDisciplinas();
}

inicializar();