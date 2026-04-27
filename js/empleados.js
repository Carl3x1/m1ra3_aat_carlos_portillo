document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('empleado-form');
    const inputNombre = document.getElementById('nombre');
    const inputFecha = document.getElementById('fecha-ingreso');
    const inputPuesto = document.getElementById('puesto');
    const inputSalario = document.getElementById('salario');
    
    const btnGuardar = document.getElementById('btn-guardar');
    const btnEliminarPrimero = document.getElementById('btn-eliminar-primero');
    const btnEliminarUltimo = document.getElementById('btn-eliminar-ultimo');
    
    const tablaBody = document.getElementById('tabla-empleados-body');

    btnGuardar.addEventListener('click', () => {
        const nombre = inputNombre.value.trim();
        const fecha = inputFecha.value;
        const puesto = inputPuesto.value.trim();
        const salario = inputSalario.value.trim();

        if (!nombre || !fecha || !puesto || !salario) {
            return;
        }

        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${nombre}</td>
            <td>${fecha}</td>
            <td>${puesto}</td>
            <td>Q${parseFloat(salario).toFixed(2)}</td>
        `;

        tablaBody.appendChild(row);

        form.reset();
    });

    btnEliminarPrimero.addEventListener('click', () => {
        const primerRegistro = tablaBody.firstElementChild;
        if (primerRegistro) {
            tablaBody.removeChild(primerRegistro);
        }
    });

    btnEliminarUltimo.addEventListener('click', () => {
        const ultimoRegistro = tablaBody.lastElementChild;
        if (ultimoRegistro) {
            tablaBody.removeChild(ultimoRegistro);
        }
    });
});
