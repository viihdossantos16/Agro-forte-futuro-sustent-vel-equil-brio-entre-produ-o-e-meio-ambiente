function verificarResposta(correto) {
    const resultadoDiv = document.getElementById('resultado-quiz');
    resultadoDiv.style.display = 'block';

    if (correto) {
        resultadoDiv.textContent = "✓ Correto! O plantio direto mantém o solo protegido com restos vegetais, reduzindo o impacto da chuva e evitando a erosão.";
        resultadoDiv.className = "acertou";
    } else {
        resultadoDiv.textContent = "✕ Opa, resposta errada! Tente novamente. Dica: proteger a superfície do solo é fundamental.";
        resultadoDiv.className = "errou";
    }
}
