const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let opciones = ["lo aborto", "lo tengo"]; // SOLO ESTAS DOS
let anguloActual = 0;
let girando = false;

function dibujarRuleta() {
    const angulo = Math.PI; // 2 sectores de 180°

    for (let i = 0; i < 2; i++) {
        ctx.beginPath();
        ctx.moveTo(250, 250);

        ctx.fillStyle = i === 0 ? "#ff8fcf" : "#ff63b2";
        ctx.arc(250, 250, 250, angulo * i, angulo * (i + 1));
        ctx.fill();
        ctx.save();

        ctx.translate(250, 250);
        ctx.rotate(angulo * (i + 0.5));
        ctx.fillStyle = "#fff";
        ctx.font = "28px Arial";
        ctx.textAlign = "right";
        ctx.fillText(opciones[i], 230, 10);
        ctx.restore();
    }
}

dibujarRuleta();

document.getElementById("btnGirar").addEventListener("click", () => {
    if (girando) return;

    girando = true;

    let velocidad = Math.random() * 6 + 25;
    const frenado = 0.05;

    function animar() {
        ctx.clearRect(0, 0, 500, 500);
        anguloActual += velocidad * 0.01;
        velocidad -= frenado;
        if (velocidad < 0) velocidad = 0;

        ctx.save();
        ctx.translate(250, 250);
        ctx.rotate(anguloActual);
        ctx.translate(-250, -250);
        dibujarRuleta();
        ctx.restore();

        if (velocidad > 0) {
            requestAnimationFrame(animar);
        } else {
            girando = false;
            mostrarGanador();
        }
    }

    animar();
});

function mostrarGanador() {
    // Flecha arriba (90°) + compensación 90° = arranque del sector
    let anguloFinal = (Math.PI - anguloActual) % (2 * Math.PI);
    if (anguloFinal < 0) anguloFinal += 2 * Math.PI;

    // 0 a PI → primer sector. PI a 2PI → segundo sector.
    const indice = anguloFinal < Math.PI ? 0 : 1;

    document.getElementById("resultado").textContent =
        "Ganó (por favor mostralo bien): " + opciones[indice];
}
