const form = document.querySelector("#contanier-formulario");
const valorConta = document.querySelector("#iconta");
const valorGorjeta = document.querySelector("#igorjeta");
const resultado = document.querySelector("#contanier-resultado");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const conta = Number(valorConta.value);
    const gorjeta = Number(valorGorjeta.value);
    const total = conta + (conta * gorjeta / 100);

    console.log(conta, gorjeta, total);

    resultado.innerHTML = `<h3>Total = R$ ${total.toFixed(2)}</h3>`;

});

