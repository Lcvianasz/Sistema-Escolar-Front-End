console.log("Admin Carreagado!");

//export {};

const apiAlunos = "http://localhost:8080/alunos";

const form = document.getElementById("formAluno") as HTMLFormElement;
const lista = document.getElementById("listaAluno") as HTMLUListElement;
const bntLogout = document.getElementById("bntLogout") as HTMLElement;

const usuario = localStorage.getItem("usuario");

if (!usuario) {
    window.location.href = "/html/login.html";
}

const user = JSON.parse(usuario!);
const usuarioLogado = document.getElementById("usuarioLogado") as HTMLElement;
usuarioLogado.textContent = user.email + " (" + user.role + ")";

async function listarAlunos() {
    const response = await  fetch(apiAlunos);
    const data = await response.json();

    const alunos = data.content || data;

    lista.innerHTML = "";

    alunos.forEach((aluno: any) => {
        const li = document.createElement("li");

        li.innerHTML = ` ${aluno.nome} - ${aluno.idade} anos - ${aluno.email} - ${aluno.matricula} 
        <button onclick="deletar(${aluno.id})">Excluir</button> `;

        lista.appendChild(li);
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const aluno = {
        nome: (document.getElementById("nome") as HTMLInputElement).value,
        idade: Number((document.getElementById("idade") as HTMLInputElement).value),
        email: (document.getElementById("email") as HTMLInputElement).value,
        matricula: (document.getElementById("matricula") as HTMLInputElement).value
    };

    await fetch(apiAlunos, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(aluno)
    });

    alert("Aluno cadastrado!");
    form.reset();
    listarAlunos();
});

async function deletar(id:number) {
    await fetch(`${apiAlunos}/${id}`,{
        method: "DELETE"
    });

    alert("Aluno removido!");
    listarAlunos();
}

bntLogout.addEventListener("click", () => {
    localStorage.removeItem("usuario");
    window.location.href = "/html/login.html";
});

listarAlunos();