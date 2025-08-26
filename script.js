function calcularIMC() {
    
  // Captura dos valores
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);


  // Validação
  if (isNaN(peso) || isNaN(altura) || altura <= 0) {
    document.getElementById("resultado").textContent = "⚠️ Preencha os campos corretamente.";
    document.getElementById("classificacao").textContent = "";
    return;
  }


  // Cálculo IMC
  let imc = peso / (altura * altura);


  // Exibir resultado formatado com 2 casas decimais
  document.getElementById("resultado").textContent = "Seu IMC é: " + imc.toFixed(2);


  // Classificação
  let classificacao = "";
  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc >= 18.5 && imc < 24.9) {
    classificacao = "Peso normal";
  } else if (imc >= 25 && imc < 29.9) {
    classificacao = "Sobrepeso";
  } else if (imc >= 30 && imc < 34.9) {
    classificacao = "Obesidade Grau I";
  } else if (imc >= 35 && imc < 39.9) {
    classificacao = "Obesidade Grau II";
  } else {
    classificacao = "Obesidade Grau III (grave)";
  }

  document.getElementById("classificacao").textContent = classificacao;
}
