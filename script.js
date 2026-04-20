const boton = document.querySelector('#btnCalcular');
const inputSalario = document.querySelector('#salarioBruto');
const resultado = document.querySelector('#resultado');
const montoNeto = document.querySelector('#montoNeto');
const porcentaje = document.querySelector('#porcentaje');

boton.addEventListener('click', function () {
  const salarioBruto = parseFloat(inputSalario.value);

  if (!salarioBruto || salarioBruto <= 0) {
    alert('Introduce un salario válido');
    return;
  }

  const retencion = salarioBruto > 30000 ? 20 : 15;
  const salarioNeto = salarioBruto * (1 - retencion / 100);
  const netoMensual = (salarioNeto / 12).toFixed(2);

  montoNeto.textContent = netoMensual;
  porcentaje.textContent = retencion;

  resultado.style.display = 'block';
});