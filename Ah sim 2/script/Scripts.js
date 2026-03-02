function gerarTicket() {
    const nomeRaw = document.getElementById("input-nome").value;
    const urgencia = document.getElementById('select-urgencia').value;
    const nomeLimpo = nomeRaw.trim();

    // --- VALIDAÇÃO ---
    if (nomeLimpo.length < 3) {
        // Você pode usar um alert ou escrever em algum elemento da tela
        alert("Por favor, digite um nome válido (mínimo 3 caracteres).");
        return; // Interrompe a execução
    }

    const dataAtual = new Date();
    const dataPrazo = new Date();

    switch (urgencia) {
        case 'alta':
            dataPrazo.setDate(dataAtual.getDate() + 2);
            break;
        case 'media':
            dataPrazo.setDate(dataAtual.getDate() + 7);
            break;
        case 'baixa':
            dataPrazo.setDate(dataAtual.getDate() + 10);
            break;
        default:
            dataPrazo.setDate(dataAtual.getDate() + 7);
    }

    // --- EXIBIÇÃO ---
    document.getElementById('out-nome').innerText = nomeLimpo;
    document.getElementById('out-data').innerText = dataAtual.toLocaleDateString('pt-BR');
    document.getElementById('out-prazo').innerText = dataPrazo.toLocaleDateString('pt-BR');

    document.getElementById('ticket-resultado').style.display = 'block';
}