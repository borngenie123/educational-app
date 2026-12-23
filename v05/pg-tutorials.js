/* Enlaces externos seleccionados manualmente; sin reproducción automática ni rastreadores insertados. */
(function(w){"use strict";
const levels={
  "science-biology": {
    "1": [
      {
        "title": "La célula en 5 minutos",
        "channel": "Portal Académico CCH · UNAM",
        "url": "https://www.youtube.com/watch?v=Af6WI-3zfyo"
      },
      {
        "title": "Teoría celular y microscopía",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=916s"
      },
      {
        "title": "Células procariotas y eucariotas",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=4005s"
      }
    ],
    "2": [
      {
        "title": "La célula: orgánulos, funciones y tipos",
        "channel": "MaC profe de biología",
        "url": "https://www.youtube.com/watch?v=cP4_s8Ic6Dc"
      },
      {
        "title": "Niveles de organización",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=1505s"
      },
      {
        "title": "Transporte a través de la membrana",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=5150s"
      }
    ],
    "3": [
      {
        "title": "Fotosíntesis",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=6928s"
      }
    ],
    "4": [
      {
        "title": "Introducción a la respiración celular",
        "channel": "Khan Academy en Español",
        "url": "https://www.youtube.com/watch?v=iiqwzEu36vU"
      },
      {
        "title": "Metabolismo, ATP y enzimas",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=6066s"
      },
      {
        "title": "Respiración celular",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=7740s"
      }
    ],
    "5": [
      {
        "title": "Homeostasis",
        "channel": "Amoeba Sisters en Español",
        "url": "https://www.youtube.com/watch?v=A4IuV2otuPM"
      },
      {
        "title": "Mitosis y meiosis",
        "channel": "Facultad de Ciencias · UNAM",
        "url": "https://www.youtube.com/watch?v=qql1WxwLff4"
      },
      {
        "title": "Ciclo celular",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=8417s"
      }
    ],
    "6": [
      {
        "title": "Genética y herencia molecular",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=13545s"
      },
      {
        "title": "Evolución orgánica",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=19407s"
      },
      {
        "title": "Teorías de la evolución",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=20004s"
      }
    ]
  },
  "science-nature": {
    "1": [
      {
        "title": "Método científico: observar e investigar",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=70s"
      },
      {
        "title": "La célula en 5 minutos",
        "channel": "Portal Académico CCH · UNAM",
        "url": "https://www.youtube.com/watch?v=Af6WI-3zfyo"
      }
    ],
    "2": [
      {
        "title": "Poblaciones, comunidades y ecosistemas",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=15661s"
      }
    ],
    "3": [
      {
        "title": "Relaciones entre organismos",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=16024s"
      },
      {
        "title": "Estructura y funcionamiento del ecosistema",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=16795s"
      }
    ],
    "4": [
      {
        "title": "Estructura y funcionamiento del ecosistema",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=16795s"
      }
    ],
    "5": [
      {
        "title": "Impacto ambiental",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=17545s"
      },
      {
        "title": "Relaciones entre organismos",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=16024s"
      }
    ],
    "6": [
      {
        "title": "Método científico",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=70s"
      },
      {
        "title": "Impacto ambiental",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=17545s"
      }
    ]
  }
};
const specific={
  "science-biology": {
    "Célula": [
      {
        "title": "La célula en 5 minutos",
        "channel": "Portal Académico CCH · UNAM",
        "url": "https://www.youtube.com/watch?v=Af6WI-3zfyo"
      }
    ],
    "Membrana celular": [
      {
        "title": "Transporte a través de la membrana",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=5150s"
      }
    ],
    "Célula procariota": [
      {
        "title": "Células procariotas y eucariotas",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=4005s"
      }
    ],
    "Célula eucariota": [
      {
        "title": "Células procariotas y eucariotas",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=4005s"
      }
    ],
    "Microscopía celular": [
      {
        "title": "Teoría celular y microscopía",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=916s"
      }
    ],
    "Fotosíntesis": [
      {
        "title": "Fotosíntesis",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=6928s"
      }
    ],
    "Respiración celular": [
      {
        "title": "Introducción a la respiración celular",
        "channel": "Khan Academy en Español",
        "url": "https://www.youtube.com/watch?v=iiqwzEu36vU"
      }
    ],
    "Homeostasis": [
      {
        "title": "Homeostasis",
        "channel": "Amoeba Sisters en Español",
        "url": "https://www.youtube.com/watch?v=A4IuV2otuPM"
      }
    ],
    "Retroalimentación negativa": [
      {
        "title": "Homeostasis",
        "channel": "Amoeba Sisters en Español",
        "url": "https://www.youtube.com/watch?v=A4IuV2otuPM"
      }
    ],
    "Mitosis": [
      {
        "title": "Mitosis y meiosis",
        "channel": "Facultad de Ciencias · UNAM",
        "url": "https://www.youtube.com/watch?v=qql1WxwLff4"
      },
      {
        "title": "Mitosis",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=9021s"
      }
    ],
    "Meiosis": [
      {
        "title": "Mitosis y meiosis",
        "channel": "Facultad de Ciencias · UNAM",
        "url": "https://www.youtube.com/watch?v=qql1WxwLff4"
      },
      {
        "title": "Meiosis",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=9762s"
      }
    ],
    "Ciclo celular": [
      {
        "title": "Ciclo celular",
        "channel": "Academia Internet",
        "url": "https://www.youtube.com/watch?v=LOZbGyq1reo&t=8417s"
      }
    ]
  }
};
function resources(course,level,title){const direct=specific[course]?.[title]||[];const broad=levels[course]?.[level]||[];const seen=new Set();return [...direct,...broad].filter(v=>!seen.has(v.url)&&seen.add(v.url));}
w.PG_TUTORIALS={resources};
})(window);
