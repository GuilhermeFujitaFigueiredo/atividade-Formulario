function enviarFormulario() {
    console.log("Apertou botão")

    //Capturar o valores do input e criar variável para o objeto JSON
    let contaCliente = new Object();

    contaCliente.nome = document.getElementById("nome").value
    contaCliente.sobrenome = document.getElementById("sobrenome").value
    contaCliente.nascimento = document.getElementById("nascimento").value
    contaCliente.rg = document.getElementById("rg").value
    contaCliente.cpf = document.getElementById("cpf").value
    contaCliente.nacionalidade = document.getElementById("nacionalidade").value
    contaCliente.naturalidade = document.getElementById("naturalidade").value
    contaCliente.altura = document.getElementById("altura").value
    contaCliente.peso = document.getElementById("peso").value
    contaCliente.agencia = document.getElementById("agencia").value
    contaCliente.conta = document.getElementById("conta").value
    

    //Converter para String JSON
    let meuJson = JSON.stringify(contaCliente);

    console.log(meuJson);

    //mostarar o Array - Primitivo
    console.log(contaCliente.valueOf());
}