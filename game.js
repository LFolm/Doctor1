/* =====================================================================
   EL EQUILIBRIO DEL SANEDRÍN 2.0 — LOS 4 SELLOS DE LA TORÁ
   Los 4 Doctores de la Ley · Semana Santa de Puente Genil
   ---------------------------------------------------------------------
   Novedades v2.0:
   1) Objetivo principal: conquistar los 4 Sellos de la Torá
      (Menorah, Mezuzah, Jai y Octograma).
   2) Campaña de 5 Días de Semana Santa con Pruebas de Fuego.
   3) Tramas con memoria: tus decisiones del Sábado vuelven a aparecer.
   ===================================================================== */

(function () {
  "use strict";

  // -------------------------------------------------------------------
  // 1. LOS 4 DOCTORES DE LA LEY Y SUS SELLOS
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
      sealKey: "jai",
      sealEmoji: "חי",
      sealRule: "Sábado de Gloria: termina el día con Gracia ≥ 65.",
      desc: "Presidente del Sanedrín y alma compasiva. Premia la hospitalidad, la guasa sana y la unión del cuartel."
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
      sealKey: "octograma",
      sealEmoji: "✴",
      sealRule: "Domingo de Resurrección: cierra la semana entre 35 y 65 en ambas barras.",
      desc: "Nieto de Hillel y diplomático nato. Otorga el Octograma a quien logra cerrar la Semana Santa en perfecto equilibrio."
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
      sealKey: "menorah",
      sealEmoji: "🕎",
      sealRule: "Jueves Santo: termina el desfile con Rigor ≥ 65.",
      desc: "Rigor puro y cumplimiento estricto de la Ley. Solo concede la Menorah si el cortejo brilla por su seriedad."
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
      sealKey: "mezuzah",
      sealEmoji: "📜",
      sealRule: "Viernes Santo: supera la Diana Romana con Rigor ≥ 50 y Gracia ≥ 35.",
      desc: "Discípulo impetuoso de Shammai y vigilante incansable ante el Imperio Romano. Premia la templanza y el orgullo del cuartel."
    }
  };

  const SEALS_META = [
    { key: "menorah", name: "Menorah", doctor: "Shammai", icon: "🕎" },
    { key: "mezuzah", name: "Mezuzah", doctor: "Zadok", icon: "📜" },
    { key: "jai", name: "El Jai", doctor: "Hillel", icon: "חי" },
    { key: "octograma", name: "Octograma", doctor: "Gamaliel", icon: "✴" }
  ];

  function getDoctorSVG(docId) {
    const d = DOCTORS[docId] || DOCTORS.hillel;

    let symbolSVG = "";
    if (docId === "hillel") {
      symbolSVG = `<text x="79" y="83" text-anchor="middle" font-size="13" font-weight="900" fill="${d.trim}" font-family="serif">חי</text>`;
    } else if (docId === "gamaliel") {
      symbolSVG = `
        <g transform="translate(79,78)" fill="none" stroke="${d.trim}" stroke-width="1.5">
          <rect x="-5.5" y="-5.5" width="11" height="11"/>
          <rect x="-5.5" y="-5.5" width="11" height="11" transform="rotate(45)"/>
        </g>`;
    } else if (docId === "shammai") {
      symbolSVG = `
        <g transform="translate(79,82)" stroke="${d.trim}" stroke-width="1.3" fill="none" stroke-linecap="round">
          <line x1="0" y1="3" x2="0" y2="-8"/>
          <line x1="-4" y1="3" x2="4" y2="3"/>
          <path d="M-7,-7 C-7,-1 7,-1 7,-7"/>
          <path d="M-4.5,-7 C-4.5,-3 4.5,-3 4.5,-7"/>
          <path d="M-2.2,-7 C-2.2,-4.8 2.2,-4.8 2.2,-7"/>
        </g>`;
    } else {
      symbolSVG = `
        <g transform="translate(79,78)">
          <rect x="-3.5" y="-8" width="7" height="16" rx="2.5" fill="none" stroke="${d.trim}" stroke-width="1.5"/>
          <line x1="0" y1="-5" x2="0" y2="5" stroke="${d.trim}" stroke-width="1.3"/>
        </g>`;
    }

    return `
      <svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M18 108 C20 74, 34 64, 55 64 C76 64, 90 74, 92 108 Z" fill="${d.robe}" stroke="${d.trim}" stroke-width="2"/>
        <path d="M41 66 L69 66 L64 108 L46 108 Z" fill="${d.robeDark}" stroke="${d.trim}" stroke-width="1.5"/>
        <path d="M55 72 L59 80 L55 88 L51 80 Z" fill="${d.trim}" opacity="0.85"/>
        <path d="M31 44 C29 22, 42 13, 55 13 C68 13, 81 22, 79 44 L83 64 L27 64 Z" fill="${d.robeDark}"/>
        <path d="M32 34 C38 22, 72 22, 78 34 C76 26, 67 16, 55 16 C43 16, 34 26, 32 34 Z" fill="${d.robe}" stroke="${d.trim}" stroke-width="1.6"/>
        <path d="M34 33 Q55 27 76 33" fill="none" stroke="${d.trim}" stroke-width="2"/>
        <ellipse cx="55" cy="46" rx="16" ry="18" fill="${d.skin}" stroke="#6b4423" stroke-width="1.2"/>
        <path d="M44 41 Q48 39 51 41" fill="none" stroke="#3b2619" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M59 41 Q62 39 66 41" fill="none" stroke="#3b2619" stroke-width="1.6" stroke-linecap="round"/>
        <ellipse cx="48" cy="44.5" rx="2.3" ry="1.6" fill="#1e1326"/>
        <ellipse cx="62" cy="44.5" rx="2.3" ry="1.6" fill="#1e1326"/>
        <path d="M55 43 L53.5 50 L56.5 50" fill="none" stroke="#a06d46" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M39 49 C39 61, 47 69, 55 69 C63 69, 71 61, 71 49 C67 54, 61 54, 55 54 C49 54, 43 54, 39 49 Z" fill="${d.beard}"/>
        <path d="M48 53 Q55 51 62 53" fill="none" stroke="#1e1326" stroke-width="1.4" opacity="0.5"/>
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
  // 2. DEFINICIÓN DE LOS 5 DÍAS DE SEMANA SANTA (CON OBJETIVOS Y SELLOS)
  // -------------------------------------------------------------------
  const DAYS = [
    {
      index: 0,
      shortName: "Sábado de Romanos",
      title: "Día 1 · Sábado de Romanos",
      sealKey: null,
      missionIcon: "⚡",
      missionText: "Prepara el cuartel (tus decisiones dejan huella)",
      nextPreview: "Sube el Rigor a ≥ 65 antes de acabar el Jueves Santo para conquistar la Menorah de Shammai.",
      targetRigor: null,
      targetGracia: null,
      checkSeal: () => null,
      summary: (flags) => {
        const notes = [];
        notes.push(flags.zapatillas ? "👟 Deportivas consentidas" : "🩴 Alpargata estricta");
        notes.push(flags.romanosHostil ? "🚪 Postigos cerrados a los Romanos" : "👏 Aplausos a los Romanos");
        notes.push(flags.qrPuesto ? "📱 QR colgado en la puerta" : "📵 Cuartel sin pantallas");
        return {
          won: null,
          badge: "FIN DEL SÁBADO DE ROMANOS",
          icon: "🎺",
          title: "¡El cuartel ya está en marcha!",
          desc: `Has sembrado el carácter de tu Semana Santa: ${notes.join(" · ")}. Prepárate, porque todo esto volverá a salir a la luz...`
        };
      }
    },
    {
      index: 1,
      shortName: "Jueves Santo",
      title: "Día 2 · Jueves Santo",
      sealKey: "menorah",
      missionIcon: "🕎",
      missionText: "Sello Menorah: acaba el día con Rigor ≥ 65",
      nextPreview: "El Viernes Santo llega la Diana Romana. Mantén Rigor ≥ 50 y Gracia ≥ 35 para ganar la Mezuzah de Zadok.",
      targetRigor: [65, 99],
      targetGracia: null,
      checkSeal: (s) => s.rigor >= 65,
      summary: (_flags, won) =>
        won
          ? {
              won: true,
              badge: "¡SELLO DE SHAMMAI CONQUISTADO!",
              icon: "🕎",
              title: "La Menorah ilumina el cortejo",
              desc: "Paso marcial, túnicas impecables y ni un murmullo en la Matallana. Shammai asiente con orgullo y te entrega el Sello de la Menorah."
            }
          : {
              won: false,
              badge: "JUEVES SANTO COMPLETADO",
              icon: "🕯️",
              title: "Shammai se guarda la Menorah",
              desc: "El desfile ha salido adelante con alegría, pero te faltó empujar el Rigor hasta 65 para convencer al doctor más estricto del Sanedrín."
            }
    },
    {
      index: 2,
      shortName: "Viernes Santo",
      title: "Día 3 · Viernes Santo (La Diana)",
      sealKey: "mezuzah",
      missionIcon: "📜",
      missionText: "Sello Mezuzah: Rigor ≥ 50 y Gracia ≥ 35",
      nextPreview: "El Sábado de Gloria toca convivencia. Empuja la Gracia hasta ≥ 65 para ganarte El Jai de Hillel.",
      targetRigor: [50, 99],
      targetGracia: [35, 99],
      checkSeal: (s) => s.rigor >= 50 && s.gracia >= 35,
      summary: (flags, won) =>
        won
          ? {
              won: true,
              badge: "¡SELLO DE ZADOK CONQUISTADO!",
              icon: "📜",
              title: "Honor intacto tras la Diana Romana",
              desc: flags.romanosHostil
                ? "Pese al pique con los Romanos bajo el balcón, has mantenido el tipo con firmeza y arte. Zadok te concede la Mezuzah."
                : "Has sabido tratar con el Imperio Romano sin perder ni un ápice de autoridad. Zadok, sorprendido, te entrega la Mezuzah."
            }
          : {
              won: false,
              badge: "VIERNES SANTO COMPLETADO",
              icon: "🎺",
              title: "Zadok frunce el ceño",
              desc: "Entre la Diana y la cuesta no cuadraron los números (hacía falta Rigor ≥ 50 y Gracia ≥ 35). Zadok se queda su Mezuzah por ahora."
            }
    },
    {
      index: 3,
      shortName: "Sábado de Gloria",
      title: "Día 4 · Sábado de Gloria",
      sealKey: "jai",
      missionIcon: "חי",
      missionText: "Sello El Jai: acaba el día con Gracia ≥ 65",
      nextPreview: "Último día: Domingo de Resurrección. Reconduce ambas barras entre 35 y 65 para conquistar el Octograma de Gamaliel.",
      targetRigor: null,
      targetGracia: [65, 99],
      checkSeal: (s) => s.gracia >= 65,
      summary: (_flags, won) =>
        won
          ? {
              won: true,
              badge: "¡SELLO DE HILLEL CONQUISTADO!",
              icon: "חי",
              title: "El Jai brilla en la calle Cerrillo",
              desc: "Risas, convivencia, puertas abiertas y cero malos rollos. Hillel levanta su copa y te concede el Sello de la Vida."
            }
          : {
              won: false,
              badge: "SÁBADO DE GLORIA COMPLETADO",
              icon: "🕊️",
              title: "Hillel esperaba algo más de guasa",
              desc: "Buena jornada, pero la Gracia no llegó a 65. Hillel te da un abrazo igual, aunque guarda El Jai para otra Semana Santa."
            }
    },
    {
      index: 4,
      shortName: "Domingo de Resurrección",
      title: "Día 5 · Domingo de Resurrección",
      sealKey: "octograma",
      missionIcon: "✴",
      missionText: "Sello Octograma: ambas barras entre 35 y 65",
      nextPreview: "",
      targetRigor: [35, 65],
      targetGracia: [35, 65],
      checkSeal: (s) =>
        s.rigor >= 35 && s.rigor <= 65 && s.gracia >= 35 && s.gracia <= 65,
      summary: null
    }
  ];

  // -------------------------------------------------------------------
  // 3. CARTAS DE SEMILLA (DÍA 1) — CREAN TRAMAS CON MEMORIA
  // -------------------------------------------------------------------
  const DAY1_CARDS = [
    {
      doctor: "shammai",
      text: "Un hermano nuevo pregunta si puede salir con zapatillas deportivas debajo de la túnica «porque los adoquines de la Cuesta Baena matan».",
      left: {
        label: "Ni hablar: alpargata estricta",
        r: 10, g: -10,
        setFlag: { zapatillas: false },
        react: "Shammai aprueba: «El dolor templa el espíritu y el empeine»."
      },
      right: {
        label: "Que se las ponga, pero negras",
        r: -10, g: 10,
        setFlag: { zapatillas: true },
        react: "Hillel guiña un ojo: «Mientras no lleven luces LED, nadie lo nota»."
      }
    },
    {
      doctor: "zadok",
      text: "Pasa el Imperio Romano tocando por la calle Cerrillo y un hermano propone salir al balcón a aplaudirles.",
      left: {
        label: "¡Jamás! Cerrad los postigos",
        r: 10, g: -10,
        setFlag: { romanosHostil: true },
        react: "Zadok resopla: «¡A los romanos ni agua, que luego se crecen!»"
      },
      right: {
        label: "Aplaudid, que somos vecinos",
        r: -10, g: 10,
        setFlag: { romanosHostil: false },
        react: "Gamaliel sonríe: «La diplomacia también es tradición pontanesa»."
      }
    },
    {
      doctor: "gamaliel",
      text: "Un hermano ha impreso un código QR para ponerlo en la puerta del cuartel y que la gente juegue a este juego en el móvil.",
      left: {
        label: "Nada de pantallas en el cuartel",
        r: 8, g: -8,
        setFlag: { qrPuesto: false },
        react: "Shammai frunce el ceño: «Demasiada modernidad en la calle Cerrillo»."
      },
      right: {
        label: "¡Ponlo grande junto a la puerta!",
        r: -8, g: 8,
        setFlag: { qrPuesto: true },
        react: "Gamaliel ya está jugando en su móvil para marcar el primer récord."
      }
    },
    {
      doctor: "hillel",
      special: "climax",
      text: "Primer ensayo general: alguien saca una bandeja de carne de membrillo de Puente Genil y vino de la tierra cinco minutos antes de vestirse.",
      left: {
        label: "Cerrad la despensa hasta la vuelta",
        r: 10, g: -8,
        setFlag: { membrilloLibre: false },
        react: "Zadok echa el candado: «¡Primero el deber, luego el membrillo!»"
      },
      right: {
        label: "Una tapita rápida y al ensayo",
        r: -8, g: 10,
        setFlag: { membrilloLibre: true },
        react: "Hillel brinda: «Con el estómago contento se ensaya el doble de bien»."
      }
    }
  ];

  // -------------------------------------------------------------------
  // 4. CARTAS DE MEMORIA (CONSECUENCIAS DE TUS DECISIONES)
  // -------------------------------------------------------------------
  const MEMORY_CARDS = {
    zapatillasTrue: {
      doctor: "shammai",
      special: "memory",
      text: "⚡ ¡Consecuencia! Al hermano al que le consentiste las deportivas le está haciendo un fotógrafo local un primer plano a los pies en plena Cuesta Baena.",
      left: {
        label: "Que baje la túnica y pise firme",
        r: 12, g: -10,
        react: "Operación camuflaje completada. En la foto solo se ve terciopelo."
      },
      right: {
        label: "Bromea: «Son edición limitada 1918»",
        r: -10, g: 10,
        react: "El fotógrafo se parte de risa y promete recortar la foto por los tobillos."
      }
    },
    zapatillasFalse: {
      doctor: "hillel",
      special: "memory",
      text: "⚡ ¡Consecuencia! El hermano al que obligaste a ir con alpargata rígida lleva dos ampollas heroicas en mitad de la Cuesta Baena.",
      left: {
        label: "Aprieta los dientes: ¡historia viva!",
        r: 12, g: -12,
        react: "Aguanta como un campeón. Shammai le propone para una medalla."
      },
      right: {
        label: "Dale relevo y tiritas en la esquina",
        r: -10, g: 12,
        react: "Hillel aplaude: «La Ley se hizo para el hombre, y sus pies también»."
      }
    },
    romanosHostilTrue: {
      doctor: "zadok",
      special: "memory",
      text: "⚡ ¡Consecuencia! Por haberles cerrado los postigos el sábado, el Imperio Romano se ha parado JUSTO bajo nuestro balcón a las 7 AM tocando la Diana a todo pulmón.",
      left: {
        label: "Salid con los rostrillos serios y firmes",
        r: 10, g: -8,
        react: "Mirada de bronce desde el balcón. Los Romanos ríen y saludan respetuosos."
      },
      right: {
        label: "Tiradles confeti y aplaudid el pique",
        r: -10, g: 12,
        react: "Ovación mutua en toda la calle Cerrillo. El pique queda en tablas."
      }
    },
    romanosHostilFalse: {
      doctor: "zadok",
      special: "memory",
      text: "⚡ ¡Consecuencia! Como les aplaudiste el sábado, un centurión amigo entra al cuartel invitando a café y pide cambiarse su casco de plumas por un rostrillo para una foto.",
      left: {
        label: "¡El rostrillo ni se toca, centurión!",
        r: 10, g: -8,
        react: "Zadok asiente satisfecho: «Café sí, pero las reliquias se respetan»."
      },
      right: {
        label: "Foto rápida juntos y café para todos",
        r: -10, g: 12,
        react: "La foto de romanos y doctores juntos ya es la más compartida del pueblo."
      }
    },
    qrTrue: {
      doctor: "gamaliel",
      special: "memory",
      text: "⚡ ¡Consecuencia! Gracias al QR que pusiste en la puerta, hay media calle Cerrillo picada en la acera intentando sacar los 4 Sellos en el móvil.",
      left: {
        label: "Organiza un torneo oficial en la barra",
        r: 6, g: -4,
        react: "¡Lleno hasta la bandera! Hasta los veteranos preguntan cómo se desliza."
      },
      right: {
        label: "Quien supere 3 Sellos tiene tapa gratis",
        r: -12, g: 14,
        react: "Locura absoluta en el cuartel. Hillel ya está cortando más queso."
      }
    },
    qrFalse: {
      doctor: "shammai",
      special: "memory",
      text: "⚡ ¡Consecuencia! Como prohibiste el QR, los jóvenes han montado una partida clandestina en el móvil detrás de la barra y Shammai los ha pillado.",
      left: {
        label: "Confisca móviles hasta la noche",
        r: 10, g: -12,
        react: "Silencio sepulcral. Nadie saca ni el reloj de pulsera."
      },
      right: {
        label: "Déjales jugar si Shammai echa una",
        r: -12, g: 14,
        react: "Shammai juega «solo por supervisar»... y lleva media hora picado."
      }
    },
    membrilloTrue: {
      doctor: "hillel",
      special: "memory",
      text: "⚡ ¡Consecuencia! Al ver que abriste la despensa el sábado, hoy han traído hasta un perol... pero un primo moderno aparece con «sushi con aceite de la tierra».",
      left: {
        label: "¡Bacalao y salmorejo, fuera inventos!",
        r: 8, g: -6,
        react: "Hasta Hillel aplaude: «Con el comer de Puente Genil no se juega»."
      },
      right: {
        label: "Que lo prueben todos entre risas",
        r: -12, g: 12,
        react: "Zadok mira los palillos como si fueran lanzas romanas."
      }
    },
    membrilloFalse: {
      doctor: "hillel",
      special: "memory",
      text: "⚡ ¡Consecuencia! Por cerrar la despensa el sábado, hoy los hermanos llegan con un hambre feroz y amenazan con pedir hamburguesas al cuartel.",
      left: {
        label: "Se espera al guiso tradicional a su hora",
        r: 10, g: -12,
        react: "Los estómagos rugen más fuerte que los tambores de la esquina."
      },
      right: {
        label: "¡Saca ahora mismo el membrillo y el pan!",
        r: -12, g: 14,
        react: "Aplauso cerrado en el salón. Se ha evitado el motín gastronómico."
      }
    }
  };

  // -------------------------------------------------------------------
  // 5. POOLS DE DILEMAS POR JORNADA (VARIEDAD EN CADA PARTIDA)
  // -------------------------------------------------------------------
  const POOLS = {
    day2: [
      {
        doctor: "shammai",
        text: "Un hermano llega a vestirse con la túnica sin planchar porque «total, de noche y con la luz de los faroles no se nota».",
        left: {
          label: "Plancha de vapor inmediata",
          r: 12, g: -10,
          react: "Shammai saca la tabla: «Un Doctor de la Ley jamás sale arrugado»."
        },
        right: {
          label: "Estírala con la mano y tira p'alante",
          r: -10, g: 10,
          react: "En las fotos se notan hasta las dobleces del armario."
        }
      },
      {
        doctor: "gamaliel",
        text: "Justo al salir por la puerta descubres que dos hermanos se han intercambiado sin querer los rollos de la Torá (Menorah y Jai).",
        left: {
          label: "Parar la fila y corregir ya mismo",
          r: 12, g: -10,
          react: "Orden restaurado al segundo. Ni un fallo iconográfico."
        },
        right: {
          label: "Cambiádselo disimulando al andar",
          r: -10, g: 10,
          react: "Maniobra digna de circo en plena calle. Nadie se ha dado cuenta."
        }
      },
      {
        doctor: "shammai",
        text: "Un hermano ha perdido un botón dorado del peto de terciopelo cinco minutos antes de salir el cortejo.",
        left: {
          label: "Aguja e hilo ahora mismo",
          r: 10, g: -8,
          react: "Costura de urgencia en tres minutos. Impecable."
        },
        right: {
          label: "Pon la Torá delante y no se ve",
          r: -10, g: 8,
          react: "Truco de veterano, aunque Shammai te echa mirada láser."
        }
      },
      {
        doctor: "zadok",
        text: "Hace una calima tremenda y debajo del rostrillo de cartón piedra se alcanzan temperaturas del desierto del Sinaí.",
        left: {
          label: "Aguantad estoicos como en 1918",
          r: 12, g: -12,
          react: "Zadok ni suda: «El que quiera aire acondicionado, al salón»."
        },
        right: {
          label: "Agua fresca y relevo en la esquina",
          r: -10, g: 10,
          react: "Gamaliel asiente: «El Jai protege la vida y el golpe de calor»."
        }
      }
    ],
    day3: [
      {
        doctor: "zadok",
        text: "Llueve chispeando y el cielo está negro como el terciopelo. Cuatro hermanos miran cuatro apps del tiempo distintas.",
        left: {
          label: "Proteger los bordados: calma y orden",
          r: 10, g: -10,
          react: "Los bordados del Centenario siguen intactos y secos."
        },
        right: {
          label: "«Eso son cuatro gotas, ¡a la calle!»",
          r: -10, g: 10,
          react: "Sale el sol a los diez minutos. Te llaman el hombre del tiempo."
        }
      },
      {
        doctor: "shammai",
        text: "El grupo de WhatsApp del cuartel echa humo con 187 mensajes discutiendo la hora de reunión del Viernes Santo.",
        left: {
          label: "Solo escriben los administradores",
          r: 10, g: -10,
          react: "Shammai pone paz digital: «El Sanedrín no es un gallinero»."
        },
        right: {
          label: "Manda un meme y una encuesta",
          r: -10, g: 10,
          react: "Hillel vota tres veces: «Con humor se acuerda todo antes»."
        }
      },
      {
        doctor: "zadok",
        text: "Un turista confunde el rostrillo de Zadok con el de Hillel y elogia lo «simpático y bonachón» que parece.",
        left: {
          label: "Aclararlo con voz grave y porte serio",
          r: 8, g: -8,
          react: "Zadok se yergue: «¡Yo soy de la escuela estricta, caballero!»"
        },
        right: {
          label: "Seguirle el rollo y posar sonriendo",
          r: -10, g: 10,
          react: "Hillel se parte de risa al enterarse. La foto es oro puro."
        }
      },
      {
        doctor: "hillel",
        text: "Un hermano se ha quedado dormido en la siesta y llama agobiado diciendo que llega diez minutos tarde al encuentro.",
        left: {
          label: "Que nos vea pasar desde la acera",
          r: 10, g: -12,
          react: "Rigor implacable. Nadie volverá a poner el despertador en silencio."
        },
        right: {
          label: "Le guardamos la túnica lista",
          r: -10, g: 12,
          react: "Hillel abre la puerta: «El que nunca echó siesta, que tire la primera piedra»."
        }
      }
    ],
    day4: [
      {
        doctor: "hillel",
        text: "Un hermano veterano se arranca con una saeta espontánea que le sale un poco... libre de afinación.",
        left: {
          label: "Toser fuerte para acortar el tercio",
          r: 10, g: -12,
          react: "Qué frialdad, presidente. El veterano te mira por encima de las gafas."
        },
        right: {
          label: "¡Olé! Aplauso cerrado y abrazo",
          r: -10, g: 12,
          react: "Hillel se emociona: «El corazón no entiende de solfeo»."
        }
      },
      {
        doctor: "hillel",
        text: "Los niños del cuartel quieren montar su propia mini-procesión en el patio con rollos de la Torá hechos de cartulina.",
        left: {
          label: "Que no enreden, que hay poco sitio",
          r: 10, g: -12,
          react: "Hillel te riñe con cariño: «Sin cantera no hay otros cien años»."
        },
        right: {
          label: "¡Organizadles su gran desfile!",
          r: -12, g: 14,
          react: "Éxito total. Un chavalín ya exige salir de Zadok el año que viene."
        }
      },
      {
        doctor: "shammai",
        text: "Alguien se anima a cantar una cuartelera nueva inventada con rima sobre el wifi del local.",
        left: {
          label: "Solo letras clásicas con solera",
          r: 10, g: -10,
          react: "Shammai protege el cancionero: «Lo clásico nunca pasa de moda»."
        },
        right: {
          label: "Si hace gracia y rima, ¡adelante!",
          r: -12, g: 12,
          react: "Acaban coreándola hasta los vecinos del balcón de enfrente."
        }
      },
      {
        doctor: "gamaliel",
        text: "Un cuñado forastero pregunta en voz alta en la puerta: «¿Y vosotros de qué vais disfrazados, de Reyes Magos?».",
        left: {
          label: "Charla histórica de 40 minutos",
          r: 10, g: -10,
          react: "Empiezas en 1918... y a los diez minutos el cuñado ya busca salida."
        },
        right: {
          label: "«Sí, y traemos carbón de la Ley»",
          r: -10, g: 12,
          react: "Carcajada general. Le invitas a un vaso y ya es fan del cuartel."
        }
      }
    ],
    day5: [
      {
        doctor: "gamaliel",
        text: "Un periodista local pide un titular que resuma el espíritu de Los 4 Doctores de la Ley tras esta Semana Santa.",
        left: {
          label: "«Cumplimiento, historia y respeto»",
          r: 10, g: -10,
          react: "Titular solemne. Shammai recorta la página para enmarcarla."
        },
        right: {
          label: "«Tradición y el mejor ambiente»",
          r: -10, g: 10,
          react: "Gamaliel sonríe. Todo Puente Genil comparte el artículo."
        }
      },
      {
        doctor: "gamaliel",
        text: "Queda un último remanente en el bote del cuartel: ¿lo invertimos en cera y restauración de petos o en el almuerzo de despedida?",
        left: {
          label: "Todo para bordados y cera nueva",
          r: 12, g: -12,
          react: "Los petos relucirán como oro puro el año que viene."
        },
        right: {
          label: "Almuerzo de hermandad por todo lo alto",
          r: -12, g: 12,
          react: "Sobremesa legendaria hasta bien entrada la tarde."
        }
      },
      {
        doctor: "hillel",
        text: "Dos hermanos siguen debatiendo quién llevó mejor el compás en la subida del Viernes Santo.",
        left: {
          label: "Apúntalos al ensayo extra de otoño",
          r: 10, g: -10,
          react: "Shammai saca el metrónomo. Los dos se callan al instante."
        },
        right: {
          label: "Que lo arreglen echando una uvita",
          r: -10, g: 10,
          react: "A la segunda uvita ya se dan abrazos de hermanos."
        }
      }
    ]
  };

  // -------------------------------------------------------------------
  // 6. PRUEBAS DE FUEGO (CARTA 4 DE CADA DÍA 2..5)
  // -------------------------------------------------------------------
  const CLIMAX_CARDS = {
    day2: {
      doctor: "shammai",
      special: "climax",
      text: "🔥 PRUEBA DE FUEGO (Jueves Santo): Entráis en la Matallana ante todo el pueblo. Un crío te saluda sonriendo desde la valla mientras Shammai exige mirada al frente.",
      left: {
        label: "Paso firme y solemnidad absoluta",
        r: 12, g: -12,
        react: "Impresionante estampa en la Matallana. Shammai revisa el marcador..."
      },
      right: {
        label: "Asentir con cariño al pequeño",
        r: -10, g: 10,
        react: "El chavalín salta de alegría. Todo el público aplaude el gesto."
      }
    },
    day3: {
      doctor: "zadok",
      special: "climax",
      text: "🔥 PRUEBA DE FUEGO (Viernes Santo): En plena calle Cerrillo os cruzáis con la banda romana tocando la Diana. Todos miran cómo reaccionan Los Doctores.",
      left: {
        label: "Formación cerrada y paso de autoridad",
        r: 10, g: -10,
        react: "Elegancia y temple frente a las cornetas. Zadok evalúa tu temple..."
      },
      right: {
        label: "Saludo cortés y paso relajado",
        r: -10, g: 10,
        react: "Gesto señorial que desarma cualquier pique en la calle."
      }
    },
    day4: {
      doctor: "hillel",
      special: "climax",
      text: "🔥 PRUEBA DE FUEGO (Sábado de Gloria): Otra corporación bíblica nos invita a compartir la tarde de convivencia y cuarteleras.",
      left: {
        label: "Visita breve de 20 minutos y vuelta",
        r: 10, g: -10,
        react: "Cortesía impecable, aunque se quedan con ganas de más charla."
      },
      right: {
        label: "¡Vamos todos y sin mirar el reloj!",
        r: -12, g: 14,
        react: "Hermanamiento total en Puente Genil. Hillel sonríe de oreja a oreja."
      }
    },
    day5: {
      doctor: "gamaliel",
      special: "climax",
      text: "🔥 PRUEBA FINAL (Domingo de Resurrección): Llega la hora de cerrar el cuartel hasta el año próximo. ¿Cómo despedimos esta Semana Santa?",
      left: {
        label: "Guardar rostrillos con orden y silencio",
        r: 10, g: -10,
        react: "Todo recogido como oro en paño. Gamaliel pesa la balanza final..."
      },
      right: {
        label: "¡Último brindis por los 4 Doctores!",
        r: -10, g: 10,
        react: "¡Viva Puente Genil y viva el cuartel! Gamaliel pesa la balanza final..."
      }
    }
  };

  function getDay5LegacyCard(sealsCount) {
    if (sealsCount >= 2) {
      return {
        doctor: "gamaliel",
        special: "memory",
        text: `⚡ ¡Tu legado! Ya llevas ${sealsCount} Sellos de la Torá y todo el pueblo alaba al cuartel. Los veteranos te piden decidir el tono del acta de este año.`,
        left: {
          label: "Acta rigurosa para el archivo",
          r: 8, g: -8,
          react: "Quedará escrita en letras de oro para el próximo centenario."
        },
        right: {
          label: "Añade las anécdotas graciosas",
          r: -8, g: 8,
          react: "Dentro de 50 años seguirán riéndose al leer esta semana."
        }
      };
    }
    return {
      doctor: "gamaliel",
      special: "memory",
      text: "⚡ ¡Tu legado! Ha sido una semana movidita con pocos Sellos aún, y la junta pregunta si el año que viene repetimos estrategia.",
      left: {
        label: "Más disciplina desde el primer día",
        r: 10, g: -10,
        react: "Gamaliel toma nota: «El equilibrio exige pulso firme»."
      },
      right: {
        label: "Lo importante es disfrutar la Mananta",
        r: -10, g: 10,
        react: "Aplauso sincero en la junta. ¡A por el Octograma!"
      }
    };
  }

  // -------------------------------------------------------------------
  // 7. FINALES (4 DE CAÍDA + 4 POR SELLOS CONQUISTADOS)
  // -------------------------------------------------------------------
  const FAIL_ENDINGS = {
    rigorHigh: {
      badge: "EXCESO DE RIGOR (100)",
      icon: "🏛️",
      title: "El Sanedrín de Hierro",
      desc: "Habéis convertido la calle Cerrillo en un monasterio de clausura. Shammai llora de orgullo y las túnicas brillan, pero nadie se atreve ni a respirar ni a abrir una botella."
    },
    rigorLow: {
      badge: "CAOS TOTAL (RIGOR 0)",
      icon: "🎭",
      title: "Anarquía en la Cuesta Baena",
      desc: "Se perdió hasta el orden de la fila. Uno lleva el rostrillo del revés, otro cambió la Torá por una bolsa de patatas y Zadok se fue indignado a quejarse a los Romanos."
    },
    graciaHigh: {
      badge: "DEMASIADA GUASA (100)",
      icon: "🍷",
      title: "Feria Perpetua en el Cuartel",
      desc: "Tanto cachondeo, tanto membrillo y tanta sobremesa que cuando salís a la calle la procesión ya viene de recogida. Hillel se ríe y pide otra ronda."
    },
    graciaLow: {
      badge: "AMBIENTE HELADO (GRACIA 0)",
      icon: "❄️",
      title: "Motín en el Cuartel",
      desc: "Ni una sonrisa, ni un chascarrillo, ni una tapita. Los hermanos han colgado los rostrillos y se han mudado en bloque al cuartel de enfrente."
    }
  };

  function getVictoryEnding(sealsCount) {
    if (sealsCount === 4) {
      return {
        badge: "PLENO DE LA TORÁ · 4/4 SELLOS",
        icon: "👑",
        title: "Presidente Supremo del Sanedrín",
        desc: "¡LEYENDA PONTANESA! Has conquistado la Menorah, la Mezuzah, El Jai y el Octograma en una sola Semana Santa. Hillel, Gamaliel, Shammai y Zadok te ceden la presidencia de honor."
      };
    }
    if (sealsCount === 3) {
      return {
        badge: "SEMANA SANTA BRILLANTE · 3/4 SELLOS",
        icon: "🏆",
        title: "Gran Maestro del Cuartel",
        desc: "¡Casi pleno! Has gobernado la Semana Santa con pulso de cirujano y humor pontanés. Te ha faltado un solo Sello para entrar en el Olimpo del 1918."
      };
    }
    if (sealsCount === 2) {
      return {
        badge: "SEMANA SANTA NOTABLE · 2/4 SELLOS",
        icon: "⚖️",
        title: "Consejero del Sanedrín",
        desc: "Has llegado vivo al Domingo de Resurrección y te llevas dos Sellos de la Torá. Buen balance, aunque aún puedes arriesgar un poco más en las Pruebas de Fuego."
      };
    }
    return {
      badge: `SEMANA SANTA COMPLETADA · ${sealsCount}/4 SELLOS`,
      icon: "🕊️",
      title: "Superviviente de la Mananta",
      desc: "Has sobrevivido a los 5 días sin que explote el cuartel, ¡que no es poco! Pero jugaste demasiado seguro: atrévete a empujar las barras hacia los objetivos de cada Doctor."
    };
  }

  // -------------------------------------------------------------------
  // 8. MOTOR DE AUDIO SINTETIZADO (SIN ARCHIVOS EXTERNOS)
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

  function playTone(freq, duration, type = "triangle", gainVal = 0.075, delay = 0) {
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
      playTone(255, 0.1, "sawtooth", 0.05);
      playTone(205, 0.12, "triangle", 0.06, 0.045);
    } else {
      playTone(392, 0.1, "triangle", 0.06);
      playTone(523.25, 0.12, "sine", 0.06, 0.045);
    }
  }

  function sfxSealWon() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
      playTone(f, 0.19, "triangle", 0.075, i * 0.075)
    );
  }

  function sfxDayDone() {
    [392, 493.88, 587.33].forEach((f, i) =>
      playTone(f, 0.16, "sine", 0.06, i * 0.08)
    );
  }

  function sfxGameOver(isVictory) {
    if (isVictory) {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
        playTone(f, 0.22, "triangle", 0.08, i * 0.085)
      );
    } else {
      [330, 293.66, 246.94, 196].forEach((f, i) =>
        playTone(f, 0.2, "sawtooth", 0.06, i * 0.1)
      );
    }
  }

  // -------------------------------------------------------------------
  // 9. ESTADO Y ELEMENTOS DEL DOM
  // -------------------------------------------------------------------
  const STORAGE_KEY = "sanedrin_v2_best_seals";

  const state = {
    rigor: 50,
    gracia: 50,
    dayIndex: 0,
    cardIndex: 0,
    dayQueue: [],
    current: null,
    flags: {},
    seals: { menorah: null, mezuzah: null, jai: null, octograma: null },
    bestSeals: Number(localStorage.getItem(STORAGE_KEY) || 0),
    locked: false
  };

  const els = {
    screenStart: document.getElementById("screenStart"),
    screenGame: document.getElementById("screenGame"),
    screenDayEnd: document.getElementById("screenDayEnd"),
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

    dayName: document.getElementById("dayName"),
    missionRow: document.getElementById("missionRow"),
    missionIcon: document.getElementById("missionIcon"),
    missionText: document.getElementById("missionText"),
    missionStep: document.getElementById("missionStep"),

    meterRigor: document.getElementById("meterRigor"),
    meterGracia: document.getElementById("meterGracia"),
    barRigor: document.getElementById("barRigor"),
    barGracia: document.getElementById("barGracia"),
    targetRigor: document.getElementById("targetRigor"),
    targetGracia: document.getElementById("targetGracia"),
    valRigor: document.getElementById("valRigor"),
    valGracia: document.getElementById("valGracia"),
    dotRigor: document.getElementById("dotRigor"),
    dotGracia: document.getElementById("dotGracia"),

    reactionBanner: document.getElementById("reactionBanner"),
    dilemmaCard: document.getElementById("dilemmaCard"),
    stampLeft: document.getElementById("stampLeft"),
    stampRight: document.getElementById("stampRight"),
    cardSchool: document.getElementById("cardSchool"),
    cardSpecialTag: document.getElementById("cardSpecialTag"),
    cardSymbol: document.getElementById("cardSymbol"),
    cardPortrait: document.getElementById("cardPortrait"),
    cardSpeaker: document.getElementById("cardSpeaker"),
    cardText: document.getElementById("cardText"),
    choicePreview: document.getElementById("choicePreview"),

    btnLeft: document.getElementById("btnLeft"),
    btnRight: document.getElementById("btnRight"),
    labelLeft: document.getElementById("labelLeft"),
    labelRight: document.getElementById("labelRight"),

    dayEndBadge: document.getElementById("dayEndBadge"),
    dayEndSealBox: document.getElementById("dayEndSealBox"),
    dayEndIcon: document.getElementById("dayEndIcon"),
    dayEndTitle: document.getElementById("dayEndTitle"),
    dayEndDesc: document.getElementById("dayEndDesc"),
    dayEndRigor: document.getElementById("dayEndRigor"),
    dayEndGracia: document.getElementById("dayEndGracia"),
    nextDayName: document.getElementById("nextDayName"),
    nextDayGoal: document.getElementById("nextDayGoal"),
    btnNextDay: document.getElementById("btnNextDay"),

    endBadge: document.getElementById("endBadge"),
    endIcon: document.getElementById("endIcon"),
    endTitle: document.getElementById("endTitle"),
    endDesc: document.getElementById("endDesc"),
    endSealsGrid: document.getElementById("endSealsGrid"),
    endSealsCount: document.getElementById("endSealsCount"),
    endBestSeals: document.getElementById("endBestSeals"),
    endDayReached: document.getElementById("endDayReached"),
    endRigor: document.getElementById("endRigor"),
    endGracia: document.getElementById("endGracia"),
    btnRestart: document.getElementById("btnRestart"),
    btnShare: document.getElementById("btnShare"),
    shareFeedback: document.getElementById("shareFeedback")
  };

  let lastEndingTitle = "";

  // -------------------------------------------------------------------
  // 10. UTILIDADES Y RENDERIZADO
  // -------------------------------------------------------------------
  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function countEarnedSeals() {
    return Object.values(state.seals).filter((v) => v === true).length;
  }

  function showScreen(screenEl) {
    [els.screenStart, els.screenGame, els.screenDayEnd, els.screenEnd].forEach(
      (s) => s.classList.remove("screen-active")
    );
    screenEl.classList.add("screen-active");
  }

  function renderDoctorsShowcase() {
    const list = Object.values(DOCTORS);
    els.startDoctorsPreview.innerHTML = list
      .map(
        (d) => `
      <button type="button" class="mini-doc" data-open-modal="1" title="${d.name} (${d.symbolName})">
        ${getDoctorSVG(d.id)}
        <span class="mini-doc-name">${d.name}</span>
        <span class="mini-doc-sym">${d.sealEmoji} ${d.colorName}</span>
      </button>`
      )
      .join("");

    els.doctorsModalList.innerHTML = list
      .map(
        (d) => `
      <div class="doc-info-card">
        ${getDoctorSVG(d.id)}
        <div>
          <h3>${d.name} (${d.sealEmoji})</h3>
          <div class="doc-meta">${d.school} · Túnica ${d.colorName} · ${d.symbolName}</div>
          <p class="doc-desc">${d.desc}<br><strong>Reto:</strong> ${d.sealRule}</p>
        </div>
      </div>`
      )
      .join("");

    els.startDoctorsPreview.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", openModal);
    });
  }

  function updateRecordLabel() {
    els.startRecord.textContent =
      state.bestSeals > 0
        ? `🏆 Mejor marca en el cuartel: ${state.bestSeals}/4 Sellos de la Torá`
        : "Consejo: en PC también puedes jugar con las flechas ← y →.";
  }

  function renderSealsHUD() {
    const activeSeal = DAYS[state.dayIndex]?.sealKey;
    SEALS_META.forEach((m) => {
      const chip = document.getElementById(`seal-${m.key}`);
      if (!chip) return;
      chip.classList.remove("earned", "missed", "active-target");
      if (state.seals[m.key] === true) {
        chip.classList.add("earned");
      } else if (state.seals[m.key] === false) {
        chip.classList.add("missed");
      } else if (m.key === activeSeal) {
        chip.classList.add("active-target");
      }
    });
  }

  function renderTargetZones() {
    const day = DAYS[state.dayIndex];
    if (day.targetRigor) {
      els.targetRigor.classList.remove("hidden");
      els.targetRigor.style.left = `${day.targetRigor[0]}%`;
      els.targetRigor.style.width = `${day.targetRigor[1] - day.targetRigor[0]}%`;
    } else {
      els.targetRigor.classList.add("hidden");
    }

    if (day.targetGracia) {
      els.targetGracia.classList.remove("hidden");
      els.targetGracia.style.left = `${day.targetGracia[0]}%`;
      els.targetGracia.style.width = `${day.targetGracia[1] - day.targetGracia[0]}%`;
    } else {
      els.targetGracia.classList.add("hidden");
    }
  }

  function updateMeters() {
    const r = Math.max(0, Math.min(100, state.rigor));
    const g = Math.max(0, Math.min(100, state.gracia));
    const day = DAYS[state.dayIndex];

    els.barRigor.style.width = `${r}%`;
    els.barGracia.style.width = `${g}%`;
    els.valRigor.textContent = r;
    els.valGracia.textContent = g;

    els.meterRigor.classList.toggle("danger", r <= 18 || r >= 82);
    els.meterGracia.classList.toggle("danger", g <= 18 || g >= 82);

    const rInZone = day.targetRigor && r >= day.targetRigor[0] && r <= day.targetRigor[1];
    const gInZone = day.targetGracia && g >= day.targetGracia[0] && g <= day.targetGracia[1];
    els.meterRigor.classList.toggle("in-zone", Boolean(rInZone));
    els.meterGracia.classList.toggle("in-zone", Boolean(gInZone));

    const goalMetNow = day.sealKey ? Boolean(day.checkSeal(state)) : false;
    els.missionRow.classList.toggle("mission-ready", goalMetNow);
  }

  function setImpactDots(option) {
    els.dotRigor.className = "meter-indicator";
    els.dotGracia.className = "meter-indicator";
    if (!option) return;

    if (Math.abs(option.r) >= 12) els.dotRigor.classList.add("active-lg");
    else if (option.r !== 0) els.dotRigor.classList.add("active-sm");

    if (Math.abs(option.g) >= 12) els.dotGracia.classList.add("active-lg");
    else if (option.g !== 0) els.dotGracia.classList.add("active-sm");
  }

  // -------------------------------------------------------------------
  // 11. CONSTRUCCIÓN DE CADA JORNADA (CON MEMORIA + PRUEBA DE FUEGO)
  // -------------------------------------------------------------------
  function buildDayQueue(dayIdx) {
    if (dayIdx === 0) {
      return DAY1_CARDS.slice();
    }
    if (dayIdx === 1) {
      const mem = state.flags.zapatillas
        ? MEMORY_CARDS.zapatillasTrue
        : MEMORY_CARDS.zapatillasFalse;
      const fillers = shuffle(POOLS.day2).slice(0, 2);
      return [mem, fillers[0], fillers[1], CLIMAX_CARDS.day2];
    }
    if (dayIdx === 2) {
      const mem = state.flags.romanosHostil
        ? MEMORY_CARDS.romanosHostilTrue
        : MEMORY_CARDS.romanosHostilFalse;
      const fillers = shuffle(POOLS.day3).slice(0, 2);
      return [mem, fillers[0], fillers[1], CLIMAX_CARDS.day3];
    }
    if (dayIdx === 3) {
      const memQR = state.flags.qrPuesto ? MEMORY_CARDS.qrTrue : MEMORY_CARDS.qrFalse;
      const memFood = state.flags.membrilloLibre
        ? MEMORY_CARDS.membrilloTrue
        : MEMORY_CARDS.membrilloFalse;
      const filler = shuffle(POOLS.day4)[0];
      return [memQR, memFood, filler, CLIMAX_CARDS.day4];
    }
    // Día 5: Domingo de Resurrección
    const fillers = shuffle(POOLS.day5).slice(0, 2);
    const legacy = getDay5LegacyCard(countEarnedSeals());
    return [fillers[0], legacy, fillers[1], CLIMAX_CARDS.day5];
  }

  // -------------------------------------------------------------------
  // 12. FLUJO DE PARTIDA
  // -------------------------------------------------------------------
  function startGame() {
    initAudio();
    state.rigor = 50;
    state.gracia = 50;
    state.dayIndex = 0;
    state.cardIndex = 0;
    state.flags = {};
    state.seals = { menorah: null, mezuzah: null, jai: null, octograma: null };
    state.locked = false;

    els.reactionBanner.textContent = "";
    els.reactionBanner.classList.remove("visible");

    startDay(0);
  }

  function startDay(dayIdx) {
    state.dayIndex = dayIdx;
    state.cardIndex = 0;
    state.dayQueue = buildDayQueue(dayIdx);
    state.locked = false;

    const day = DAYS[dayIdx];
    els.dayName.textContent = day.title;
    els.missionIcon.textContent = day.missionIcon;
    els.missionText.textContent = day.missionText;

    renderSealsHUD();
    renderTargetZones();
    updateMeters();
    showScreen(els.screenGame);
    showNextCard();
  }

  function showNextCard() {
    if (state.cardIndex >= state.dayQueue.length) {
      finishDay();
      return;
    }

    state.current = state.dayQueue[state.cardIndex];
    const doc = DOCTORS[state.current.doctor];
    const total = state.dayQueue.length;

    els.missionStep.textContent = `${state.cardIndex + 1}/${total}`;
    els.cardSchool.textContent = `${doc.school.replace("Escuela ", "")} · ${doc.colorName}`;
    els.cardSymbol.textContent = doc.symbolName;
    els.cardPortrait.innerHTML = getDoctorSVG(doc.id);
    els.cardSpeaker.textContent = doc.name;
    els.cardText.textContent = state.current.text;
    els.labelLeft.textContent = state.current.left.label;
    els.labelRight.textContent = state.current.right.label;

    // Etiquetas visuales especiales (Prueba de Fuego / Memoria)
    els.dilemmaCard.classList.remove("card-climax", "card-memory");
    els.cardSpecialTag.className = "card-tag-special hidden";

    if (state.current.special === "climax") {
      els.dilemmaCard.classList.add("card-climax");
      els.cardSpecialTag.textContent =
        state.dayIndex === 0 ? "🔥 CIERRE DEL SÁBADO" : "🔥 PRUEBA DE FUEGO";
      els.cardSpecialTag.className = "card-tag-special tag-climax";
    } else if (state.current.special === "memory") {
      els.dilemmaCard.classList.add("card-memory");
      els.cardSpecialTag.textContent = "⚡ TRAMA ACTIVA";
      els.cardSpecialTag.className = "card-tag-special tag-memory";
    }

    resetCardVisual();
    els.dilemmaCard.classList.remove("fly-left", "fly-right", "card-enter");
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

    // Guardar flags de memoria si existen
    if (chosen.setFlag) {
      Object.assign(state.flags, chosen.setFlag);
    }

    // Aplicar cambios a las barras
    state.rigor = Math.max(0, Math.min(100, state.rigor + chosen.r));
    state.gracia = Math.max(0, Math.min(100, state.gracia + chosen.g));
    state.cardIndex += 1;

    updateMeters();
    setImpactDots(null);

    els.reactionBanner.textContent = chosen.react;
    els.reactionBanner.classList.add("visible");

    setTimeout(() => {
      if (state.rigor >= 100) return finishGame(false, "rigorHigh");
      if (state.rigor <= 0) return finishGame(false, "rigorLow");
      if (state.gracia >= 100) return finishGame(false, "graciaHigh");
      if (state.gracia <= 0) return finishGame(false, "graciaLow");
      showNextCard();
    }, 280);
  }

  function finishDay() {
    const day = DAYS[state.dayIndex];
    let won = null;

    if (day.sealKey) {
      won = Boolean(day.checkSeal(state));
      state.seals[day.sealKey] = won;
      renderSealsHUD();
    }

    // Si es el último día (Domingo), vamos directo a la pantalla final
    if (state.dayIndex === DAYS.length - 1) {
      finishGame(true, null);
      return;
    }

    if (won === true) sfxSealWon();
    else sfxDayDone();

    const sum = day.summary(state.flags, won);
    const nextDay = DAYS[state.dayIndex + 1];

    els.dayEndBadge.textContent = sum.badge;
    els.dayEndIcon.textContent = sum.icon;
    els.dayEndTitle.textContent = sum.title;
    els.dayEndDesc.textContent = sum.desc;
    els.dayEndSealBox.classList.toggle("award-won", won === true);
    els.dayEndRigor.textContent = state.rigor;
    els.dayEndGracia.textContent = state.gracia;
    els.nextDayName.textContent = nextDay.title;
    els.nextDayGoal.textContent = day.nextPreview;
    els.btnNextDay.textContent = `Empezar ${nextDay.shortName} →`;

    showScreen(els.screenDayEnd);
  }

  function finishGame(completedWeek, failKey) {
    const earned = countEarnedSeals();
    if (earned > state.bestSeals) {
      state.bestSeals = earned;
      localStorage.setItem(STORAGE_KEY, String(earned));
    }
    updateRecordLabel();

    const info = completedWeek ? getVictoryEnding(earned) : FAIL_ENDINGS[failKey];
    lastEndingTitle = info.title;
    sfxGameOver(completedWeek && earned >= 2);

    els.endBadge.textContent = info.badge;
    els.endIcon.textContent = info.icon;
    els.endTitle.textContent = info.title;
    els.endDesc.textContent = info.desc;
    els.endSealsCount.textContent = `${earned}/4`;
    els.endBestSeals.textContent = `${state.bestSeals}/4`;
    els.endDayReached.textContent = DAYS[state.dayIndex].shortName;
    els.endRigor.textContent = state.rigor;
    els.endGracia.textContent = state.gracia;
    els.shareFeedback.textContent = "";

    els.endSealsGrid.innerHTML = SEALS_META.map((m) => {
      const ok = state.seals[m.key] === true;
      return `
        <div class="end-seal-item ${ok ? "earned" : ""}">
          <span class="end-seal-sym">${m.icon}</span>
          <span class="end-seal-name">${m.name}</span>
          <span class="end-seal-status">${ok ? "Conseguido" : "Pendiente"}</span>
        </div>`;
    }).join("");

    showScreen(els.screenEnd);
  }

  // -------------------------------------------------------------------
  // 13. ARRASTRE TÁCTIL Y RATÓN
  // -------------------------------------------------------------------
  let dragging = false;
  let startX = 0;
  let currentX = 0;
  const SWIPE_THRESHOLD = 75;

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
  // 14. COMPARTIR EN WHATSAPP Y MODAL
  // -------------------------------------------------------------------
  async function shareResult() {
    const earned = countEarnedSeals();
    const sealRow = SEALS_META.map(
      (m) => `${m.icon}${state.seals[m.key] === true ? "✅" : "⬜"}`
    ).join(" ");
    const url = window.location.href;
    const text =
      `⚖️ El Equilibrio del Sanedrín 2.0 (Puente Genil)\n` +
      `Sellos de la Torá: ${earned}/4\n` +
      `${sealRow}\n` +
      `Rango: «${lastEndingTitle}» (⚖️ ${state.rigor} | 🕊️ ${state.gracia})\n` +
      `¿Consigues los 4 Sellos? ${url}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "El Equilibrio del Sanedrín 2.0",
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
      // Cancelado por el usuario
    }
  }

  function openModal() {
    els.modalDoctors.classList.remove("hidden");
  }

  function closeModal() {
    els.modalDoctors.classList.add("hidden");
  }

  // -------------------------------------------------------------------
  // 15. EVENTOS
  // -------------------------------------------------------------------
  els.btnPlay.addEventListener("click", startGame);
  els.btnRestart.addEventListener("click", startGame);
  els.btnNextDay.addEventListener("click", () => startDay(state.dayIndex + 1));
  els.btnShare.addEventListener("click", shareResult);

  els.btnLeft.addEventListener("click", () => commitChoice("left"));
  els.btnRight.addEventListener("click", () => commitChoice("right"));

  els.btnLeft.addEventListener("mouseenter", () => {
    if (state.current && !state.locked) setImpactDots(state.current.left);
  });
  els.btnRight.addEventListener("mouseenter", () => {
    if (state.current && !state.locked) setImpactDots(state.current.right);
  });
  els.btnLeft.addEventListener("mouseleave", () => setImpactDots(null));
  els.btnRight.addEventListener("mouseleave", () => setImpactDots(null));

  els.dilemmaCard.addEventListener("pointerdown", onPointerDown);
  els.dilemmaCard.addEventListener("pointermove", onPointerMove);
  els.dilemmaCard.addEventListener("pointerup", onPointerUp);
  els.dilemmaCard.addEventListener("pointercancel", onPointerUp);

  window.addEventListener("keydown", (e) => {
    if (!els.modalDoctors.classList.contains("hidden")) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (els.screenDayEnd.classList.contains("screen-active") && e.key === "Enter") {
      startDay(state.dayIndex + 1);
      return;
    }
    if (!els.screenGame.classList.contains("screen-active")) return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      commitChoice("left");
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      commitChoice("right");
    }
  });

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

  renderDoctorsShowcase();
  updateRecordLabel();
})();
