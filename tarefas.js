function criarTarefa(titulo, descricao) {
    return {
        id: 1,
        titulo,
        descricao,
        prioridade: false,
        status: "PENDENTE"
    };
}

function finalizarTarefa(tarefa) {
    tarefa.status = "FINALIZADA";
}

function cancelarTarefa(tarefa) {
    tarefa.status = "CANCELADA";
}

function marcarPrioridade(tarefa) {
    tarefa.prioridade = true;
}

function pesquisar(lista, texto) {
    return lista.filter(t =>
        t.titulo.includes(texto) ||
        t.descricao.includes(texto)
    );
}

module.exports = {
    criarTarefa,
    finalizarTarefa,
    cancelarTarefa,
    marcarPrioridade,
    pesquisar
};