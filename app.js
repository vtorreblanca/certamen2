const formulario = document.getElementById("formulario-evaluacion");
const listaErrores = document.getElementById("lista-errores");
const contenedorErrores = document.getElementById("contenedor-errores");
const areaResultados = document.getElementById("area-resultados");
const resumenPesosUI = document.getElementById("resumen-pesos");

const actualizarSumaEnVivo = () => {
    const pesosUI = document.querySelectorAll(".peso");
    let sumaTotal = 0;

    pesosUI.forEach(input => {
        sumaTotal += Number(input.value) || 0;
    });

    resumenPesosUI.textContent = `Suma actual de pesos: ${sumaTotal}%`;
    
    if (sumaTotal === 100) resumenPesosUI.style.color = "green";
    else if (sumaTotal > 100) resumenPesosUI.style.color = "red";
    else resumenPesosUI.style.color = "#555";
};

document.querySelectorAll(".peso").forEach(input => {
    input.addEventListener("input", actualizarSumaEnVivo);
});

formulario.addEventListener("submit", (event) => {
    event.preventDefault(); 

    listaErrores.innerHTML = "";
    contenedorErrores.style.display = "none";
    areaResultados.style.display = "none";

    let errores = [];
    const nombre = document.getElementById("nombre").value.trim();
    const cargo = document.getElementById("cargo").value.trim();

    if (nombre === "") errores.push("El nombre es obligatorio");
    if (cargo === "") errores.push("El cargo es obligatorio");

    const puntajesUI = document.querySelectorAll(".puntaje");
    const pesosUI = document.querySelectorAll(".peso");

    let notaFinal = 0;
    let sumaPesos = 0;

    for (let i = 0; i < puntajesUI.length; i++) {
        let p = Number(puntajesUI[i].value);
        let w = Number(pesosUI[i].value);

        if (p < 1 || p > 10) errores.push(`Criterio ${i+1}: El puntaje debe ser entre 1 y 10`);
        
        sumaPesos += w;
        notaFinal += (p * w) / 100;
    }

    if (sumaPesos !== 100) {
        errores.push(`La suma de los pesos debe ser 100%. (Actual: ${sumaPesos}%)`);
    }

    if (errores.length > 0) {
        contenedorErrores.style.display = "block";
        errores.forEach(msg => {
            const li = document.createElement("li");
            li.textContent = msg;
            listaErrores.appendChild(li);
        });
        return;
    }

    areaResultados.style.display = "block";
    document.getElementById("nota-final").textContent = `Nota Final: ${notaFinal.toFixed(2)}`;
    const catUI = document.getElementById("categoria-desempeno");
    areaResultados.className = ""; 

    if (notaFinal >= 9) {
        catUI.textContent = "Desempeño: Excelente";
        areaResultados.classList.add("excelente");
    } else if (notaFinal >= 7) {
        catUI.textContent = "Desempeño: Bueno";
        areaResultados.classList.add("bueno");
    } else if (notaFinal >= 5) {
        catUI.textContent = "Desempeño: Regular";
        areaResultados.classList.add("regular");
    } else {
        catUI.textContent = "Desempeño: Insuficiente";
        areaResultados.classList.add("insuficiente");
    }
});