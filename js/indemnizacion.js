document.addEventListener('DOMContentLoaded', () => {
    const inputSueldo = document.getElementById('sueldo-base');
    const inputAnios = document.getElementById('anios-trabajados');
    const inputMeses = document.getElementById('meses-trabajados');
    const inputSalarioPendiente = document.getElementById('salario-pendiente');
    const inputDeudas = document.getElementById('deudas');
    const displayBono14 = document.getElementById('bono14-proporcional');
    const displayAguinaldo = document.getElementById('aguinaldo-proporcional');
    const displayTotalIndemnizacion = document.getElementById('total-indemnizacion');
    const btnCalcular = document.getElementById('btn-calcular-indemnizacion');

    btnCalcular.addEventListener('click', () => {
        const sueldoBase = parseFloat(inputSueldo.value) || 0;
        const anios = parseFloat(inputAnios.value) || 0;
        const meses = parseFloat(inputMeses.value) || 0;
        const salarioPendiente = parseFloat(inputSalarioPendiente.value) || 0;
        const deudas = parseFloat(inputDeudas.value) || 0;

        const bono14 = (sueldoBase / 12) * meses;
        const aguinaldo = (sueldoBase / 12) * meses;
        const totalIndemnizacion = (sueldoBase * anios) + bono14 + aguinaldo + salarioPendiente - deudas;

        displayBono14.value = bono14.toFixed(2);
        displayAguinaldo.value = aguinaldo.toFixed(2);
        displayTotalIndemnizacion.textContent = totalIndemnizacion.toFixed(2);
    });
});