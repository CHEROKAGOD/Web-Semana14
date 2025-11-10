var monto = document.getElementById('monto');
var porcentajeInput = document.getElementById('porcentaje');
var btncalcular = document.getElementById('btn-calcular');
var resultado = document.getElementById('resultado');

function calcular() {
    let monto1 = parseFloat(monto.value);
    let porcentaje = parseFloat(porcentajeInput.value);

    if (monto.value === '' || monto1 <= 0) {
        resultado.textContent = 'Ingrese un monto válido.';
    } 
    else if (porcentajeInput.value === '' || porcentaje < 0) {
        resultado.textContent = 'Ingrese un porcentaje válido.';
    } 
    else if (porcentaje > 100) {
        resultado.textContent = 'El porcentaje no puede ser mayor al 100%.';
    } 
    else {
        let propina = monto1 * (porcentaje / 100);
        let total = monto1 + propina;

        resultado.innerHTML = `
            Propina: S/. ${propina.toFixed(2)} <br>
            Total a pagar: S/. ${total.toFixed(2)}
        `;
    }
}

btncalcular.addEventListener('click', calcular);
