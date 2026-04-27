document.addEventListener('DOMContentLoaded', () => {
    const inputSalario = document.getElementById('salario');
    const inputBonificacion = document.getElementById('bonificacion');
    const inputComisiones = document.getElementById('comisiones');
    
    const inputAhorro = document.getElementById('ahorro');
    const inputPrestamos = document.getElementById('prestamos');
    
    const displayTotalGanado = document.getElementById('total-ganado');
    const displayIgss = document.getElementById('igss');
    const displayTotalDescuentos = document.getElementById('total-descuentos');
    const displaySueldoLiquido = document.getElementById('sueldo-liquido');
    
    const btnCalcular = document.getElementById('btn-calcular');

    btnCalcular.addEventListener('click', () => {
        const salario = parseFloat(inputSalario.value) || 0;
        const bonificacion = parseFloat(inputBonificacion.value) || 0;
        const comisiones = parseFloat(inputComisiones.value) || 0;
        
        const ahorro = parseFloat(inputAhorro.value) || 0;
        const prestamos = parseFloat(inputPrestamos.value) || 0;

        const totalGanado = salario + bonificacion + comisiones;
        const igss = salario * 0.0483;
        const totalDescuentos = ahorro + igss + prestamos;
        const sueldoLiquido = totalGanado - totalDescuentos;

        displayTotalGanado.textContent = totalGanado.toFixed(2);
        displayIgss.value = igss.toFixed(2);
        displayTotalDescuentos.textContent = totalDescuentos.toFixed(2);
        displaySueldoLiquido.textContent = sueldoLiquido.toFixed(2);
    });
});

