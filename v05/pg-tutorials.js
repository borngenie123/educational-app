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
levels["science-anatomy"]={
  "1": [
    {
      "title": "Sistema locomotor: huesos y músculos",
      "channel": "Smile and Learn - Español",
      "url": "https://www.youtube.com/watch?v=zBj34cis3SU"
    },
    {
      "title": "Posición anatómica, términos direccionales y planos",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=wCbQwElMkqM"
    }
  ],
  "2": [
    {
      "title": "Sistema muscular: tipos y clasificación",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=8bmal-tpUFo"
    },
    {
      "title": "Sistema locomotor: huesos y músculos",
      "channel": "Smile and Learn - Español",
      "url": "https://www.youtube.com/watch?v=zBj34cis3SU"
    }
  ],
  "3": [
    {
      "title": "Sistema circulatorio: anatomía y fisiología",
      "channel": "Dr. Alberto Sanagustín",
      "url": "https://www.youtube.com/watch?v=5vs2unLw3wc"
    }
  ],
  "4": [
    {
      "title": "El sistema respiratorio del cuerpo humano",
      "channel": "Smile and Learn - Español",
      "url": "https://www.youtube.com/watch?v=Wq_bPoRTn7I"
    },
    {
      "title": "El aparato respiratorio: partes y funcionamiento",
      "channel": "Lifeder Educación",
      "url": "https://www.youtube.com/watch?v=W4dBisxcl1g"
    }
  ],
  "5": [
    {
      "title": "Sistema digestivo: funciones, anatomía y órganos",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=vakyNiNSwTU"
    },
    {
      "title": "Cómo funciona el sistema urinario",
      "channel": "Urology Care Foundation",
      "url": "https://www.youtube.com/watch?v=ZhiASWyo7PQ"
    },
    {
      "title": "Nefrona y circulación renal",
      "channel": "Dr. Alberto Sanagustín",
      "url": "https://www.youtube.com/watch?v=4HnPC-0Q3yg"
    }
  ],
  "6": [
    {
      "title": "Sistema nervioso: partes y funciones",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=_DSntfLTNuU"
    },
    {
      "title": "Introducción al sistema endocrino",
      "channel": "Facultad de Medicina · UNAM",
      "url": "https://www.youtube.com/watch?v=vc8TQrOgZkU"
    }
  ]
};
specific["science-anatomy"]={
  "Posición anatómica": [
    {
      "title": "Posición anatómica, términos direccionales y planos",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=wCbQwElMkqM"
    }
  ],
  "Planos anatómicos": [
    {
      "title": "Posición anatómica, términos direccionales y planos",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=wCbQwElMkqM"
    }
  ],
  "Términos de dirección": [
    {
      "title": "Posición anatómica, términos direccionales y planos",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=wCbQwElMkqM"
    }
  ],
  "Músculo": [
    {
      "title": "Sistema muscular: tipos y clasificación",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=8bmal-tpUFo"
    }
  ],
  "Músculo liso": [
    {
      "title": "Sistema muscular: tipos y clasificación",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=8bmal-tpUFo"
    }
  ],
  "Músculo cardíaco": [
    {
      "title": "Sistema muscular: tipos y clasificación",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=8bmal-tpUFo"
    }
  ],
  "Sarcómero": [
    {
      "title": "Sistema muscular: tipos y clasificación",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=8bmal-tpUFo"
    }
  ],
  "Unidad motora": [
    {
      "title": "Sistema muscular: tipos y clasificación",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=8bmal-tpUFo"
    }
  ],
  "Riñón": [
    {
      "title": "Cómo funciona el sistema urinario",
      "channel": "Urology Care Foundation",
      "url": "https://www.youtube.com/watch?v=ZhiASWyo7PQ"
    }
  ],
  "Uréteres, vejiga y uretra": [
    {
      "title": "Cómo funciona el sistema urinario",
      "channel": "Urology Care Foundation",
      "url": "https://www.youtube.com/watch?v=ZhiASWyo7PQ"
    }
  ],
  "Nefrona": [
    {
      "title": "Nefrona y circulación renal",
      "channel": "Dr. Alberto Sanagustín",
      "url": "https://www.youtube.com/watch?v=4HnPC-0Q3yg"
    }
  ],
  "Filtración glomerular": [
    {
      "title": "Nefrona y circulación renal",
      "channel": "Dr. Alberto Sanagustín",
      "url": "https://www.youtube.com/watch?v=4HnPC-0Q3yg"
    }
  ],
  "Reabsorción y secreción tubular": [
    {
      "title": "Nefrona y circulación renal",
      "channel": "Dr. Alberto Sanagustín",
      "url": "https://www.youtube.com/watch?v=4HnPC-0Q3yg"
    }
  ],
  "Hígado": [
    {
      "title": "Sistema digestivo: funciones, anatomía y órganos",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=vakyNiNSwTU"
    }
  ],
  "Función hepática": [
    {
      "title": "Sistema digestivo: funciones, anatomía y órganos",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=vakyNiNSwTU"
    }
  ],
  "Estómago": [
    {
      "title": "Sistema digestivo: funciones, anatomía y órganos",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=vakyNiNSwTU"
    }
  ],
  "Intestino delgado y absorción": [
    {
      "title": "Sistema digestivo: funciones, anatomía y órganos",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=vakyNiNSwTU"
    }
  ],
  "Páncreas y vesícula biliar": [
    {
      "title": "Sistema digestivo: funciones, anatomía y órganos",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=vakyNiNSwTU"
    }
  ],
  "Sistema endocrino": [
    {
      "title": "Introducción al sistema endocrino",
      "channel": "Facultad de Medicina · UNAM",
      "url": "https://www.youtube.com/watch?v=vc8TQrOgZkU"
    }
  ],
  "Regulación hormonal": [
    {
      "title": "Introducción al sistema endocrino",
      "channel": "Facultad de Medicina · UNAM",
      "url": "https://www.youtube.com/watch?v=vc8TQrOgZkU"
    }
  ],
  "Hipotálamo e hipófisis": [
    {
      "title": "Introducción al sistema endocrino",
      "channel": "Facultad de Medicina · UNAM",
      "url": "https://www.youtube.com/watch?v=vc8TQrOgZkU"
    }
  ],
  "Sistema nervioso": [
    {
      "title": "Sistema nervioso: partes y funciones",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=_DSntfLTNuU"
    }
  ],
  "Sinapsis": [
    {
      "title": "Sistema nervioso: partes y funciones",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=_DSntfLTNuU"
    }
  ],
  "Neurona y potencial de acción": [
    {
      "title": "Sistema nervioso: partes y funciones",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=_DSntfLTNuU"
    }
  ],
  "Médula espinal y reflejos": [
    {
      "title": "Sistema nervioso: partes y funciones",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=_DSntfLTNuU"
    }
  ],
  "Sistema nervioso autónomo": [
    {
      "title": "Sistema nervioso: partes y funciones",
      "channel": "Kenhub - Aprende Anatomía Humana",
      "url": "https://www.youtube.com/watch?v=_DSntfLTNuU"
    }
  ]
};
levels["science-chemistry"]={
  "1": [
    {
      "title": "Propiedades y estados de la materia, sustancias puras y mezclas",
      "channel": "Antonio Díaz Profe",
      "url": "https://www.youtube.com/watch?v=fWvvuzJBlbI"
    }
  ],
  "2": [
    {
      "title": "Materia y tabla periódica",
      "channel": "Universitat Politècnica de València",
      "url": "https://www.youtube.com/watch?v=jjDlTBCjaCM",
      "note": "Recurso antiguo: la tabla periódica reconoce actualmente 118 elementos."
    }
  ],
  "3": [
    {
      "title": "Tipos de enlaces químicos: iónico, covalente polar y no polar, y metálico",
      "channel": "Cómo Aprender Fácil",
      "url": "https://www.youtube.com/watch?v=Whxeruefjsw"
    }
  ],
  "4": [
    {
      "title": "Balanceo de ecuaciones químicas por tanteo",
      "channel": "Tati La Profe de Química",
      "url": "https://www.youtube.com/watch?v=S71KeT97ptI"
    }
  ],
  "5": [
    {
      "title": "Disoluciones: ejercicios prácticos",
      "channel": "Universitat Politècnica de València",
      "url": "https://www.youtube.com/watch?v=jlO0rpczTJM"
    },
    {
      "title": "Estequiometría y cálculos estequiométricos",
      "channel": "Universitat Politècnica de València",
      "url": "https://www.youtube.com/watch?v=AXRN7t8blKs"
    }
  ],
  "6": [
    {
      "title": "Constante de equilibrio Kc",
      "channel": "Recurso recomendado por IES María Bellido",
      "url": "https://www.youtube.com/watch?v=s4ysyM9jsQU"
    },
    {
      "title": "Producto iónico del agua y concepto de pH",
      "channel": "Recurso recomendado por IES María Bellido",
      "url": "https://www.youtube.com/watch?v=rw1HKsRudnM"
    },
    {
      "title": "Teorías sobre los conceptos ácido-base",
      "channel": "Recurso recomendado por IES María Bellido",
      "url": "https://www.youtube.com/watch?v=Igb2125_KKI"
    },
    {
      "title": "Equilibrio químico y pH: ejercicio resuelto",
      "channel": "unicoos",
      "url": "https://www.youtube.com/watch?v=X0kyjsCIOxM",
      "note": "Fe de erratas del autor: el H que pierde HCOOH es el del grupo COOH."
    }
  ]
};
specific["science-chemistry"]={
  "Tabla periódica": [
    {
      "title": "Materia y tabla periódica",
      "channel": "Universitat Politècnica de València",
      "url": "https://www.youtube.com/watch?v=jjDlTBCjaCM",
      "note": "Recurso antiguo: la tabla periódica reconoce actualmente 118 elementos."
    }
  ],
  "Enlace químico": [
    {
      "title": "Tipos de enlaces químicos: iónico, covalente polar y no polar, y metálico",
      "channel": "Cómo Aprender Fácil",
      "url": "https://www.youtube.com/watch?v=Whxeruefjsw"
    }
  ],
  "Enlace covalente": [
    {
      "title": "Tipos de enlaces químicos: iónico, covalente polar y no polar, y metálico",
      "channel": "Cómo Aprender Fácil",
      "url": "https://www.youtube.com/watch?v=Whxeruefjsw"
    }
  ],
  "Enlace iónico": [
    {
      "title": "Tipos de enlaces químicos: iónico, covalente polar y no polar, y metálico",
      "channel": "Cómo Aprender Fácil",
      "url": "https://www.youtube.com/watch?v=Whxeruefjsw"
    }
  ],
  "Enlace metálico": [
    {
      "title": "Tipos de enlaces químicos: iónico, covalente polar y no polar, y metálico",
      "channel": "Cómo Aprender Fácil",
      "url": "https://www.youtube.com/watch?v=Whxeruefjsw"
    }
  ],
  "Balanceo": [
    {
      "title": "Balanceo de ecuaciones químicas por tanteo",
      "channel": "Tati La Profe de Química",
      "url": "https://www.youtube.com/watch?v=S71KeT97ptI"
    }
  ],
  "Conservación de masa": [
    {
      "title": "Balanceo de ecuaciones químicas por tanteo",
      "channel": "Tati La Profe de Química",
      "url": "https://www.youtube.com/watch?v=S71KeT97ptI"
    }
  ],
  "Molaridad": [
    {
      "title": "Disoluciones: ejercicios prácticos",
      "channel": "Universitat Politècnica de València",
      "url": "https://www.youtube.com/watch?v=jlO0rpczTJM"
    }
  ],
  "Dilución": [
    {
      "title": "Disoluciones: ejercicios prácticos",
      "channel": "Universitat Politècnica de València",
      "url": "https://www.youtube.com/watch?v=jlO0rpczTJM"
    }
  ],
  "Porcentaje en masa": [
    {
      "title": "Disoluciones: ejercicios prácticos",
      "channel": "Universitat Politècnica de València",
      "url": "https://www.youtube.com/watch?v=jlO0rpczTJM"
    }
  ],
  "Estequiometría": [
    {
      "title": "Estequiometría y cálculos estequiométricos",
      "channel": "Universitat Politècnica de València",
      "url": "https://www.youtube.com/watch?v=AXRN7t8blKs"
    }
  ],
  "Constante de equilibrio": [
    {
      "title": "Constante de equilibrio Kc",
      "channel": "Recurso recomendado por IES María Bellido",
      "url": "https://www.youtube.com/watch?v=s4ysyM9jsQU"
    }
  ],
  "pH": [
    {
      "title": "Producto iónico del agua y concepto de pH",
      "channel": "Recurso recomendado por IES María Bellido",
      "url": "https://www.youtube.com/watch?v=rw1HKsRudnM"
    }
  ],
  "Escala de pH": [
    {
      "title": "Producto iónico del agua y concepto de pH",
      "channel": "Recurso recomendado por IES María Bellido",
      "url": "https://www.youtube.com/watch?v=rw1HKsRudnM"
    }
  ],
  "Ácidos y bases": [
    {
      "title": "Teorías sobre los conceptos ácido-base",
      "channel": "Recurso recomendado por IES María Bellido",
      "url": "https://www.youtube.com/watch?v=Igb2125_KKI"
    }
  ]
};
levels["science-physics"]={
  "1": [
    {
      "title": "Magnitudes físicas y Sistema Internacional de Unidades",
      "channel": "Matemóvil",
      "url": "https://www.youtube.com/watch?v=hlV9c_Aa0P4"
    }
  ],
  "2": [
    {
      "title": "Problemas de dinámica resueltos paso a paso",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=KVRTwzyjp3g"
    }
  ],
  "3": [
    {
      "title": "Movimiento rectilíneo uniforme: ejercicio resuelto",
      "channel": "Matemáticas Física y Química",
      "url": "https://www.youtube.com/watch?v=YlAJlFI-K48"
    },
    {
      "title": "Movimiento rectilíneo uniformemente acelerado: problema 1",
      "channel": "julioprofe",
      "url": "https://www.youtube.com/watch?v=kswoVPNeXgA"
    }
  ],
  "4": [
    {
      "title": "Movimiento rectilíneo uniformemente acelerado: problema 1",
      "channel": "julioprofe",
      "url": "https://www.youtube.com/watch?v=kswoVPNeXgA"
    },
    {
      "title": "Movimiento rectilíneo uniformemente acelerado: problema 2",
      "channel": "julioprofe",
      "url": "https://www.youtube.com/watch?v=mneT3j0mmE0"
    },
    {
      "title": "Problemas de dinámica resueltos paso a paso",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=KVRTwzyjp3g"
    }
  ],
  "5": [
    {
      "title": "Trabajo, energía y potencia: curso desde cero",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=nSYCcJESDrU",
      "note": "Recurso largo; consulta las secciones de trabajo (21:42), energía potencial (28:15) y potencia (1:27:12)."
    }
  ],
  "6": [
    {
      "title": "Impulso y cantidad de movimiento: conceptos y ecuaciones",
      "channel": "Emanuel Martin",
      "url": "https://www.youtube.com/watch?v=Y4y5GdQBocI"
    },
    {
      "title": "Ejercicios de frecuencia, período y longitud de onda",
      "channel": "Video de ejercicios de ondas",
      "url": "https://www.youtube.com/watch?v=U5gm8-r_yLE"
    },
    {
      "title": "Reflexión y refracción de la luz: ley de Snell",
      "channel": "Video de ejercicios de óptica",
      "url": "https://www.youtube.com/watch?v=XTJ_I6OLl0Y"
    },
    {
      "title": "Ley de Ohm",
      "channel": "Recurso recomendado por IES Virgen del Mar",
      "url": "https://www.youtube.com/watch?v=m7HY1Or01S0",
      "note": "Enlace publicado por el centro educativo; disponibilidad de reproducción no comprobada. Utiliza solo ejercicios teóricos, no instalaciones reales."
    }
  ]
};
specific["science-physics"]={
  "Magnitudes y unidades SI": [
    {
      "title": "Magnitudes físicas y Sistema Internacional de Unidades",
      "channel": "Matemóvil",
      "url": "https://www.youtube.com/watch?v=hlV9c_Aa0P4"
    }
  ],
  "Conversión de unidades": [
    {
      "title": "Magnitudes físicas y Sistema Internacional de Unidades",
      "channel": "Matemóvil",
      "url": "https://www.youtube.com/watch?v=hlV9c_Aa0P4"
    }
  ],
  "Fuerza neta": [
    {
      "title": "Problemas de dinámica resueltos paso a paso",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=KVRTwzyjp3g"
    }
  ],
  "Primera ley de Newton": [
    {
      "title": "Problemas de dinámica resueltos paso a paso",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=KVRTwzyjp3g"
    }
  ],
  "Fricción estática y cinética": [
    {
      "title": "Problemas de dinámica resueltos paso a paso",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=KVRTwzyjp3g"
    }
  ],
  "Movimiento rectilíneo uniforme": [
    {
      "title": "Movimiento rectilíneo uniforme: ejercicio resuelto",
      "channel": "Matemáticas Física y Química",
      "url": "https://www.youtube.com/watch?v=YlAJlFI-K48"
    }
  ],
  "Aceleración promedio": [
    {
      "title": "Movimiento rectilíneo uniformemente acelerado: problema 1",
      "channel": "julioprofe",
      "url": "https://www.youtube.com/watch?v=kswoVPNeXgA"
    }
  ],
  "Movimiento rectilíneo uniformemente acelerado": [
    {
      "title": "Movimiento rectilíneo uniformemente acelerado: problema 1",
      "channel": "julioprofe",
      "url": "https://www.youtube.com/watch?v=kswoVPNeXgA"
    },
    {
      "title": "Movimiento rectilíneo uniformemente acelerado: problema 2",
      "channel": "julioprofe",
      "url": "https://www.youtube.com/watch?v=mneT3j0mmE0"
    }
  ],
  "Segunda ley de Newton": [
    {
      "title": "Problemas de dinámica resueltos paso a paso",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=KVRTwzyjp3g"
    }
  ],
  "Plano inclinado": [
    {
      "title": "Problemas de dinámica resueltos paso a paso",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=KVRTwzyjp3g"
    }
  ],
  "Movimiento circular uniforme": [
    {
      "title": "Problemas de dinámica resueltos paso a paso",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=KVRTwzyjp3g"
    }
  ],
  "Trabajo mecánico": [
    {
      "title": "Trabajo, energía y potencia: curso desde cero",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=nSYCcJESDrU",
      "note": "Recurso largo; consulta las secciones de trabajo (21:42), energía potencial (28:15) y potencia (1:27:12)."
    }
  ],
  "Energía cinética": [
    {
      "title": "Trabajo, energía y potencia: curso desde cero",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=nSYCcJESDrU",
      "note": "Recurso largo; consulta las secciones de trabajo (21:42), energía potencial (28:15) y potencia (1:27:12)."
    }
  ],
  "Potencia mecánica": [
    {
      "title": "Trabajo, energía y potencia: curso desde cero",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=nSYCcJESDrU",
      "note": "Recurso largo; consulta las secciones de trabajo (21:42), energía potencial (28:15) y potencia (1:27:12)."
    }
  ],
  "Energía potencial elástica": [
    {
      "title": "Trabajo, energía y potencia: curso desde cero",
      "channel": "Matemáticas con Juan",
      "url": "https://www.youtube.com/watch?v=nSYCcJESDrU",
      "note": "Recurso largo; consulta las secciones de trabajo (21:42), energía potencial (28:15) y potencia (1:27:12)."
    }
  ],
  "Impulso": [
    {
      "title": "Impulso y cantidad de movimiento: conceptos y ecuaciones",
      "channel": "Emanuel Martin",
      "url": "https://www.youtube.com/watch?v=Y4y5GdQBocI"
    }
  ],
  "Momento lineal": [
    {
      "title": "Impulso y cantidad de movimiento: conceptos y ecuaciones",
      "channel": "Emanuel Martin",
      "url": "https://www.youtube.com/watch?v=Y4y5GdQBocI"
    }
  ],
  "Conservación del momento": [
    {
      "title": "Impulso y cantidad de movimiento: conceptos y ecuaciones",
      "channel": "Emanuel Martin",
      "url": "https://www.youtube.com/watch?v=Y4y5GdQBocI"
    }
  ],
  "Ondas y longitud de onda": [
    {
      "title": "Ejercicios de frecuencia, período y longitud de onda",
      "channel": "Video de ejercicios de ondas",
      "url": "https://www.youtube.com/watch?v=U5gm8-r_yLE"
    }
  ],
  "Frecuencia, período y sonido": [
    {
      "title": "Ejercicios de frecuencia, período y longitud de onda",
      "channel": "Video de ejercicios de ondas",
      "url": "https://www.youtube.com/watch?v=U5gm8-r_yLE"
    }
  ],
  "Reflexión y refracción de la luz": [
    {
      "title": "Reflexión y refracción de la luz: ley de Snell",
      "channel": "Video de ejercicios de óptica",
      "url": "https://www.youtube.com/watch?v=XTJ_I6OLl0Y"
    }
  ],
  "Corriente, voltaje y resistencia": [
    {
      "title": "Ley de Ohm",
      "channel": "Recurso recomendado por IES Virgen del Mar",
      "url": "https://www.youtube.com/watch?v=m7HY1Or01S0",
      "note": "Enlace publicado por el centro educativo; disponibilidad de reproducción no comprobada. Utiliza solo ejercicios teóricos, no instalaciones reales."
    }
  ]
};
levels["spanish-grammar"]={
  "1": [
    {
      "title": "Clases de palabras I",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=XUt9v4LP5Dw"
    },
    {
      "title": "Ejercicios con clases de palabras",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=T1euw6EOulU"
    }
  ],
  "2": [
    {
      "title": "Clases de palabras II",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=PD1xMDKb-WI"
    },
    {
      "title": "Determinantes y pronombres",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=7RFnxM2VMus"
    },
    {
      "title": "Pronombres personales",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=x8_Hc7Ke4Cw"
    }
  ],
  "3": [
    {
      "title": "Clases de palabras II",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=PD1xMDKb-WI"
    },
    {
      "title": "Ejercicios con clases de palabras",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=T1euw6EOulU"
    }
  ],
  "4": [
    {
      "title": "Localizar el sujeto",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=gv7GXyLSd0Q"
    },
    {
      "title": "El predicado",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=_-KgHY6nWho"
    }
  ],
  "5": [
    {
      "title": "Oraciones coordinadas",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=NvoOTE70-LA"
    },
    {
      "title": "Subordinadas finales y causales",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=dycMBdnD8IY"
    }
  ],
  "6": [
    {
      "title": "Complemento directo",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=ykb9C7kk9dc"
    },
    {
      "title": "Complemento indirecto",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=tDMkiKEcEKw"
    },
    {
      "title": "Complemento circunstancial",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=ULrx655tI4c"
    },
    {
      "title": "Oraciones subordinadas",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=h4cMAS5XHEs"
    },
    {
      "title": "Subordinadas de relativo",
      "channel": "Marisol Pérez Urbano",
      "url": "https://www.youtube.com/watch?v=Tal7QzpEmIo"
    }
  ]
};
levels["english-grammar"]={
  "1": [
    {
      "title": "Singular y plural",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=305s"
    },
    {
      "title": "Artículos definidos e indefinidos",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=671s"
    }
  ],
  "2": [
    {
      "title": "Pronombres de sujeto",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=1284s"
    },
    {
      "title": "Verbo to be",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=1500s"
    },
    {
      "title": "Posesivos",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=1980s"
    },
    {
      "title": "There is / there are",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=2849s"
    }
  ],
  "3": [
    {
      "title": "Presente continuo",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=6457s"
    },
    {
      "title": "Presente simple: do / does",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=7500s"
    },
    {
      "title": "Verbos modales",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=11836s"
    }
  ],
  "4": [
    {
      "title": "Pasado simple",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=17010s"
    },
    {
      "title": "Futuro: will y going to",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=18120s"
    }
  ],
  "5": [
    {
      "title": "Tiempos perfectos",
      "channel": "English with Lucy",
      "url": "https://www.youtube.com/watch?v=IaslvsYxFVU&t=105s"
    },
    {
      "title": "Tiempos perfectos: contraste",
      "channel": "English with Lucy",
      "url": "https://www.youtube.com/watch?v=IaslvsYxFVU&t=660s"
    },
    {
      "title": "Comparativos y superlativos",
      "channel": "Inglés con el Teacher Bocarando",
      "url": "https://www.youtube.com/watch?v=DGjRKRvhAnw&t=3519s"
    }
  ],
  "6": [
    {
      "title": "Gramática avanzada: condicionales",
      "channel": "English with Lucy",
      "url": "https://www.youtube.com/watch?v=BaX7xwa8Vh4&t=445s"
    },
    {
      "title": "Gramática avanzada: tiempos, modales y conectores",
      "channel": "English with Lucy",
      "url": "https://www.youtube.com/watch?v=BaX7xwa8Vh4&t=307s"
    }
  ]
};
function resources(course,level,title){const direct=specific[course]?.[title]||[];const broad=levels[course]?.[level]||[];const seen=new Set();return [...direct,...broad].filter(v=>!seen.has(v.url)&&seen.add(v.url));}
w.PG_TUTORIALS={resources};
})(window);
