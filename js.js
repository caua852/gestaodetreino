const inputExercicio = document.getElementById('input-exercicio');
const btnAdicionar = document.getElementById('btn-adicionar');
const listaTreino = document.getElementById('lista-treino');

let exercicios = JSON.parse(localStorage.getItem('treino_futebol')) || [];

function renderizarTabela() {
    listaTreino.innerHTML = '';

    exercicios.forEach((exercicio, index) => {
        const tr = document.createElement('tr');

        if (exercicio.concluido) {
            tr.classList.add('concluido');
        }

        tr.innerHTML = `
            <td class="texto-exercicio">⚽ ${exercicio.nome}</td>
            <td style="text-align: center;">
                <button class="btn-acao btn-concluir" onclick="alternarConcluir(${index})">
                    ${exercicio.concluido ? 'Refazer' : 'Concluir'}
                </button>
                <button class="btn-acao btn-remover" onclick="removerExercicio(${index})">
                    Remover
                </button>
            </td>
        `;

        listaTreino.appendChild(tr);
    });

    localStorage.setItem('treino_futebol', JSON.stringify(exercicios));
}

function adicionarExercicio() {
    const nomeExercicio = inputExercicio.value.trim();

    if (nomeExercicio === "") {
        alert("⚠️ Por favor, digite o nome do exercício antes de escalar!");
        return;
    }

    exercicios.push({
        nome: nomeExercicio,
        concluido: false
    });

    inputExercicio.value = '';
    inputExercicio.focus();

    renderizarTabela();
}

function removerExercicio(index) {
    exercicios.splice(index, 1);
    renderizarTabela();
}


function alternarConcluir(index) {
    exercicios[index].concluido = !exercicios[index].concluido;
    renderizarTabela();
}


btnAdicionar.addEventListener('click', adicionarExercicio);

inputExercicio.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        adicionarExercicio();
    }
});


renderizarTabela();