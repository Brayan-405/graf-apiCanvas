function draw() {

    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");

    // RECTÁNGULO
    ctx.fillStyle = "green";
    ctx.fillRect(20,20,100,100);

    // TRIÁNGULO
    ctx.beginPath();
    ctx.moveTo(200,20);
    ctx.lineTo(250,120);
    ctx.lineTo(150,120);
    ctx.closePath();
    ctx.fillStyle = "blue";
    ctx.fill();

    // HAPPY FACE
    ctx.beginPath();
    ctx.arc(350,70,50,0,Math.PI*2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(330,60,5,0,Math.PI*2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(370,60,5,0,Math.PI*2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(350,80,25,0,Math.PI);
    ctx.stroke();

    // LÍNEAS
    ctx.beginPath();
    ctx.moveTo(20,200);
    ctx.lineTo(120,250);
    ctx.lineTo(20,300);
    ctx.stroke();

    // ARCOS
    ctx.beginPath();
    ctx.arc(200,250,40,0,Math.PI);
    ctx.stroke();

    // CURVA CUADRÁTICA
    ctx.beginPath();
    ctx.moveTo(300,200);
    ctx.quadraticCurveTo(350,300,400,200);
    ctx.stroke();

    // CURVA BÉZIER
    ctx.beginPath();
    ctx.moveTo(100,350);
    ctx.bezierCurveTo(150,250,250,450,300,350);
    ctx.stroke();

}

draw();