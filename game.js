/* =====================================================================
   EL EQUILIBRIO DEL SANEDRÍN — EDICIÓN GUASA DEL CUARTEL
   Los 4 Doctores de la Ley · Semana Santa de Puente Genil
   ---------------------------------------------------------------------
   Puedes añadir o editar tus propios dilemas en el array `DILEMAS`.
   ===================================================================== */

(function () {
  "use strict";

  // -------------------------------------------------------------------
  // 1. DATOS DE LOS 4 DOCTORES DE LA LEY (PUENTE GENIL)
  // -------------------------------------------------------------------
  const DOCTORS = {
    hillel: {
      id: "hillel",
      name: "Hillel",
      school: "Escuela Progresista",
      colorName: "Azul",
      robe: "#1d4ed8",
      robeDark: "#1e3a8a",
      trim: "#f5c542",
      beard: "#4a3222",
      skin: "#e9c19c",
      symbolName: "El Jai (חי · Vida)",
      desc: "Presidente del Sanedrín y alma compasiva. Defiende la ética, la humildad y que en el cuartel nunca falte una buena conversación."
    },
    gamaliel: {
      id: "gamaliel",
      name: "Gamaliel",
      school: "Escuela Progresista",
      colorName: "Mostaza",
      robe: "#ca8a04",
      robeDark: "#854d0e",
      trim: "#fef08a",
      beard: "#d1d5db",
      skin: "#eac3a0",
      symbolName: "El Octograma (Justicia)",
      desc: "Nieto de Hillel y maestro de Pablo de Tarso. Diplomático, prudente y experto en mediar antes de que la sangre llegue al Genil."
    },
    shammai: {
      id: "shammai",
      name: "Shammai",
      school: "Escuela Conservadora",
      colorName: "Granate",
      robe: "#9f1239",
      robeDark: "#5b0b22",
      trim: "#f5c542",
      beard: "#d6d3d1",
      skin: "#e8be98",
      symbolName: "La Menorah (Conocimiento)",
      desc: "Rigor puro y cumplimiento estricto de la Ley. Ante la duda, prohíbe, corrige el paso y revisa que nadie se salte una norma."
    },
    zadok: {
      id: "zadok",
      name: "Zadok",
      school: "Escuela Conservadora",
      colorName: "Verde",
      robe: "#15803d",
      robeDark: "#14532d",
      trim: "#f5c542",
      beard: "#3b2619",
      skin: "#e5b892",
      symbolName: "La Mezuzah (Morada)",
      desc: "Discípulo impetuoso de Shammai y azote incansable de los romanos. Si oye una corneta del Imperio cerca, ya se pone en guardia."
    }
  };

  // Retratos SVG vectoriales con rostrillo, túnica y martirio (Torá + símbolo)
  function getDoctorSVG(docId) {
    const d = DOCTORS[docId] || DOCTORS.hillel;

    let symbolSVG = "";
    if (docId === "hillel") {
      // El Jai (חי)
      symbolSVG = `<text x="79" y="83" text-anchor="middle" font-size="13" font-weight="900" fill="${d.trim}" font-family="serif">חי</text>`;
    } else if (docId === "gamaliel") {
      // Octograma
      symbolSVG = `
        <g transform="translate(79,78)" fill="none" stroke="${d.trim}" stroke-width="1.5">
          <rect x="-5.5" y="-5.5" width="11" height="11"/>
          <rect x="-5.5" y="-5.5" width="11" height="11" transform="rotate(45)"/>
        </g>`;
    } else if (docId === "shammai") {
      // Menorah de 7 brazos
      symbolSVG = `
        <g transform="translate(79,82)" stroke="${d.trim}" stroke-width="1.3" fill="none" stroke-linecap="round">
          <line x1="0" y1="3" x2="0" y2="-8"/>
          <line x1="-4" y1="3" x2="4" y2="3"/>
          <path d="M-7,-7 C-7,-1 7,-1 7,-7"/>
          <path d="M-4.5,-7 C-4.5,-3 4.5,-3 4.5,-7"/>
          <path d="M-2.2,-7 C-2.2,-4.8 2.2,-4.8 2.2,-7"/>
        </g>`;
    } else {
      // Mezuzah
      symbolSVG = `
        <g transform="translate(79,78)">
          <rect x="-3.5" y="-8" width="7" height="16" rx="2.5" fill="none" stroke="${d.trim}" stroke-width="1.5"/>
          <line x1="0" y1="-5" x2="0" y2="5" stroke="${d.trim}" stroke-width="1.3"/>
        </g>`;
    }

    return `
      <svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Manto / Túnica -->
        <path d="M18 108 C20 74, 34 64, 55 64 C76 64, 90 74, 92 108 Z" fill="${d.robe}" stroke="${d.trim}" stroke-width="2"/>
        <!-- Peto bordado -->
        <path d="M41 66 L69 66 L64 108 L46 108 Z" fill="${d.robeDark}" stroke="${d.trim}" stroke-width="1.5"/>
        <path d="M55 72 L59 80 L55 88 L51 80 Z" fill="${d.trim}" opacity="0.85"/>

        <!-- Tocado / Turbante hebreo -->
        <path d="M31 44 C29 22, 42 13, 55 13 C68 13, 81 22, 79 44 L83 64 L27 64 Z" fill="${d.robeDark}"/>
        <path d="M32 34 C38 22, 72 22, 78 34 C76 26, 67 16, 55 16 C43 16, 34 26, 32 34 Z" fill="${d.robe}" stroke="${d.trim}" stroke-width="1.6"/>
        <path d="M34 33 Q55 27 76 33" fill="none" stroke="${d.trim}" stroke-width="2"/>

        <!-- Rostrillo (máscara tradicional) -->
        <ellipse cx="55" cy="46" rx="16" ry="18" fill="${d.skin}" stroke="#6b4423" stroke-width="1.2"/>
        <!-- Cejas y ojos del rostrillo -->
        <path d="M44 41 Q48 39 51 41" fill="none" stroke="#3b2619" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M59 41 Q62 39 66 41" fill="none" stroke="#3b2619" stroke-width="1.6" stroke-linecap="round"/>
        <ellipse cx="48" cy="44.5" rx="2.3" ry="1.6" fill="#1e1326"/>
        <ellipse cx="62" cy="44.5" rx="2.3" ry="1.6" fill="#1e1326"/>
        <!-- Nariz -->
        <path d="M55 43 L53.5 50 L56.5 50" fill="none" stroke="#a06d46" stroke-width="1.3" stroke-linecap="round"/>
        <!-- Barba escultórica -->
        <path d="M39 49 C39 61, 47 69, 55 69 C63 69, 71 61, 71 49 C67 54, 61 54, 55 54 C49 54, 43 54, 39 49 Z" fill="${d.beard}"/>
        <path d="M48 53 Q55 51 62 53" fill="none" stroke="#1e1326" stroke-width="1.4" opacity="0.5"/>

        <!-- Rollo de la Torá (Martirio) -->
        <g>
          <rect x="70" y="61" width="18" height="34" rx="4" fill="${d.robe}" stroke="${d.trim}" stroke-width="1.8"/>
          <rect x="72" y="55" width="3.5" height="6" rx="1.5" fill="#92400e"/>
          <rect x="82.5" y="55" width="3.5" height="6" rx="1.5" fill="#92400e"/>
          <rect x="72" y="95" width="3.5" height="6" rx="1.5" fill="#92400e"/>
          <rect x="82.5" y="95" width="3.5" height="6" rx="1.5" fill="#92400e"/>
          ${symbolSVG}
        </g>
      </svg>
    `;
  }

  // -------------------------------------------------------------------
  // 2. DILEMAS (26 CARTAS CON HUMOR DE PUENTE GENIL Y EL CUARTEL)
  //    left  = Postura estricta (Shammai / Zadok)
  //    right = Postura comprensiva / guasa (Hillel / Gamaliel)
  //    r = cambio en Rigor de la Ley | g = cambio en Gracia y Compasión
  // -------------------------------------------------------------------
  const DILEMAS = [
    {
      doctor: "shammai",
      text: "Un hermano nuevo pregunta si puede salir en la procesión con zapatillas deportivas debajo de la túnica «porque los adoquines de la Cuesta Baena matan».",
      left: {
        label: "Ni hablar: alpargata o descalzo",
        r: 14, g: -12,
        react: "Shammai aprueba: «El dolor templa el espíritu y el empeine»."
      },
      right: {
        label: "Que se las ponga, pero negras",
        r: -12, g: 12,
        react: "Hillel guiña un ojo: «Mientras no lleven luces LED, Dios perdona»."
      }
    },
    {
      doctor: "hillel",
      text: "En el cuartel de la calle Cerrillo alguien ha traído una bandeja de carne de membrillo de Puente Genil y un vino de la tierra cinco minutos antes de vestirse.",
      left: {
        label: "Cerrad la despensa hasta la vuelta",
        r: 12, g: -14,
        react: "Zadok echa el candado: «¡Primero el deber, luego el membrillo!»"
      },
      right: {
        label: "Una tapita rápida para coger fuerzas",
        r: -10, g: 14,
        react: "Hillel brinda: «Con el estómago vacío no se interpreta bien la Torá»."
      }
    },
    {
      doctor: "zadok",
      text: "Pasa el Imperio Romano tocando cerca del cuartel y un hermano propone salir al balcón a aplaudirles.",
      left: {
        label: "¡Jamás! Cerrad los postigos",
        r: 16, g: -12,
        react: "Zadok resopla: «¡A los romanos ni agua, que luego se crecen!»"
      },
      right: {
        label: "Aplaudid, que al final somos vecinos",
        r: -14, g: 14,
        react: "Gamaliel sonríe: «La diplomacia también es tradición pontanesa»."
      }
    },
    {
      doctor: "gamaliel",
      text: "A un hermano se le ha olvidado qué símbolo lleva bordado su Torá y ha cogido el rollo de otro Doctor justo al salir por la puerta.",
      left: {
        label: "Parar la fila y reexaminarlo de memoria",
        r: 14, g: -10,
        react: "Shammai saca libreta: «Si no distingue una Menorah de un Jai, a estudiar»."
      },
      right: {
        label: "Cambiádselo disimulando al paso",
        r: -10, g: 12,
        react: "Gamaliel respira: «En la Matallana nadie se ha dado ni cuenta»."
      }
    },
    {
      doctor: "shammai",
      text: "El grupo de WhatsApp del cuartel lleva 187 mensajes discutiendo a qué hora se queda para comer el Viernes Santo.",
      left: {
        label: "Solo escriben los administradores",
        r: 15, g: -14,
        react: "Shammai silencia el grupo: «El Sanedrín no es un gallinero»."
      },
      right: {
        label: "Manda un meme y pon una encuesta",
        r: -12, g: 14,
        react: "Hillel vota tres veces: «Con guasa se acuerda todo más rápido»."
      }
    },
    {
      doctor: "hillel",
      text: "Un chavalín del público nos pide hacerse una foto con los rostrillos puestos justo cuando vamos con cinco minutos de retraso.",
      left: {
        label: "Imposible, el horario es sagrado",
        r: 12, g: -14,
        react: "Shammai mira el reloj: «La puntualidad también es Ley»."
      },
      right: {
        label: "Foto rápida y saludo solemne",
        r: -10, g: 15,
        react: "Hillel se emociona: «Así se hace cantera para otros cien años»."
      }
    },
    {
      doctor: "zadok",
      text: "Hace una calima tremenda y debajo del rostrillo de cartón piedra se alcanzan temperaturas propias del desierto del Sinaí.",
      left: {
        label: "Aguantad estoicos como en el 1918",
        r: 14, g: -12,
        react: "Zadok ni suda: «El que quiera aire acondicionado, que se quede en casa»."
      },
      right: {
        label: "Mini ventilador escondido y agua fresca",
        r: -12, g: 12,
        react: "Gamaliel asiente: «La Ley protege la vida; el Jai lo deja clarísimo»."
      }
    },
    {
      doctor: "gamaliel",
      text: "Un cuñado de fuera de Puente Genil pregunta en voz alta: «¿Y vosotros de qué vais disfrazados, de Reyes Magos?».",
      left: {
        label: "Darle una charla histórica de 40 minutos",
        r: 14, g: -10,
        react: "Shammai empieza desde el año 1918... y el cuñado ya busca salida."
      },
      right: {
        label: "«Sí, y traemos carbón de la Ley»",
        r: -10, g: 14,
        react: "Risas en toda la acera. Luego le invitáis a un vaso y ya es fan."
      }
    },
    {
      doctor: "shammai",
      text: "Durante la cena de hermandad alguien propone cambiar el guiso tradicional de siempre por «sushi fusión con aceite de la tierra».",
      left: {
        label: "¡Herejía! Bacalao y salmorejo",
        r: 15, g: -8,
        react: "Hasta Hillel aplaude esta vez: «Con el comer de Puente Genil no se juega»."
      },
      right: {
        label: "Bueno, que traiga una bandejita a ver",
        r: -14, g: 10,
        react: "Zadok mira los palillos como si fueran armas romanas."
      }
    },
    {
      doctor: "hillel",
      text: "Dos hermanos discuten acaloradamente sobre quién lleva mejor el compás del paso al subir la cuesta.",
      left: {
        label: "Ensayo obligatorio a las 7 de la mañana",
        r: 14, g: -14,
        react: "Shammai pone el metrónomo. Medio cuartel pide la baja."
      },
      right: {
        label: "Que lo resuelvan echando una uvita",
        r: -12, g: 14,
        react: "Hillel media con arte: «A la segunda uvita ya caminan sincronizados»."
      }
    },
    {
      doctor: "zadok",
      text: "Llueve chispeando y el cielo está negro como el terciopelo de los petos. Todos miran al presidente del Sanedrín.",
      left: {
        label: "Proteger los bordados: nadie sale",
        r: 14, g: -12,
        react: "Decisión dura, pero los bordados del Centenario siguen intactos."
      },
      right: {
        label: "Esperar 20 minutos mirando 4 apps del tiempo",
        r: -10, g: 12,
        react: "Clásico universal cofrade: una app dice diluvio y otra sol radiante."
      }
    },
    {
      doctor: "gamaliel",
      text: "Un hermano quiere poner un código QR discreto en la pared del cuartel para que la gente juegue a este juego en el móvil.",
      left: {
        label: "Nada de pantallas en el cuartel",
        r: 13, g: -13,
        react: "Shammai frunce el ceño: «Demasiada modernidad en la calle Cerrillo»."
      },
      right: {
        label: "¡Ponlo grande junto a la puerta!",
        r: -10, g: 14,
        react: "Gamaliel batió el récord en cinco minutos. Ya hay pique oficial."
      }
    },
    {
      doctor: "shammai",
      text: "Un hermano llega a vestirse con la túnica sin planchar porque «total, de noche y con la luz de los faroles no se nota».",
      left: {
        label: "Plancha de vapor inmediata antes de salir",
        r: 15, g: -10,
        react: "Shammai saca la tabla: «Un Doctor de la Ley jamás sale arrugado»."
      },
      right: {
        label: "Estírala con la mano y tira p'alante",
        r: -13, g: 11,
        react: "En la foto de la prensa local se notan hasta los pliegues del armario."
      }
    },
    {
      doctor: "hillel",
      text: "Al terminar el desfile, un hermano veterano se arranca con una saeta espontánea que le sale un poco... libre de afinación.",
      left: {
        label: "Toser fuerte para acortar el tercio",
        r: 12, g: -15,
        react: "Qué frialdad, presidente. El veterano te mira por encima de las gafas."
      },
      right: {
        label: "¡Olé! Aplauso cerrado y abrazo",
        r: -10, g: 15,
        react: "Hillel se seca una lágrima: «El corazón no entiende de solfeo»."
      }
    },
    {
      doctor: "zadok",
      text: "Un turista confunde el rostrillo de Zadok con el de Hillel y le elogia lo «simpático y bonachón» que parece.",
      left: {
        label: "Corregirlo con voz grave y mirada fiera",
        r: 14, g: -10,
        react: "Zadok aclara: «¡Yo soy de la escuela estricta, no un alma cándida!»"
      },
      right: {
        label: "Seguirle el rollo y posar sonriendo",
        r: -12, g: 12,
        react: "Hillel se parte de risa al enterarse. La foto acaba en Instagram."
      }
    },
    {
      doctor: "gamaliel",
      text: "Hay que decidir el presupuesto de las flores y los cirios del cuartel, pero también falta comprar hielo y refrescos para las visitas.",
      left: {
        label: "Todo para cera y flores de primera",
        r: 13, g: -12,
        react: "El altar reluce como nunca, aunque el refresco está del tiempo."
      },
      right: {
        label: "Mitad altar, mitad buena hospitalidad",
        r: -10, g: 13,
        react: "Gamaliel demuestra por qué su símbolo es el Octograma del equilibrio."
      }
    },
    {
      doctor: "shammai",
      text: "Alguien propone cantar una cuartelera nueva con rima sobre el wifi del local.",
      left: {
        label: "Solo letras clásicas con solera",
        r: 14, g: -11,
        react: "Shammai protege el cancionero: «Lo moderno pasa, lo clásico queda»."
      },
      right: {
        label: "Si hace gracia y rima bien, ¡adelante!",
        r: -12, g: 14,
        react: "Acaban coreándola hasta los vecinos del balcón de enfrente."
      }
    },
    {
      doctor: "hillel",
      text: "Un hermano se ha quedado dormido en la siesta del Jueves Santo y llama agobiado diciendo que llega 10 minutos tarde.",
      left: {
        label: "Que se quede mirando desde la acera",
        r: 15, g: -14,
        react: "Rigor implacable. Shammai asiente, pero el ambiente se tensa."
      },
      right: {
        label: "Le guardamos la túnica planchada",
        r: -12, g: 14,
        react: "Hillel le abre la puerta: «El que nunca echó una siesta, que tire la primera piedra»."
      }
    },
    {
      doctor: "zadok",
      text: "En la barra del cuartel empieza un debate eterno: ¿quién fue mejor presidente del Sanedrín, Hillel o Shammai?",
      left: {
        label: "¡Shammai, que ponía orden de verdad!",
        r: 14, g: -12,
        react: "Los de túnica granate y verde chocan los vasos orgullosos."
      },
      right: {
        label: "¡Hillel, que unía a todo el pueblo!",
        r: -12, g: 14,
        react: "Los de azul y mostaza celebran mientras Gamaliel pide calma."
      }
    },
    {
      doctor: "gamaliel",
      text: "Llega una invitación formal de otra corporación bíblica para echar un rato de convivencia el sábado por la tarde.",
      left: {
        label: "Ir solo 20 minutos, visita de cortesía",
        r: 12, g: -10,
        react: "Educados, puntuales y de vuelta al cuartel antes de que anochezca."
      },
      right: {
        label: "¡Vamos todos y sin hora de vuelta!",
        r: -14, g: 15,
        react: "Hermanamiento total. Al día siguiente hay voces más roncas que un tambor."
      }
    },
    {
      doctor: "shammai",
      text: "Un hermano ha perdido un botón dorado del peto de terciopelo justo antes de salir a la calle.",
      left: {
        label: "Aguja e hilo ahora mismo, nadie sale así",
        r: 13, g: -8,
        react: "Costura de urgencia en tres minutos. Impecable como manda la tradición."
      },
      right: {
        label: "Pon la Torá delante y no se ve nada",
        r: -13, g: 11,
        react: "Truco de veterano, aunque Shammai te echa una mirada láser."
      }
    },
    {
      doctor: "hillel",
      text: "Los niños del cuartel quieren hacer su propia mini-procesión con rollos de cartulina hechos a mano.",
      left: {
        label: "Que no toquen nada, que estorban",
        r: 11, g: -16,
        react: "Hillel te riñe con cariño: «Sin los pequeños no hay futuro en la Mananta»."
      },
      right: {
        label: "¡Organizadles su desfile en el patio!",
        r: -10, g: 15,
        react: "Éxito absoluto. Un niño ya exige salir de Zadok el año que viene."
      }
    },
    {
      doctor: "zadok",
      text: "Suena a lo lejos la diana de los romanos y un hermano empieza a tararearla con entusiasmo dentro del cuartel.",
      left: {
        label: "¡Silencio! ¡Multa de una ronda!",
        r: 14, g: -11,
        react: "Zadok no pasa ni una, aunque la multa de la ronda alegra al personal."
      },
      right: {
        label: "Déjalo, que la musiquilla es pegadiza",
        r: -12, g: 13,
        react: "Al minuto hasta el propio Zadok está marcando el compás con el pie."
      }
    },
    {
      doctor: "gamaliel",
      text: "Un periodista local pide una frase solemne que resuma la filosofía de Los Doctores de la Ley para el periódico.",
      left: {
        label: "«Cumplimiento estricto y respeto secular»",
        r: 13, g: -9,
        react: "Titular serio y elegante. Shammai recorta la página para enmarcarla."
      },
      right: {
        label: "«Ley, historia y el mejor ambiente del pueblo»",
        r: -10, g: 13,
        react: "Gamaliel borda el titular. Todo Puente Genil comparte la entrevista."
      }
    },
    {
      doctor: "shammai",
      text: "En plena subida empinada, alguien saca caramelos de menta del bolsillo para repartirlos entre los cuatro Doctores.",
      left: {
        label: "¡Nada de mascar en el cortejo!",
        r: 13, g: -11,
        react: "Compostura intachable. Ni un movimiento de mandíbula bajo el rostrillo."
      },
      right: {
        label: "Pasa uno disimuladamente, que se seca la voz",
        r: -11, g: 12,
        react: "Operación caramelo completada con sigilo digno de espías."
      }
    },
    {
      doctor: "hillel",
      text: "Última noche de Semana Santa: la junta propone guardar todo ya y cerrar temprano, o brindar una última vez por el año que viene.",
      left: {
        label: "Recoger todo ordenado y a descansar",
        r: 12, g: -12,
        react: "Rostrillos guardados como oro en paño. El lunes lo agradeceréis."
      },
      right: {
        label: "¡Último brindis por Los Doctores de la Ley!",
        r: -11, g: 13,
        react: "¡Viva Puente Genil y viva el cuartel! Se cierra la semana por todo lo alto."
      }
    }
  ];

  // -------------------------------------------------------------------
  // 3. FINALES TEMÁTICOS
  // -------------------------------------------------------------------
  const ENDINGS = {
    rigorHigh: {
      badge: "EXCESO DE RIGOR (100)",
      icon: "🏛️",
      title: "El Sanedrín de Hierro",
      desc: "Habéis convertido el cuartel de la calle Cerrillo en un monasterio de clausura. Shammai llora de orgullo y las túnicas brillan, pero nadie se atreve ni a toser ni a abrir una botella."
    },
    rigorLow: {
      badge: "CAOS TOTAL (RIGOR 0)",
      icon: "🎭",
      title: "Anarquía en la Cuesta Baena",
      desc: "Se ha perdido hasta el orden de la fila. Uno lleva el rostrillo del revés, otro ha cambiado la Torá por una bolsa de patatas y Zadok se ha ido indignado a quejarse a los romanos."
    },
    graciaHigh: {
      badge: "DEMASIADA GUASA (100)",
      icon: "🍷",
      title: "Feria Perpetua en el Cuartel",
      desc: "Tanto cachondeo, tanto membrillo y tanta sobremesa que cuando salís por la puerta la procesión ya viene de recogida. Hillel se ríe y pide otra ronda mientras la banda se marcha."
    },
    graciaLow: {
      badge: "AMBIENTE HELADO (GRACIA 0)",
      icon: "❄️",
      title: "Motín en el Cuartel",
      desc: "Ni una sonrisa, ni un chascarrillo, ni una tapita. Los hermanos han colgado los rostrillos y se han mudado en bloque al cuartel de enfrente."
    },
    victory: {
      badge: "¡SEMANA SANTA COMPLETADA!",
      icon: "👑",
      title: "Presidente Supremo del Sanedrín",
      desc: "¡Maestría absoluta! Has superado los 26 dilemas manteniendo en paz a Hillel, Gamaliel, Shammai y Zadok. Tu retrato ya merece sitio de honor en el cuartel."
    }
  };

  // -------------------------------------------------------------------
  // 4. MOTOR DE AUDIO SINTETIZADO (SIN ARCHIVOS EXTERNOS)
  // -------------------------------------------------------------------
  let audioCtx = null;
  let soundEnabled = true;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function playTone(freq, duration, type = "triangle", gainVal = 0.08, delay = 0) {
    if (!soundEnabled) return;
    initAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function sfxSwipe(dir) {
    if (dir === "left") {
      playTone(260, 0.11, "sawtooth", 0.05);
      playTone(210, 0.13, "triangle", 0.06, 0.05);
    } else {
      playTone(392, 0.1, "triangle", 0.06);
      playTone(523.25, 0.13, "sine", 0.06, 0.05);
    }
  }

  function sfxGameOver(isVictory) {
    if (isVictory) {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        playTone(f, 0.22, "triangle", 0.08, i * 0.09)
      );
    } else {
      [330, 293.66, 246.94, 196].forEach((f, i) =>
        playTone(f, 0.2, "sawtooth", 0.06, i * 0.1)
      );
    }
  }

  // -------------------------------------------------------------------
  // 5. ESTADO DEL JUEGO Y ELEMENTOS DEL DOM
  // -------------------------------------------------------------------
  const STORAGE_KEY = "sanedrin_equilibrio_best_v1";

  const state = {
    rigor: 50,
    gracia: 50,
    solved: 0,
    best: Number(localStorage.getItem(STORAGE_KEY) || 0),
    deck: [],
    current: null,
    endless: false,
    victoryShown: false,
    locked: false
  };

  const els = {
    screenStart: document.getElementById("screenStart"),
    screenGame: document.getElementById("screenGame"),
    screenEnd: document.getElementById("screenEnd"),
    startDoctorsPreview: document.getElementById("startDoctorsPreview"),
    startRecord: document.getElementById("startRecord"),
    btnPlay: document.getElementById("btnPlay"),
    btnSound: document.getElementById("btnSound"),
    soundIcon: document.getElementById("soundIcon"),
    btnDoctors: document.getElementById("btnDoctors"),
    modalDoctors: document.getElementById("modalDoctors"),
    btnCloseModal: document.getElementById("btnCloseModal"),
    doctorsModalList: document.getElementById("doctorsModalList"),

    meterRigor: document.getElementById("meterRigor"),
    meterGracia: document.getElementById("meterGracia"),
    barRigor: document.getElementById("barRigor"),
    barGracia: document.getElementById("barGracia"),
    valRigor: document.getElementById("valRigor"),
    valGracia: document.getElementById("valGracia"),
    dotRigor: document.getElementById("dotRigor"),
    dotGracia: document.getElementById("dotGracia"),

    statTurn: document.getElementById("statTurn"),
    statMode: document.getElementById("statMode"),
    statBest: document.getElementById("statBest"),
    reactionBanner: document.getElementById("reactionBanner"),

    dilemmaCard: document.getElementById("dilemmaCard"),
    stampLeft: document.getElementById("stampLeft"),
    stampRight: document.getElementById("stampRight"),
    cardSchool: document.getElementById("cardSchool"),
    cardSymbol: document.getElementById("cardSymbol"),
    cardPortrait: document.getElementById("cardPortrait"),
    cardSpeaker: document.getElementById("cardSpeaker"),
    cardText: document.getElementById("cardText"),
    choicePreview: document.getElementById("choicePreview"),

    btnLeft: document.getElementById("btnLeft"),
    btnRight: document.getElementById("btnRight"),
    labelLeft: document.getElementById("labelLeft"),
    labelRight: document.getElementById("labelRight"),

    endBadge: document.getElementById("endBadge"),
    endIcon: document.getElementById("endIcon"),
    endTitle: document.getElementById("endTitle"),
    endDesc: document.getElementById("endDesc"),
    endScore: document.getElementById("endScore"),
    endBest: document.getElementById("endBest"),
    endRigor: document.getElementById("endRigor"),
    endGracia: document.getElementById("endGracia"),
    btnContinueEndless: document.getElementById("btnContinueEndless"),
    btnRestart: document.getElementById("btnRestart"),
    btnShare: document.getElementById("btnShare"),
    shareFeedback: document.getElementById("shareFeedback")
  };

  let lastEndingTitle = "";

  // -------------------------------------------------------------------
  // 6. UTILIDADES Y RENDERIZADO INICIAL
  // -------------------------------------------------------------------
  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function showScreen(screenEl) {
    [els.screenStart, els.screenGame, els.screenEnd].forEach((s) =>
      s.classList.remove("screen-active")
    );
    screenEl.classList.add("screen-active");
  }

  function renderDoctorsShowcase() {
    const list = Object.values(DOCTORS);
    els.startDoctorsPreview.innerHTML = list
      .map(
        (d) => `
      <button type="button" class="mini-doc" data-open-modal="1" title="${d.name} (${d.school})">
        ${getDoctorSVG(d.id)}
        <span class="mini-doc-name">${d.name}</span>
        <span class="mini-doc-sym">${d.colorName}</span>
      </button>`
      )
      .join("");

    els.doctorsModalList.innerHTML = list
      .map(
        (d) => `
      <div class="doc-info-card">
        ${getDoctorSVG(d.id)}
        <div>
          <h3>${d.name}</h3>
          <div class="doc-meta">${d.school} · Túnica ${d.colorName} · ${d.symbolName}</div>
          <p class="doc-desc">${d.desc}</p>
        </div>
      </div>`
      )
      .join("");

    els.startDoctorsPreview.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", openModal);
    });
  }

  function updateRecordLabels() {
    els.startRecord.textContent =
      state.best > 0
        ? `🏆 Tu mejor marca en el cuartel: ${state.best} dilemas`
        : "Consejo: también puedes jugar con las flechas ← y → en ordenador.";
    els.statBest.textContent = `Récord: ${state.best}`;
  }

  function updateMeters() {
    const r = Math.max(0, Math.min(100, state.rigor));
    const g = Math.max(0, Math.min(100, state.gracia));
    els.barRigor.style.width = `${r}%`;
    els.barGracia.style.width = `${g}%`;
    els.valRigor.textContent = r;
    els.valGracia.textContent = g;

    els.meterRigor.classList.toggle("danger", r <= 20 || r >= 80);
    els.meterGracia.classList.toggle("danger", g <= 20 || g >= 80);
  }

  function setImpactDots(option) {
    els.dotRigor.className = "meter-indicator";
    els.dotGracia.className = "meter-indicator";
    if (!option) return;

    if (Math.abs(option.r) >= 13) els.dotRigor.classList.add("active-lg");
    else if (option.r !== 0) els.dotRigor.classList.add("active-sm");

    if (Math.abs(option.g) >= 13) els.dotGracia.classList.add("active-lg");
    else if (option.g !== 0) els.dotGracia.classList.add("active-sm");
  }

  // -------------------------------------------------------------------
  // 7. FLUJO DE PARTIDA
  // -------------------------------------------------------------------
  function startGame() {
    initAudio();
    state.rigor = 50;
    state.gracia = 50;
    state.solved = 0;
    state.endless = false;
    state.victoryShown = false;
    state.locked = false;
    state.deck = shuffle(DILEMAS);

    els.reactionBanner.textContent = "";
    els.reactionBanner.classList.remove("visible");
    els.statMode.textContent = "Semana Santa";
    updateMeters();
    updateRecordLabels();
    showScreen(els.screenGame);
    nextCard();
  }

  function continueEndless() {
    state.endless = true;
    state.locked = false;
    state.deck = shuffle(DILEMAS);
    els.statMode.textContent = "Madrugá Infinita 🔥";
    showScreen(els.screenGame);
    nextCard();
  }

  function nextCard() {
    if (state.deck.length === 0) {
      if (!state.endless && !state.victoryShown) {
        state.victoryShown = true;
        finishGame("victory");
        return;
      }
      state.deck = shuffle(DILEMAS);
    }

    state.current = state.deck.pop();
    const doc = DOCTORS[state.current.doctor];

    els.statTurn.textContent = state.endless
      ? `Dilema #${state.solved + 1}`
      : `Dilema ${state.solved + 1} / ${DILEMAS.length}`;

    els.cardSchool.textContent = `${doc.school} · ${doc.colorName}`;
    els.cardSymbol.textContent = doc.symbolName;
    els.cardPortrait.innerHTML = getDoctorSVG(doc.id);
    els.cardSpeaker.textContent = doc.name;
    els.cardText.textContent = state.current.text;
    els.labelLeft.textContent = state.current.left.label;
    els.labelRight.textContent = state.current.right.label;

    resetCardVisual();
    els.dilemmaCard.classList.remove("fly-left", "fly-right");
    // Reiniciar animación de entrada
    els.dilemmaCard.classList.remove("card-enter");
    void els.dilemmaCard.offsetWidth;
    els.dilemmaCard.classList.add("card-enter");
    state.locked = false;
  }

  function resetCardVisual() {
    els.dilemmaCard.style.transform = "";
    els.stampLeft.style.opacity = "0";
    els.stampRight.style.opacity = "0";
    els.choicePreview.textContent = "Desliza ← / → o pulsa los botones de abajo";
    els.choicePreview.className = "card-choice-preview";
    setImpactDots(null);
  }

  function commitChoice(direction) {
    if (state.locked || !state.current) return;
    state.locked = true;

    const chosen = direction === "left" ? state.current.left : state.current.right;
    sfxSwipe(direction);

    els.dilemmaCard.classList.add(direction === "left" ? "fly-left" : "fly-right");
    els.stampLeft.style.opacity = direction === "left" ? "1" : "0";
    els.stampRight.style.opacity = direction === "right" ? "1" : "0";

    // Aplicar cambios
    state.rigor = Math.max(0, Math.min(100, state.rigor + chosen.r));
    state.gracia = Math.max(0, Math.min(100, state.gracia + chosen.g));
    state.solved += 1;

    if (state.solved > state.best) {
      state.best = state.solved;
      localStorage.setItem(STORAGE_KEY, String(state.best));
    }

    updateMeters();
    updateRecordLabels();
    setImpactDots(null);

    // Mostrar reacción cómica
    els.reactionBanner.textContent = chosen.react;
    els.reactionBanner.classList.add("visible");

    setTimeout(() => {
      if (state.rigor >= 100) return finishGame("rigorHigh");
      if (state.rigor <= 0) return finishGame("rigorLow");
      if (state.gracia >= 100) return finishGame("graciaHigh");
      if (state.gracia <= 0) return finishGame("graciaLow");
      nextCard();
    }, 280);
  }

  function finishGame(endingKey) {
    const info = ENDINGS[endingKey];
    const isVictory = endingKey === "victory";
    lastEndingTitle = info.title;
    sfxGameOver(isVictory);

    els.endBadge.textContent = info.badge;
    els.endIcon.textContent = info.icon;
    els.endTitle.textContent = info.title;
    els.endDesc.textContent = info.desc;
    els.endScore.textContent = state.solved;
    els.endBest.textContent = state.best;
    els.endRigor.textContent = state.rigor;
    els.endGracia.textContent = state.gracia;
    els.shareFeedback.textContent = "";

    els.btnContinueEndless.classList.toggle("hidden", !isVictory);
    showScreen(els.screenEnd);
  }

  // -------------------------------------------------------------------
  // 8. ARRASTRE TÁCTIL Y RATÓN (POINTER EVENTS)
  // -------------------------------------------------------------------
  let dragging = false;
  let startX = 0;
  let currentX = 0;
  const SWIPE_THRESHOLD = 78;

  function onPointerDown(e) {
    if (state.locked) return;
    dragging = true;
    startX = e.clientX;
    currentX = 0;
    els.dilemmaCard.classList.add("dragging");
    els.dilemmaCard.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e) {
    if (!dragging || state.locked) return;
    currentX = e.clientX - startX;
    const rotate = currentX * 0.065;
    els.dilemmaCard.style.transform = `translateX(${currentX}px) rotate(${rotate}deg)`;

    const progress = Math.min(1, Math.abs(currentX) / SWIPE_THRESHOLD);

    if (currentX < -18) {
      els.stampLeft.style.opacity = String(progress);
      els.stampRight.style.opacity = "0";
      els.choicePreview.textContent = `← ${state.current.left.label}`;
      els.choicePreview.className = "card-choice-preview preview-left";
      setImpactDots(state.current.left);
    } else if (currentX > 18) {
      els.stampRight.style.opacity = String(progress);
      els.stampLeft.style.opacity = "0";
      els.choicePreview.textContent = `${state.current.right.label} →`;
      els.choicePreview.className = "card-choice-preview preview-right";
      setImpactDots(state.current.right);
    } else {
      resetCardVisual();
      els.dilemmaCard.style.transform = `translateX(${currentX}px) rotate(${rotate}deg)`;
    }
  }

  function onPointerUp() {
    if (!dragging) return;
    dragging = false;
    els.dilemmaCard.classList.remove("dragging");

    if (currentX <= -SWIPE_THRESHOLD) {
      commitChoice("left");
    } else if (currentX >= SWIPE_THRESHOLD) {
      commitChoice("right");
    } else {
      resetCardVisual();
    }
  }

  // -------------------------------------------------------------------
  // 9. COMPARTIR RESULTADO Y MODAL
  // -------------------------------------------------------------------
  async function shareResult() {
    const url = window.location.href;
    const text =
      `⚖️ El Equilibrio del Sanedrín (Puente Genil)\n` +
      `He resuelto ${state.solved} dilemas en el cuartel de Los 4 Doctores de la Ley.\n` +
      `Final: «${lastEndingTitle}» (⚖️ ${state.rigor} | 🕊️ ${state.gracia})\n` +
      `¿Superas mi marca? ${url}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "El Equilibrio del Sanedrín",
          text
        });
        els.shareFeedback.textContent = "¡Compartido con éxito!";
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        els.shareFeedback.textContent = "¡Resultado copiado! Pégalo en tu grupo de WhatsApp.";
      } else {
        els.shareFeedback.textContent = text;
      }
    } catch (_err) {
      // El usuario canceló el diálogo nativo
    }
  }

  function openModal() {
    els.modalDoctors.classList.remove("hidden");
  }

  function closeModal() {
    els.modalDoctors.classList.add("hidden");
  }

  // -------------------------------------------------------------------
  // 10. EVENTOS
  // -------------------------------------------------------------------
  els.btnPlay.addEventListener("click", startGame);
  els.btnRestart.addEventListener("click", startGame);
  els.btnContinueEndless.addEventListener("click", continueEndless);
  els.btnShare.addEventListener("click", shareResult);

  els.btnLeft.addEventListener("click", () => commitChoice("left"));
  els.btnRight.addEventListener("click", () => commitChoice("right"));

  // Previsualizar puntos de impacto al pasar el ratón en PC
  els.btnLeft.addEventListener("mouseenter", () => {
    if (state.current && !state.locked) setImpactDots(state.current.left);
  });
  els.btnRight.addEventListener("mouseenter", () => {
    if (state.current && !state.locked) setImpactDots(state.current.right);
  });
  els.btnLeft.addEventListener("mouseleave", () => setImpactDots(null));
  els.btnRight.addEventListener("mouseleave", () => setImpactDots(null));

  // Pointer events para arrastrar la carta
  els.dilemmaCard.addEventListener("pointerdown", onPointerDown);
  els.dilemmaCard.addEventListener("pointermove", onPointerMove);
  els.dilemmaCard.addEventListener("pointerup", onPointerUp);
  els.dilemmaCard.addEventListener("pointercancel", onPointerUp);

  // Teclado en ordenador
  window.addEventListener("keydown", (e) => {
    if (!els.screenGame.classList.contains("screen-active")) return;
    if (!els.modalDoctors.classList.contains("hidden")) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      commitChoice("left");
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      commitChoice("right");
    }
  });

  // Sonido y modal
  els.btnSound.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    els.soundIcon.textContent = soundEnabled ? "🔊" : "🔇";
    if (soundEnabled) playTone(523.25, 0.08, "sine", 0.06);
  });

  els.btnDoctors.addEventListener("click", openModal);
  els.btnCloseModal.addEventListener("click", closeModal);
  els.modalDoctors.addEventListener("click", (e) => {
    if (e.target === els.modalDoctors) closeModal();
  });

  // Inicializar
  renderDoctorsShowcase();
  updateRecordLabels();
})();
