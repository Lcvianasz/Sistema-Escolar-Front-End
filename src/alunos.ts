export {};

const alunoId = 1; // depois você pode pegar do login

async function carregarBoletim() {
  try {
    const response = await fetch(`http://localhost:8080/alunos/${alunoId}/boletim`);
    const dados = await response.json();

    const tabela = document.querySelector("#tabelaBoletim tbody") as HTMLTableSectionElement;

    tabela.innerHTML = "";

    dados.forEach((item: any) => {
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

  } catch (error) {
    console.error("Erro ao carregar boletim:", error);
  }
}

carregarBoletim();