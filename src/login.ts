//export {};

const apiUrl = "http://localhost:8080/auth/login";

const formLogin = document.getElementById("formLogin") as HTMLFormElement;
formLogin.addEventListener("submit", login);

async function login(event: Event) {
    event.preventDefault();

    const email = (document.getElementById("email") as HTMLInputElement).value;
    const senha = (document.getElementById("senha") as HTMLInputElement).value;

    if (!email || !senha) {
        alert("preencha todos os campos!");
        return;
    }

    try {
        const response = await fetch(apiUrl, {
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

        const data = await response.json();

        localStorage.setItem("usuario", JSON.stringify(data));
        localStorage.setItem("role", data.role);

        alert("Login realizado com sucesso!");

        if (data.role === "ADMIN" || data.role === "admin" || data.role === "Admin") {
            window.location.href = "admin.html";
        } else if (data.role === "ALUNO" || data.role === "aluno" || data.role === "Aluno") {
            window.location.href = "aluno.html";
        } else if (data.role === "PROFESSOR" || data.role === "professor" || data.role === "Professor") {
            window.location.href = "professor.html";
        } else {
            alert("Tipo de usuario desconhecido: " + data.role);
        }

    } catch (error) {
        console.error(error);
        alert("Erro ao conectar no servidor!");
    }
}