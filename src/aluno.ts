const alunoId = 1; // depois você pode pegar do login

async function carregarBoletim() {
    try {
        const response = await fetch(`http://localhost:8080/alunos/${alunoId}/boletim`);
        const dados = await response.json();

        const tabela = document.querySelector("#tabelaBoletim tbody") as HTMLTableSectionElement;
        tabela.innerHTML = "";

        dados.forEach((item: any) => {
            const linha = document.createElement("tr");

            // CORRIGIDO: Usando os campos corretos que o backend retorna
            // backend retorna: disciplina, media, status
            linha.innerHTML = `
                <td>${item.disciplina}</td>
                <td>${item.media.toFixed(1)}</td>
                <td>--</td>
                <td style="color: ${item.status === "APROVADO" ? "green" : "red"}; font-weight: bold;">
                    ${item.status === "APROVADO" ? "✅ Aprovado" : "❌ Reprovado"}
                </td>
            `;

            tabela.appendChild(linha);
        });

    } catch (error) {
        console.error("Erro ao carregar boletim:", error);
    }
}

carregarBoletim();