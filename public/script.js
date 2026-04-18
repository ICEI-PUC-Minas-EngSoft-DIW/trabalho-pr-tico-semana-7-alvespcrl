let nome = prompt("Digite seu nome: ");

let renda = Number(prompt("Digite sua renda mensal:"));
while (isNaN(renda)) {
    renda = Number(prompt("Valor inválido. Digite sua renda mensal:"));
}

let despesas = Number(prompt("Digite a quantidade de despesas (1 a 5):"));
while (isNaN(despesas)) {
    despesas = Number(prompt("Valor inválido. Digite um número:"));
}

if (despesas < 1) {
    despesas = 1;
} else if (despesas > 5) {
    despesas = 5;
}

let totalDes = 0;

for (let i = 0; i < despesas; i++) {

    let valor = Number(prompt("Digite o valor da despesa:"));

    while (isNaN(valor)) {
        valor = Number(prompt("Valor inválido. Digite novamente:"));
    }

    totalDes += valor;
}

let sobra = renda - totalDes;
let mensagem = "";
if (totalDes > renda) {
    mensagem = ("⚠️ Atenção: você gastou mais do que ganhou.");
} else if (sobra >= (0.30 * renda)) {
    mensagem = ("✅ Ótimo: boa margem de sobra.");
} else {
    mensagem = ("🙂 Ok: dá para melhorar a sobra.");
}


let resultado = `
Nome: ${nome}
Renda: R$ ${renda.toFixed(2)}
Despesas: R$ ${totalDes.toFixed(2)}
Sobra: R$ ${sobra.toFixed(2)}
Situação: ${mensagem}
`;

console.log(resultado);
alert(resultado);