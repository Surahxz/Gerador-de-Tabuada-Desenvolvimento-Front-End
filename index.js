function gerarTabuada() {
    var numero = parseInt(document.getElementById('numero').value);
    var resultado = document.getElementById('resultado');

    resultado.innerHTML = '';

    if (isNaN(numero) || numero < 1 || numero > 100) {
        resultado.innerHTML = '<p style="color: #ff4444; text-align:center">Escolha um número entre 1 e 100</p>';
        return;
    }

    for (var i = 1; i <= 10; i++) {
        resultado.innerHTML += '<p>' + numero + ' x ' + i + ' = ' + (numero * i) + '</p>';
    }
}