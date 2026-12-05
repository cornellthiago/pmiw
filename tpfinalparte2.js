//https://youtu.be/Jcu73CPDrPE
//thiago carrasco cornell
class ClaseMadre {
  constructor() {
    // control y estado
    this.estadoJuego = "inicio";
    this.contador = 0;
    this.listaObjetos = [];

    this.personajeJuego = null;
    this.sistemaVidas = null;
    this.gestorFondos = null;
    this.canvas = null;
    this.btnAccion = null;

    // audios
    this.sonidoPulsar = null;
    this.sonidoFondo = null;
    this.sonidoLluvia = null;

    // referencias a recursos locales
    this.imgInicio = null;
    this.imgFondo = null;
    this.imgGanaste = null;
    this.imgPerdiste = null;
    this.imgFinal = null;
    this.imgLluvia = null;

    this.imgPj1 = null;
    this.imgPj2 = null;
    this.imgPj3 = null;
    this.imgBasura = null;

    this.imgVida1 = null;
    this.imgVida2 = null;
    this.imgVida3 = null;

    this.imgObjeto1 = null;
    this.imgObjeto2 = null;
    this.imgObjeto3 = null;
    this.imgObjeto4 = null;
  }

  cargarImagenes() {
    this.imgInicio = loadImage("data/inicio.png");
    this.imgFondo = loadImage("data/fondo.png");
    this.imgGanaste = loadImage("data/ganaste.png");
    this.imgPerdiste = loadImage("data/perdiste.png");
    this.imgFinal = loadImage("data/final.png");
    this.imgLluvia = loadImage("data/lluvia.png");

    this.imgPj1 = loadImage("data/pj1.png");
    this.imgPj2 = loadImage("data/pj2.png");
    this.imgPj3 = loadImage("data/pj3.png");

    this.imgBasura = loadImage("data/basura.png");

    this.imgVida1 = loadImage("data/vida1.png");
    this.imgVida2 = loadImage("data/vida2.png");
    this.imgVida3 = loadImage("data/vida3.png");

    this.imgObjeto1 = loadImage("data/objeto1.png");
    this.imgObjeto2 = loadImage("data/objeto2.png");
    this.imgObjeto3 = loadImage("data/objeto3.png");
    this.imgObjeto4 = loadImage("data/objeto4.png");
  }

  prepararAudios() {
    this.sonidoPulsar = new Audio("data/pulsar.mp3");
    this.sonidoFondo = new Audio("data/fondo.wav");
    this.sonidoFondo.loop = true;

    this.sonidoLluvia = new Audio("data/lluvia.wav");
    this.sonidoLluvia.loop = true;
  }

  armarEscena() {
    this.personajeJuego = new personaje(
      this.imgPj1,
      this.imgPj2,
      this.imgPj3,
      width / 2 - 90,
      height - 270,
      180,
      260
    );
    this.sistemaVidas = new vidas(this.imgVida1, this.imgVida2, this.imgVida3);
    this.gestorFondos = new fondos(
      this.imgInicio,
      this.imgFondo,
      this.imgGanaste,
      this.imgPerdiste,
      this.imgFinal,
      this.imgLluvia
    );
  }

  configurarBoton() {
    this.btnAccion = createButton("");
    this.btnAccion.style("cursor", "pointer");
    this.btnAccion.hide();

    this.btnAccion.mousePressed(() => {
      if (this.sonidoPulsar) {
        this.sonidoPulsar.currentTime = 0;
        this.sonidoPulsar.play().catch(e => {});
      }

      if (this.sonidoFondo && this.sonidoFondo.paused && this.estadoJuego !== "final") {
        this.sonidoFondo.play().catch(e => {});
      }

      if (this.estadoJuego === "inicio") {
        this.estadoJuego = "jugando";
        this.btnAccion.hide();
        this.canvas.elt.focus();
      } else if (this.estadoJuego === "final") {
        this.reiniciarJuego();
      }
    });
  }

  alHacerClic() {
    if (this.sonidoPulsar) {
      this.sonidoPulsar.currentTime = 0;
      this.sonidoPulsar.play().catch(e => {});
    }

    if (this.sonidoFondo && this.sonidoFondo.paused && this.estadoJuego !== "final") {
      this.sonidoFondo.play().catch(e => {});
    }

    if (this.estadoJuego === "ganaste" || this.estadoJuego === "perdiste") {
      if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
        this.estadoJuego = "final";
        this.btnAccion.hide();
      }
    }
  }

  actualizarCuadro() {
    background(0);

    if (this.estadoJuego === "final") {
      if (this.sonidoFondo && !this.sonidoFondo.paused) {
        this.sonidoFondo.pause();
      }
      if (this.sonidoLluvia && this.sonidoLluvia.paused) {
        this.sonidoLluvia.play().catch(e => {});
      }
    } else {
      if (this.sonidoLluvia && !this.sonidoLluvia.paused) {
        this.sonidoLluvia.pause();
        this.sonidoLluvia.currentTime = 0;
      }
      if (this.sonidoFondo && this.sonidoFondo.paused && this.estadoJuego !== "inicio") {
        this.sonidoFondo.play().catch(e => {});
      }
    }

    this.gestorFondos.mostrarFondo(this.estadoJuego);

    if (this.estadoJuego === "inicio") {
      this.btnAccion.html("");
      this.btnAccion.size(146, 37);
      this.btnAccion.style("background-color", "transparent");
      this.btnAccion.style("border", "none");
      this.btnAccion.style("color", "transparent");
      this.btnAccion.show();
      this.posicionarBoton();
    } else if (this.estadoJuego === "jugando") {
      this.btnAccion.hide();

      if (frameCount % 60 === 0) {
        let posX = random(50, width - 70);
        let esBasura = random(1) < 0.55;

        let imgElegida;
        if (esBasura) {
          imgElegida = this.imgBasura;
        } else {
          let cosasBuenas = [this.imgObjeto1, this.imgObjeto2, this.imgObjeto3, this.imgObjeto4];
          imgElegida = random(cosasBuenas);
        }

        this.listaObjetos.push(new objetosdelcielo(imgElegida, posX, -65, 65, 65, esBasura));
      }

      this.personajeJuego.mover();
      this.personajeJuego.mostrar();

      for (let i = this.listaObjetos.length - 1; i >= 0; i--) {
        this.listaObjetos[i].actualizar();
        this.listaObjetos[i].mostrar();

        if (this.personajeJuego.colisiona(this.listaObjetos[i])) {
          if (this.listaObjetos[i].esBasura) {
            this.personajeJuego.setEstado(3);
            this.sistemaVidas.perderVida();

            if (this.sistemaVidas.obtenerVidas() <= 0) {
              this.estadoJuego = "perdiste";
              this.listaObjetos = [];
              break;
            }
          } else {
            this.personajeJuego.setEstado(2);
            this.contador++;

            if (this.contador >= 5) {
              this.estadoJuego = "ganaste";
              this.listaObjetos = [];
              break;
            }
          }
          this.listaObjetos.splice(i, 1);
          continue;
        }

        if (this.listaObjetos[i].posY > height) {
          this.listaObjetos.splice(i, 1);
        }
      }

      push();
      fill(255);
      noStroke();
      textSize(20);
      textStyle(BOLD);
      textAlign(RIGHT, TOP);
      text(`${this.contador}/5`, width - 30, 25);
      pop();

      this.sistemaVidas.mostrar();
    } else if (this.estadoJuego === "ganaste" || this.estadoJuego === "perdiste") {
      this.btnAccion.hide();
    } else if (this.estadoJuego === "final") {
      push();
      fill(255);
      noStroke();
      textSize(13);
      textStyle(BOLD);
      textAlign(CENTER, CENTER);
      text(
        "Hecho por Violeta Alvaro Legajo: 122585/6 y Thiago Carrasco Cornell Legajo: 122639/3 muchas gracias por jugar!!!",
        width / 2,
        height / 2 - 25
      );
      pop();

      this.btnAccion.html("");
      this.btnAccion.size(494 - 308, 386 - 346);
      this.btnAccion.style("background-color", "transparent");
      this.btnAccion.style("border", "none");
      this.btnAccion.style("color", "transparent");
      this.btnAccion.show();
      this.posicionarBoton();
    }

    if (
      (this.estadoJuego === "inicio" || this.estadoJuego === "final") &&
      mouseX >= 0 &&
      mouseX <= width &&
      mouseY >= 0 &&
      mouseY <= height
    ) {
      push();
      fill(0, 255, 0);
      noStroke();
      textSize(14);
      textStyle(BOLD);
      text(`X: ${Math.floor(mouseX)} | Y: ${Math.floor(mouseY)}`, mouseX + 15, mouseY);

      stroke(0, 255, 0);
      strokeWeight(2);
      point(mouseX, mouseY);
      pop();
    }
  }

  posicionarBoton() {
    let coords = this.canvas.position();
    if (this.estadoJuego === "inicio") {
      this.btnAccion.position(coords.x + 326, coords.y + 289);
    } else if (this.estadoJuego === "final") {
      this.btnAccion.position(coords.x + 308, coords.y + 346);
    }
  }

  reiniciarJuego() {
    if (this.sonidoLluvia) {
      this.sonidoLluvia.pause();
      this.sonidoLluvia.currentTime = 0;
    }
    if (this.sonidoFondo) {
      this.sonidoFondo.currentTime = 0;
      this.sonidoFondo.play().catch(e => {});
    }
    this.contador = 0;
    this.listaObjetos = [];
    this.personajeJuego.setEstado(1);
    this.sistemaVidas.reiniciar();
    this.estadoJuego = "inicio";
    this.btnAccion.hide();
  }
}

const partida = new ClaseMadre();

function preload() {
  partida.cargarImagenes();
}

function setup() {
  partida.canvas = createCanvas(800, 400);
  partida.canvas.center();

  select("body").style("background-color", "#3d1115");

  partida.prepararAudios();
  partida.armarEscena();
  partida.configurarBoton();
}

function mousePressed() {
  partida.alHacerClic();
}

function draw() {
  partida.actualizarCuadro();
}

// clase 1: objetosdelcielo
class objetosdelcielo {
  constructor(img, x, y, ancho, alto, esBasura) {
    this.img = img;
    this.posX = x;
    this.posY = y;
    this.ancho = ancho;
    this.alto = alto;
    this.esBasura = esBasura;
    this.caida = this.esBasura ? 1.5 : 2.6;
  }

  actualizar() {
    this.posY += this.caida;
  }

  mostrar() {
    if (this.img) {
      push();
      image(this.img, this.posX, this.posY, this.ancho, this.alto);
      pop();
    }
  }
}

// clase 2: personaje
class personaje {
  constructor(img1, img2, img3, x, y, ancho, alto) {
    this.img1 = img1;
    this.img2 = img2;
    this.img3 = img3;
    this.posX = x;
    this.posY = y;
    this.ancho = ancho;
    this.alto = alto;
    this.paso = 6;
    this.estadoVisual = 1;
  }

  mover() {
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
      this.posX -= this.paso;
    }
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
      this.posX += this.paso;
    }
    this.posX = constrain(this.posX, 0, width - this.ancho);
  }

  mostrar() {
    let imagenActual = this.img1;
    if (this.estadoVisual === 2) {
      imagenActual = this.img2;
    } else if (this.estadoVisual === 3) {
      imagenActual = this.img3;
    }

    if (imagenActual) {
      push();
      image(imagenActual, this.posX, this.posY, this.ancho, this.alto);
      pop();
    }
  }

  setEstado(nuevoEstado) {
    this.estadoVisual = nuevoEstado;
  }

  colisiona(obj) {
    let zonaX = this.posX + this.ancho * 0.35;
    let zonaY = this.posY + this.alto * 0.35;
    let zonaAncho = this.ancho * 0.3;
    let zonaAlto = this.alto * 0.3;

    return (
      zonaX < obj.posX + obj.ancho &&
      zonaX + zonaAncho > obj.posX &&
      zonaY < obj.posY + obj.alto &&
      zonaY + zonaAlto > obj.posY
    );
  }
}

// clase 3: vidas
class vidas {
  constructor(img1, img2, img3) {
    this.vidasCant = 3;
    this.imgVida1 = img1;
    this.imgVida2 = img2;
    this.imgVida3 = img3;
  }

  perderVida() {
    if (this.vidasCant > 0) {
      this.vidasCant--;
    }
  }

  reiniciar() {
    this.vidasCant = 3;
  }

  obtenerVidas() {
    return this.vidasCant;
  }

  mostrar() {
    let imagenActual = null;
    let ancho = 180;
    let alto = 75;
    let posX = 20;
    let posY = 20;

    if (this.vidasCant === 3) {
      imagenActual = this.imgVida1;
      ancho = 180;
      alto = 220;
      posX = 20;
      posY = -5;
    } else if (this.vidasCant === 2) {
      imagenActual = this.imgVida2;
      ancho = 180;
      alto = 75;
      posX = 20;
      posY = 20;
    } else if (this.vidasCant === 1) {
      imagenActual = this.imgVida3;
      ancho = 150;
      alto = 65;
      posX = 10;
      posY = 20;
    }

    if (imagenActual) {
      push();
      image(imagenActual, posX, posY, ancho, alto);
      pop();
    }
  }
}

// clase 4: fondos
class fondos {
  constructor(imgInicio, imgFondo, imgGanaste, imgPerdiste, imgFinal, imgLluvia) {
    this.imgInicio = imgInicio;
    this.imgFondo = imgFondo;
    this.imgGanaste = imgGanaste;
    this.imgPerdiste = imgPerdiste;
    this.imgFinal = imgFinal;
    this.imgLluvia = imgLluvia;

    this.lluviaY1 = 0;
    this.lluviaY2 = -height;
    this.ritmoLluvia = 2;
  }

  mostrarFondo(estado) {
    push();
    if (estado === "inicio") {
      if (this.imgInicio) image(this.imgInicio, 0, 0, width, height);
    } else if (estado === "jugando") {
      if (this.imgFondo) image(this.imgFondo, 0, 0, width, height);
    } else if (estado === "ganaste") {
      if (this.imgGanaste) image(this.imgGanaste, 0, 0, width, height);
    } else if (estado === "perdiste") {
      if (this.imgPerdiste) image(this.imgPerdiste, 0, 0, width, height);
    } else if (estado === "final") {
      if (this.imgFinal) image(this.imgFinal, 0, 0, width, height);
      this.actualizarYMostrarLluvia();
    }
    pop();
  }

  actualizarYMostrarLluvia() {
    if (this.imgLluvia) {
      push();
      image(this.imgLluvia, 0, this.lluviaY1, width, height);
      image(this.imgLluvia, 0, this.lluviaY2, width, height);
      pop();

      this.lluviaY1 += this.ritmoLluvia;
      this.lluviaY2 += this.ritmoLluvia;

      if (this.lluviaY1 >= height) {
        this.lluviaY1 = this.lluviaY2 - height;
      }
      if (this.lluviaY2 >= height) {
        this.lluviaY2 = this.lluviaY1 - height;
      }
    }
  }
}
