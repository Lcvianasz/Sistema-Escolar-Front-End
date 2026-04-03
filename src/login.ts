const apiUrl = "http://localhost:8080/auth/login";

const btn = document.getElementById("btnLogin") as HTMLButtonElement;

btn.addEventListener("click",login);

async function login() {
    const email = (document.getElementById("email") as HTMLInputElement).value;
    const senha = (document.getElementById("senha") as HTMLInputElement).value;

    if (!email || !senha){
        alert("preencha todos os campos!");
        return;
    }

    try {
        const response = await fetch (apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({email, senha})
        });

        if (!response.ok){
            alert("Email ou senha inválidos")
            return;
        }
        const data = await response.json();

        localStorage.setItem("usuario", JSON.stringify(data));
        localStorage.setItem("role", data.role);

        alert("Login realizado com sucesso!");

        redirecionar(data.role);
    }
    catch(error) {
        console.error("Error", error);
        alert("Error ao consnectar no servidor!");
    }
}

function redirecionar(role: string){
    if (role === "ADMIN"){
        window.location.href = "admin.html";
    } else if (role === "ALUNO"){
        window.location.href = "alunos.html";
    } else if (role === "PROFESSOR"){
        window.location.href = "professor.html";
    } else {
        alert("Tipo de usuario desconhecido");
    }
}