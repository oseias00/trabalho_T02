const {
    criarTarefa,
    finalizarTarefa,
    cancelarTarefa,
    marcarPrioridade,
    pesquisar
} = require("./tarefas");

describe("Testes", () => {

    test("Criar tarefa", () => {

        const tarefa =
        criarTarefa("Estudar", "Prova");

        expect(tarefa.titulo)
        .toBe("Estudar");
    });

    test("Marcar prioridade", () => {

        const tarefa =
        criarTarefa("Projeto", "Sistema");

        marcarPrioridade(tarefa);

        expect(tarefa.prioridade)
        .toBe(true);
    });

    test("Finalizar tarefa", () => {

        const tarefa =
        criarTarefa("Projeto", "Sistema");

        finalizarTarefa(tarefa);

        expect(tarefa.status)
        .toBe("FINALIZADA");
    });

    test("Cancelar tarefa", () => {

        const tarefa =
        criarTarefa("Projeto", "Sistema");

        cancelarTarefa(tarefa);

        expect(tarefa.status)
        .toBe("CANCELADA");
    });

    test("Pesquisar tarefa", () => {

        const lista = [
            criarTarefa("Projeto", "Sistema"),
            criarTarefa("Estudar", "Prova")
        ];

        const resultado =
        pesquisar(lista, "Projeto");

        expect(resultado.length)
        .toBe(1);
    });

    test("Criar tarefa com status PENDENTE", () => {
        const tarefa = 
            criarTarefa("Estudar", "Prova");

            expect(tarefa.status).toBe("PENDENTE");
    });

    test("Criar tarefa sem prioridade", () => {
        const tarefa = 
            criarTarefa("Estudar", "Prova");

            expect(tarefa.prioridade).toBe(false);
    });

    test("Cadastro + Prioridade", () => {

        const tarefa =
            criarTarefa("Projeto", "Sistema");

            marcarPrioridade(tarefa);

            expect(tarefa.prioridade)
            .toBe(true);
    });

    test("Cadastro + Finalização", () => {

        const tarefa =
            criarTarefa("Projeto", "Sistema");

            finalizarTarefa(tarefa);

            expect(tarefa.status)
            .toBe("FINALIZADA");
    });

    test("Cadastro + Cancelamento", () => {

        const tarefa =
            criarTarefa("Projeto", "Sistema");

            cancelarTarefa(tarefa);

            expect(tarefa.status)
            .toBe("CANCELADA");
    });

    test("Fluxo completo da tarefa", () => {

        const tarefa =
            criarTarefa("Projeto Final", "Entrega");

            marcarPrioridade(tarefa);

            finalizarTarefa(tarefa);

            expect(tarefa.prioridade)
            .toBe(true);

            expect(tarefa.status)
            .toBe("FINALIZADA");
    });

});