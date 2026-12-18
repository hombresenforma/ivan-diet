// Titulo: Laia · inicio de ganancia muscular
// Notas: incremento aproximado de 200 kcal reales en cada uno de los 5 menús respecto al archivo previo. Menús recalculados desde cantidades; no interpretar el objetivo antiguo de 1800 como aporte real. Recetas completas DATABASE/NUTR_DATA, cereales en seco, carne y pescado en crudo, legumbres cocidas/escurridas. Se corrige el perfil de aguacate antiguo y se completan ingredientes de preparación.

const foodDatabase = {
  "p0_m0": {
    "name": "Fajita/Wrap de Jamón y Queso",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68a36fb52e34b733ba5c5630.png",
    "calories": 511.2,
    "protein": 28.9,
    "carbs": 22.6,
    "fats": 33.099999999999994,
    "ingredients": [
      {
        "name": "Pan de Fajita",
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 108,
        "protein": 3.5999999999999996,
        "carbs": 20,
        "fats": 1.2,
        "baseCalories": 108,
        "baseProtein": 3.5999999999999996,
        "baseCarbs": 20,
        "baseFats": 1.2
      },
      {
        "name": "Jamón Cocido",
        "quantity": "80",
        "unit": "g",
        "calories": 184,
        "protein": 12.8,
        "carbs": 1.6,
        "fats": 14.399999999999999,
        "baseCalories": 2.3,
        "baseProtein": 0.16,
        "baseCarbs": 0.02,
        "baseFats": 0.18
      },
      {
        "name": "Queso Havarti Light",
        "quantity": "50",
        "unit": "g",
        "calories": 175,
        "protein": 12.5,
        "carbs": 1,
        "fats": 12.5,
        "baseCalories": 3.5,
        "baseProtein": 0.25,
        "baseCarbs": 0.02,
        "baseFats": 0.25
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      }
    ],
    "preparation": "1. Calentar la tortilla de fajita. 2. Añadir el jamón cocido y el queso. 3. Doblar y servir. 4. Opcional: añadir un chorrito de aceite de oliva.",
    "originalBaseRecipeId": "ext_fajitawrap_de_jamn_y_queso"
  },
  "laia_potaje": {
    "name": "Potaje de Garbanzos con Espinacas y Bacalao",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6922cfb06984f10e4539887a.png",
    "preparation": "1. Sofreír cebolla y ajo. 2. Añadir espinacas y rehogar. 3. Añadir garbanzos y caldo (o agua). Cocer 10 min. 4. Añadir el bacalao desmigado y cocer 5 min más. 5. Servir con huevo duro picado.",
    "ingredients": [
      {
        "name": "Garbanzos Cocidos",
        "quantity": "125",
        "baseCalories": 1.3,
        "baseProtein": 0.08,
        "baseCarbs": 0.22,
        "baseFats": 0.005,
        "unit": "g",
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026",
        "calories": 162.5,
        "protein": 10,
        "carbs": 27.5,
        "fats": 0.625
      },
      {
        "name": "Bacalao Desalado",
        "quantity": "200",
        "baseCalories": 0.87,
        "baseProtein": 0.2,
        "baseCarbs": 0,
        "baseFats": 0.008,
        "unit": "g",
        "nutrientSource": "Etiqueta Pescanova: https://www.hipercor.es/supermercado/B001018910502238-pescanova-porciones-de-bacalao-desalado-tradicional-estuche-400-g/",
        "calories": 174,
        "protein": 40,
        "carbs": 0,
        "fats": 1.6
      },
      {
        "name": "Espinacas",
        "quantity": "100",
        "baseCalories": 0.23,
        "baseProtein": 0.028999999999999998,
        "baseCarbs": 0.013999999999999999,
        "baseFats": 0.004,
        "unit": "g",
        "nutrientSource": "GitHub raugar/juadel/ivandt; Espinacas",
        "calories": 23,
        "protein": 2.9,
        "carbs": 1.4,
        "fats": 0.4
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002,
        "unit": "g",
        "nutrientSource": "GitHub raugar/juadel/ivandt; Cebolla",
        "calories": 15,
        "protein": 1,
        "carbs": 2.5,
        "fats": 0.1
      },
      {
        "name": "Ajo",
        "quantity": "5",
        "baseCalories": 1.49,
        "baseProtein": 0.0636,
        "baseCarbs": 0.3306,
        "baseFats": 0.005,
        "unit": "g",
        "nutrientSource": "GitHub raugar/juadel/ivandt; Ajo",
        "calories": 7.45,
        "protein": 0.318,
        "carbs": 1.653,
        "fats": 0.025
      },
      {
        "name": "Huevo Cocido",
        "quantity": "1",
        "baseCalories": 77.5,
        "baseProtein": 6.5,
        "baseCarbs": 0.55,
        "baseFats": 5.5,
        "unit": "unidad(es)",
        "nutrientSource": "GitHub raugar/juadel/ivandt; Huevo Cocido",
        "calories": 77.5,
        "protein": 6.5,
        "carbs": 0.55,
        "fats": 5.5
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "unit": "g",
        "nutrientSource": "GitHub raugar/juadel/ivandt; Aceite de Oliva Virgen Extra",
        "calories": 88.4,
        "protein": 0,
        "carbs": 0,
        "fats": 10
      },
      {
        "name": "Agua",
        "quantity": "200",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "unit": "ml",
        "nutrientSource": "Agua potable, sin nutrientes energéticos",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Potaje de Garbanzos con Espinacas y Bacalao"
    },
    "calories": 547.85,
    "protein": 60.717999999999996,
    "carbs": 33.602999999999994,
    "fats": 18.25
  },
  "p0_m2": {
    "name": "Crema de Verduras Variadas",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cd68425d68cc771ebd10a.png",
    "calories": 73.5,
    "protein": 4.675,
    "carbs": 12.925,
    "fats": 0.55,
    "ingredients": [
      {
        "name": "Calabaza",
        "quantity": "100",
        "unit": "g",
        "calories": 30,
        "protein": 2,
        "carbs": 5,
        "fats": 0.2,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Cebolla",
        "quantity": "100",
        "unit": "g",
        "calories": 30,
        "protein": 2,
        "carbs": 5,
        "fats": 0.2,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Tomate",
        "quantity": "75",
        "unit": "g",
        "calories": 13.5,
        "baseCalories": 0.18,
        "protein": 0.675,
        "baseProtein": 0.009000000000000001,
        "carbs": 2.925,
        "baseCarbs": 0.039,
        "fats": 0.15,
        "baseFats": 0.002
      }
    ],
    "preparation": "1. Puedes comprar una crema preparada o bien cocinar unas cuantas verduras en una olla.",
    "originalBaseRecipeId": "pp_crema_de_verduras_variadas"
  },
  "p0_m3": {
    "name": "Revuelto de Huevos con Espárragos Trigueros",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f019a532eaa9f6977a78c.png",
    "calories": 371.402,
    "protein": 22.02078,
    "carbs": 6.777900000000001,
    "fats": 28.50652,
    "ingredients": [
      {
        "name": "Espárragos Trigueros",
        "quantity": "50",
        "unit": "g",
        "calories": 50,
        "protein": 2.5,
        "carbs": 5,
        "fats": 2,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
      },
      {
        "name": "Huevos",
        "quantity": "3",
        "unit": "unidad(es)",
        "calories": 232.5,
        "protein": 19.5,
        "carbs": 1.6500000000000001,
        "fats": 16.5,
        "baseCalories": 77.5,
        "baseProtein": 6.5,
        "baseCarbs": 0.55,
        "baseFats": 5.5
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "calories": 88.4,
        "protein": 0,
        "carbs": 0,
        "fats": 10,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      },
      {
        "name": "Sal",
        "quantity": "1",
        "unit": "g",
        "calories": 0,
        "baseCalories": 0,
        "protein": 0,
        "baseProtein": 0,
        "carbs": 0,
        "baseCarbs": 0,
        "fats": 0,
        "baseFats": 0
      },
      {
        "name": "Pimienta Negra",
        "quantity": "0.2",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395000000000001,
        "baseFats": 0.0326,
        "unit": "g",
        "nutrientSource": "GitHub raugar/juadel/ivandt; Pimienta Negra",
        "calories": 0.502,
        "protein": 0.020780000000000003,
        "carbs": 0.1279,
        "fats": 0.00652
      }
    ],
    "preparation": "1. Lavar los espárragos trigueros y cortar la parte inferior más dura del tallo. Trocear los espárragos en trozos de unos 2-3 cm. 2. Batir los huevos en un bol con una pizca de sal y pimienta. 3. Calentar un poco de aceite de oliva en una sartén a fuego medio. Añadir los espárragos troceados y saltear durante 3-5 minutos, o hasta que estén tiernos pero aún crujientes. 4. Verter los huevos batidos sobre los espárragos en la sartén. 5. Remover suavemente con una espátula, mezclando los huevos con los espárragos, hasta que los huevos estén cuajados al gusto.",
    "originalBaseRecipeId": "ac_revuelto_de_huevos_con_esprragos_trigueros"
  },
  "laia_whey": {
    "name": "Batido Whey de Proteínas",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f021af6c48d41b5a5c003.png",
    "preparation": "1. En un shaker, añadir la cantidad recomendada de proteína en polvo. 2. Añadir la cantidad de líquido deseada (unos 200-300 ml). 3. Cerrar bien el shaker. 4. Agitar enérgicamente durante unos 20-30 segundos hasta que el polvo esté completamente disuelto.",
    "ingredients": [
      {
        "name": "Proteína Whey en Polvo",
        "quantity": "30",
        "baseCalories": 3.8,
        "baseProtein": 0.8,
        "baseCarbs": 0.05,
        "baseFats": 0.04,
        "unit": "g",
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026",
        "calories": 114,
        "protein": 24,
        "carbs": 1.5,
        "fats": 1.2
      },
      {
        "name": "Agua",
        "quantity": "250",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "unit": "ml",
        "nutrientSource": "Agua potable, sin nutrientes energéticos",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Batido Whey de Proteínas"
    },
    "calories": 114,
    "protein": 24,
    "carbs": 1.5,
    "fats": 1.2
  },
  "p0_m5": {
    "name": "Fruta Densa (Plátano, Manzana, Pera)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe4bb91eb325b93d4a82.png",
    "calories": 90,
    "protein": 0.75,
    "carbs": 22.5,
    "fats": 0.3,
    "ingredients": [
      {
        "name": "Manzana",
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 90,
        "protein": 0.75,
        "carbs": 22.5,
        "fats": 0.3,
        "baseCalories": 90,
        "baseProtein": 0.75,
        "baseCarbs": 22.5,
        "baseFats": 0.3
      }
    ],
    "preparation": "1. Seleccionar la fruta densa de preferencia. 2. Para plátanos: pelar la piel y consumir directamente. 3. Para manzanas o peras: lavar bien la fruta. Se puede consumir con piel o pelada.",
    "originalBaseRecipeId": "ext_fruta_densa_pltano_manzana"
  },
  "p1_m0": {
    "name": "Yogur Protéico con Frutos Rojos y Secos",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afea2b91eb35e413d4ab6.png",
    "calories": 392.5,
    "protein": 15.25,
    "carbs": 36.25,
    "fats": 20.1,
    "ingredients": [
      {
        "name": "Yogur Protéico",
        "quantity": "2",
        "unit": "unidad(es)",
        "calories": 250,
        "protein": 12.5,
        "carbs": 25,
        "fats": 10,
        "baseCalories": 125,
        "baseProtein": 6.25,
        "baseCarbs": 12.5,
        "baseFats": 5
      },
      {
        "name": "Frutos Rojos",
        "quantity": "50",
        "unit": "g",
        "calories": 30,
        "protein": 0.25,
        "carbs": 7.5,
        "fats": 0.1,
        "baseCalories": 0.6,
        "baseProtein": 0.005,
        "baseCarbs": 0.15,
        "baseFats": 0.002
      },
      {
        "name": "Frutos Secos",
        "quantity": "25",
        "unit": "g",
        "calories": 112.5,
        "protein": 2.5,
        "carbs": 3.75,
        "fats": 10,
        "baseCalories": 4.5,
        "baseProtein": 0.1,
        "baseCarbs": 0.15,
        "baseFats": 0.4
      }
    ],
    "preparation": "1. En un bol, verter el yogur proteico. 2. Añadir los frutos rojos frescos o descongelados. 3. Espolvorear con los frutos secos troceados por encima.",
    "originalBaseRecipeId": "ext_yogur_protico_con_frutos_rojos_y_secos"
  },
  "laia_noquis": {
    "name": "Ñoquis con ternera y tomate",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/noquis-ternera-tomate.jpg",
    "preparation": "1. Cocer los ñoquis según el envase. 2. Dorar la ternera picada con el aceite, añadir el tomate triturado y cocinar 5–8 minutos. 3. Mezclar con los ñoquis escurridos.",
    "calories": 632.4,
    "protein": 50.25,
    "carbs": 52.5,
    "fats": 22.8,
    "ingredients": [
      {
        "name": "Ñoquis de patata",
        "quantity": "150",
        "unit": "g",
        "calories": 225,
        "protein": 5.250000000000001,
        "carbs": 45,
        "fats": 1.5,
        "baseCalories": 1.5,
        "baseProtein": 0.035,
        "baseCarbs": 0.3,
        "baseFats": 0.01
      },
      {
        "name": "Ternera magra",
        "quantity": "200",
        "unit": "g",
        "calories": 274,
        "protein": 42,
        "carbs": 0,
        "fats": 11,
        "baseCalories": 1.37,
        "baseProtein": 0.21,
        "baseCarbs": 0,
        "baseFats": 0.055
      },
      {
        "name": "Tomate",
        "quantity": "150",
        "unit": "g",
        "calories": 45,
        "protein": 3,
        "carbs": 7.5,
        "fats": 0.3,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Aceite de oliva virgen extra",
        "quantity": "10",
        "unit": "g",
        "calories": 88.4,
        "protein": 0,
        "carbs": 0,
        "fats": 10,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      }
    ]
  },
  "p1_m2": {
    "name": "Judía verde con patata y Zanahoria",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cf5c1ddc9c1507857434b.png",
    "calories": 329.2,
    "protein": 9,
    "carbs": 60,
    "fats": 5.65,
    "ingredients": [
      {
        "name": "Judía Verde",
        "quantity": "100",
        "unit": "g",
        "calories": 30,
        "protein": 2,
        "carbs": 5,
        "fats": 0.2,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Patata",
        "quantity": "250",
        "unit": "g",
        "calories": 225,
        "protein": 5,
        "carbs": 50,
        "fats": 0.25,
        "baseCalories": 0.9,
        "baseProtein": 0.02,
        "baseCarbs": 0.2,
        "baseFats": 0.001
      },
      {
        "name": "Zanahoria",
        "quantity": "100",
        "unit": "g",
        "calories": 30,
        "protein": 2,
        "carbs": 5,
        "fats": 0.2,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "calories": 44.2,
        "baseCalories": 8.84,
        "protein": 0,
        "baseProtein": 0,
        "carbs": 0,
        "baseCarbs": 0,
        "fats": 5,
        "baseFats": 1
      },
      {
        "name": "Sal",
        "quantity": "1",
        "unit": "g",
        "calories": 0,
        "baseCalories": 0,
        "protein": 0,
        "baseProtein": 0,
        "carbs": 0,
        "baseCarbs": 0,
        "fats": 0,
        "baseFats": 0
      }
    ],
    "preparation": "1. Lavar y cortar las judías verdes, pelar y cortar las patatas y zanahorias. 2. Cocer todas las verduras en agua con sal hasta que estén tiernas. 3. Escurrir y servir. Aliñar con aceite de oliva virgen extra.",
    "originalBaseRecipeId": "pp_juda_verde_con_patata_y_zanahoria"
  },
  "p1_m3": {
    "name": "Solomillo/Filete de Ternera a la Plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe6c0ed5060d3743015a.png",
    "calories": 528.902,
    "protein": 44.02078,
    "carbs": 0.1279,
    "fats": 38.00652,
    "ingredients": [
      {
        "name": "Solomillo de Ternera",
        "quantity": "200",
        "unit": "g",
        "calories": 440.00000000000006,
        "protein": 44,
        "carbs": 0,
        "fats": 28.000000000000004,
        "baseCalories": 2.2,
        "baseProtein": 0.22,
        "baseCarbs": 0,
        "baseFats": 0.14
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "calories": 88.4,
        "protein": 0,
        "carbs": 0,
        "fats": 10,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      },
      {
        "name": "Sal",
        "quantity": "1",
        "unit": "g",
        "calories": 0,
        "baseCalories": 0,
        "protein": 0,
        "baseProtein": 0,
        "carbs": 0,
        "baseCarbs": 0,
        "fats": 0,
        "baseFats": 0
      },
      {
        "name": "Pimienta Negra",
        "quantity": "0.2",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395000000000001,
        "baseFats": 0.0326,
        "unit": "g",
        "nutrientSource": "GitHub raugar/juadel/ivandt; Pimienta Negra",
        "calories": 0.502,
        "protein": 0.020780000000000003,
        "carbs": 0.1279,
        "fats": 0.00652
      }
    ],
    "preparation": "1. Sacar el filete o solomillo de ternera del refrigerador unos 15-20 minutos antes de cocinar para que se temple. 2. Sazonar la carne con sal y pimienta negra recién molida justo antes de ponerla en la plancha. 3. Calentar una plancha o sartén de fondo grueso a fuego alto hasta que esté bien caliente. Añadir una gota de aceite de oliva y extenderlo. 4. Cocinar el filete al gusto. 5. Dejar reposar la carne un par de minutos antes de servir para que los jugos se redistribuyan.",
    "originalBaseRecipeId": "ac_solomillofilete_de_ternera_a_la_plancha"
  },
  "laia_choc": {
    "name": "Onza de Chocolate 85%",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b51011eba487f7273f1096.png",
    "preparation": "Consumir directamente.",
    "ingredients": [
      {
        "name": "Chocolate 85%",
        "quantity": "20",
        "baseCalories": 5.5,
        "baseProtein": 0.06,
        "baseCarbs": 0.3,
        "baseFats": 0.4,
        "unit": "g",
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026",
        "calories": 110,
        "protein": 1.2,
        "carbs": 6,
        "fats": 8
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Onza de Chocolate 85%"
    },
    "calories": 110,
    "protein": 1.2,
    "carbs": 6,
    "fats": 8
  },
  "p1_m5": {
    "name": "Fruta Cítrica (Mandarina, Kiwi, Naranja...)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afd3d0ed506305442ffe4.png",
    "calories": 45,
    "protein": 0.375,
    "carbs": 11.25,
    "fats": 0.15,
    "ingredients": [
      {
        "name": "Kiwi",
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 45,
        "protein": 0.375,
        "carbs": 11.25,
        "fats": 0.15,
        "baseCalories": 45,
        "baseProtein": 0.375,
        "baseCarbs": 11.25,
        "baseFats": 0.15
      }
    ],
    "preparation": "1. Seleccionar la fruta cítrica de preferencia. 2. Lavar bien la fruta bajo el grifo. 3. Para mandarinas y naranjas: pelar la piel con las manos. 4. Para kiwis: cortar por la mitad y comer la pulpa con una cucharita.",
    "originalBaseRecipeId": "ext_fruta_ctrica_mandarina_kiwi_naranja"
  },
  "p2_m0": {
    "name": "Tostada de Centeno con Queso Cottage y Cherries",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68792fea2035ba213493e87e.png",
    "calories": 246,
    "protein": 21.7,
    "carbs": 23.5,
    "fats": 7,
    "ingredients": [
      {
        "name": "Tostada de Pan de Centeno",
        "quantity": "1",
        "unit": "rebanada(s)",
        "calories": 81,
        "protein": 2.6999999999999997,
        "carbs": 15,
        "fats": 0.8999999999999999,
        "baseCalories": 81,
        "baseProtein": 2.6999999999999997,
        "baseCarbs": 15,
        "baseFats": 0.8999999999999999
      },
      {
        "name": "Tomates Cherry",
        "quantity": "50",
        "unit": "g",
        "calories": 15,
        "protein": 1,
        "carbs": 2.5,
        "fats": 0.1,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Queso Cottage",
        "quantity": "150",
        "unit": "g",
        "calories": 150,
        "protein": 18,
        "carbs": 6,
        "fats": 6,
        "baseCalories": 1,
        "baseProtein": 0.12,
        "baseCarbs": 0.04,
        "baseFats": 0.04
      }
    ],
    "preparation": "1. Tostar el pan de centeno. 2. Untar el queso cottage sobre las tostadas y añadir los cherries por encima con especias.",
    "originalBaseRecipeId": "des_tostada_de_centeno_con_queso_cottage_y_cherries"
  },
  "p2_m2": {
    "name": "Patatas Cocidas con Salteado de Verduras y Hamburguesa a la plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cf8559b0c6709fc9afa98.png",
    "calories": 728.4,
    "protein": 39,
    "carbs": 40.25,
    "fats": 46.575,
    "ingredients": [
      {
        "name": "Patata",
        "quantity": "125",
        "unit": "g",
        "calories": 112.5,
        "protein": 2.5,
        "carbs": 25,
        "fats": 0.125,
        "baseCalories": 0.9,
        "baseProtein": 0.02,
        "baseCarbs": 0.2,
        "baseFats": 0.001
      },
      {
        "name": "Pimiento Verde",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Cebolla",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Hamburguesa de Pavo-Pollo",
        "quantity": "200",
        "unit": "g",
        "calories": 459.99999999999994,
        "protein": 32,
        "carbs": 4,
        "fats": 36,
        "baseCalories": 2.3,
        "baseProtein": 0.16,
        "baseCarbs": 0.02,
        "baseFats": 0.18
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "calories": 88.4,
        "protein": 0,
        "carbs": 0,
        "fats": 10,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      },
      {
        "name": "Sal",
        "quantity": "1",
        "unit": "g",
        "calories": 0,
        "baseCalories": 0,
        "protein": 0,
        "baseProtein": 0,
        "carbs": 0,
        "baseCarbs": 0,
        "fats": 0,
        "baseFats": 0
      }
    ],
    "preparation": "1. Cocer las patatas en agua con sal. 2. Mientras, saltear las verduras (pimiento, cebolla) en una sartén. 3. Cocinar la hamburguesa a la plancha. 4. Servir las patatas cocidas con el salteado de verduras y la hamburguesa.",
    "originalBaseRecipeId": "cc_patatas_cocidas_con_salteado_de_verduras_y_hamburguesa_a_la_plancha"
  },
  "p2_m3": {
    "name": "Wok de Verduras con Salmón",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afda0b91eb330dd3d49b2.png",
    "calories": 512.25,
    "protein": 39.5,
    "carbs": 15.16,
    "fats": 31.600000000000005,
    "ingredients": [
      {
        "name": "Tomate",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Pimiento Verde",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Cebolla",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Lomo de Salmón",
        "quantity": "150",
        "unit": "g",
        "calories": 330,
        "protein": 33,
        "carbs": 0,
        "fats": 21.000000000000004,
        "baseCalories": 2.2,
        "baseProtein": 0.22,
        "baseCarbs": 0,
        "baseFats": 0.14
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "calories": 88.4,
        "protein": 0,
        "carbs": 0,
        "fats": 10,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      },
      {
        "name": "Salsa de soja",
        "quantity": "5",
        "unit": "ml",
        "baseCalories": 0.77,
        "baseProtein": 0.1,
        "baseCarbs": 0.032,
        "baseFats": 0,
        "nutritionSource": "https://www.kikkoman.es/industrial/salsa-de-soja-liquida/salsa-de-soja-refinada",
        "calories": 3.85,
        "protein": 0.5,
        "carbs": 0.16,
        "fats": 0
      }
    ],
    "preparation": "1. Cortar el salmón en dados de tamaño mediano. Picar el tomate, pimiento rojo, pimiento verde y cebolla en trozos adecuados para wok (ej. juliana gruesa o dados). 2. Calentar un wok o sartén grande con un poco de aceite a fuego alto. Saltear el salmón unos 2-3 minutos hasta que esté dorado por fuera pero ligeramente crudo por dentro. Retirar y reservar. 3. Añadir las verduras más duras (cebolla, pimientos) al wok y saltear durante 3-4 minutos. Luego añadir el tomate y saltear 1-2 minutos más. 4. Incorporar el salmón de nuevo al wok. Añadir salsa de soja (baja en sodio preferiblemente) y un toque de jengibre rallado o ajo picado (opcional). Mezclar bien y cocinar por 1-2 minutos más hasta que el salmón esté cocido y todo bien caliente. Servir inmediatamente, opcionalmente sobre una base de arroz o noodles.",
    "originalBaseRecipeId": "cc_wok_de_verduras_con_salmn"
  },
  "laia_pudding": {
    "name": "Pudding de chía alto en proteína",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687d043e9b0c67b6db9b08b8.png",
    "calories": 278.6,
    "protein": 31,
    "carbs": 11.77,
    "fats": 10.600000000000001,
    "ingredients": [
      {
        "name": "Semillas de Chía",
        "quantity": "20",
        "unit": "g",
        "calories": 91.6,
        "protein": 4.2,
        "carbs": 0.9199999999999999,
        "fats": 6.4,
        "baseCalories": 4.58,
        "baseProtein": 0.21,
        "baseCarbs": 0.046,
        "baseFats": 0.32
      },
      {
        "name": "Leche",
        "quantity": "200",
        "unit": "ml",
        "calories": 92,
        "protein": 6.800000000000001,
        "carbs": 9.6,
        "fats": 3.2,
        "baseCalories": 0.46,
        "baseProtein": 0.034,
        "baseCarbs": 0.048,
        "baseFats": 0.016,
        "category": "dairy"
      },
      {
        "name": "Proteína en Polvo",
        "quantity": "25",
        "unit": "g",
        "calories": 95,
        "protein": 20,
        "carbs": 1.25,
        "fats": 1,
        "baseCalories": 3.8,
        "baseProtein": 0.8,
        "baseCarbs": 0.05,
        "baseFats": 0.04
      }
    ],
    "preparation": "1. Mezclar las semillas de chía, la leche (o bebida vegetal) y la proteína en polvo en un recipiente. 2. Remover bien y dejar reposar en la nevara durante al menos 4 horas o toda la noche. 3. Servir frío, opcionalmente con fruta o frutos secos.",
    "originalBaseRecipeId": ""
  },
  "p3_m0": {
    "name": "Tostada de Centeno con Huevo y Aguacate",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687a695da648331355d3b0b2.png",
    "calories": 376.2,
    "protein": 16.9,
    "carbs": 17.3,
    "fats": 25.9,
    "ingredients": [
      {
        "name": "Tostada de Pan de Centeno",
        "quantity": "1",
        "unit": "rebanada(s)",
        "calories": 81,
        "protein": 2.6999999999999997,
        "carbs": 15,
        "fats": 0.8999999999999999,
        "baseCalories": 81,
        "baseProtein": 2.6999999999999997,
        "baseCarbs": 15,
        "baseFats": 0.8999999999999999
      },
      {
        "name": "Huevos",
        "quantity": "2",
        "unit": "unidad(es)",
        "calories": 155,
        "protein": 13,
        "carbs": 1.1,
        "fats": 11,
        "baseCalories": 77.5,
        "baseProtein": 6.5,
        "baseCarbs": 0.55,
        "baseFats": 5.5
      },
      {
        "name": "Aguacate",
        "quantity": "60",
        "baseCalories": 1.6,
        "baseProtein": 0.02,
        "baseCarbs": 0.02,
        "baseFats": 0.15,
        "unit": "g",
        "nutrientSource": "Perfil de ingredientes leído en GitHub: carfor / juadel / ivandt; Aguacate (sin piel ni hueso)",
        "calories": 96,
        "protein": 1.2,
        "carbs": 1.2,
        "fats": 9
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      }
    ],
    "preparation": "1. Tostar el pan de centeno. 2. Cocinar los huevos al gusto (revueltos, pochados, a la plancha). 3. Machacar el aguacate sobre las tostadas y añadir aceite y especias.",
    "originalBaseRecipeId": "des_tostada_de_centeno_con_huevo_y_aguacate"
  },
  "p3_m1": {
    "name": "Ensalada de Pasta con Pollo",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afc47b91eb349463d47dd.png",
    "calories": 769.852,
    "protein": 65.82278000000001,
    "carbs": 78.14139999999999,
    "fats": 19.32652,
    "ingredients": [
      {
        "name": "Pasta Integral",
        "quantity": "80",
        "unit": "g",
        "calories": 292,
        "protein": 9.599999999999998,
        "carbs": 60,
        "fats": 1.6,
        "baseCalories": 3.65,
        "baseProtein": 0.11999999999999998,
        "baseCarbs": 0.75,
        "baseFats": 0.02
      },
      {
        "name": "Canónigos",
        "quantity": "60",
        "unit": "g",
        "calories": 18,
        "protein": 1.2,
        "carbs": 3,
        "fats": 0.12,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Tomate",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Pimiento Verde",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Cebolla",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Pechuga de Pollo",
        "quantity": "175",
        "unit": "g",
        "calories": 280,
        "protein": 49.00000000000001,
        "carbs": 0,
        "fats": 7,
        "baseCalories": 1.6,
        "baseProtein": 0.28,
        "baseCarbs": 0,
        "baseFats": 0.04
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "calories": 88.4,
        "protein": 0,
        "carbs": 0,
        "fats": 10,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      },
      {
        "name": "Vinagre de vino tinto",
        "quantity": "5",
        "unit": "g",
        "calories": 0.95,
        "baseCalories": 0.19,
        "protein": 0.002,
        "baseProtein": 0.0004,
        "carbs": 0.013500000000000002,
        "baseCarbs": 0.0027,
        "fats": 0,
        "baseFats": 0
      },
      {
        "name": "Sal",
        "quantity": "1",
        "unit": "g",
        "calories": 0,
        "baseCalories": 0,
        "protein": 0,
        "baseProtein": 0,
        "carbs": 0,
        "baseCarbs": 0,
        "fats": 0,
        "baseFats": 0
      },
      {
        "name": "Pimienta Negra",
        "quantity": "0.2",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395000000000001,
        "baseFats": 0.0326,
        "unit": "g",
        "nutrientSource": "GitHub raugar/juadel/ivandt; Pimienta Negra",
        "calories": 0.502,
        "protein": 0.020780000000000003,
        "carbs": 0.1279,
        "fats": 0.00652
      }
    ],
    "preparation": "1. Cocer la pasta según las instrucciones del paquete. Escurrir, pasar por agua fría para detener la cocción y dejar enfriar. 2. Cocinar la pechuga de pollo (a la plancha, hervida o asada) y desmenuzarla o cortarla en dados. 3. Lavar los canónigos. Picar el tomate, pimiento rojo, pimiento verde y cebolla en trozos pequeños. 4. En un bol grande, combinar la pasta fría, el pollo, los canónigos y las verduras picadas. 5. Aliñar con aceite de oliva virgen extra, vinagre o tu salsa para ensaladas favorita (ej. yogur, mostaza y miel). Salpimentar al gusto.",
    "originalBaseRecipeId": "cc_ensalada_de_pasta_con_pollo"
  },
  "p3_m2": {
    "name": "Fajitas de Pollo y Verduras",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afcef0ed50608b742ff33.png",
    "calories": 714.4,
    "protein": 69.2,
    "carbs": 55,
    "fats": 21,
    "ingredients": [
      {
        "name": "Pan de Fajita",
        "quantity": "2",
        "unit": "unidad(es)",
        "calories": 216,
        "protein": 7.199999999999999,
        "carbs": 40,
        "fats": 2.4,
        "baseCalories": 108,
        "baseProtein": 3.5999999999999996,
        "baseCarbs": 20,
        "baseFats": 1.2
      },
      {
        "name": "Tomate",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Pimiento Verde",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Cebolla",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Pechuga de Pollo",
        "quantity": "200",
        "unit": "g",
        "calories": 320,
        "protein": 56.00000000000001,
        "carbs": 0,
        "fats": 8,
        "baseCalories": 1.6,
        "baseProtein": 0.28,
        "baseCarbs": 0,
        "baseFats": 0.04
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "calories": 88.4,
        "protein": 0,
        "carbs": 0,
        "fats": 10,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      }
    ],
    "preparation": "1. Cortar la pechuga de pollo en tiras finas. Cortar el pimiento rojo, pimiento Verde y cebolla en juliana. Picar el tomate en dados pequeños. 2. Calentar un poco de aceite en una sartén grande. Saltear el pollo hasta que esté dorado y cocido. Retirar y reservar. 3. En la misma sartén, añadir un poco más de aceite si es necesario y saltear las verduras (pimientos y cebolla) hasta que estén tiernas pero crujientes. 4. Volver a añadir el pollo a la sartén con las verduras. Sazonar con especias para fajitas (opcional) o sal y pimienta. Mezclar bien. 5. Calentar las tortillas de fajita según las instrucciones del paquete. 6. Rellenar las tortillas con la mezcla de pollo y verduras, y añadir el tomate fresco picado por encima. Opcional: servir con guacamole, crema agria o salsa.",
    "originalBaseRecipeId": "cc_fajitas_de_pollo_y_verduras"
  },
  "laia_eggs": {
    "name": "Huevo Duro Cocido",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68f27f5bfb2e440988a37788.png",
    "preparation": "Cocer the huevo en agua hirviendo durante 10-12 minutos. Pelar y servir.",
    "ingredients": [
      {
        "name": "Huevo Cocido",
        "quantity": "2",
        "unit": "unidad(es)",
        "baseCalories": 77.5,
        "calories": 155,
        "baseProtein": 6.5,
        "protein": 13,
        "baseCarbs": 0.55,
        "carbs": 1.1,
        "baseFats": 5.5,
        "fats": 11
      }
    ],
    "calories": 155,
    "protein": 13,
    "carbs": 1.1,
    "fats": 11,
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Huevo Duro Cocido"
    }
  },
  "p4_m0": {
    "name": "Tortitas de Avena con Frutos Rojos",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682ad5d9e819fce58fa8a30c.png",
    "calories": 409.75,
    "protein": 37.15,
    "carbs": 45.504999999999995,
    "fats": 8.4,
    "ingredients": [
      {
        "name": "Harina de Avena",
        "quantity": "50",
        "unit": "g",
        "calories": 182.5,
        "protein": 6,
        "carbs": 37.5,
        "fats": 1,
        "baseCalories": 3.65,
        "baseProtein": 0.12,
        "baseCarbs": 0.75,
        "baseFats": 0.02
      },
      {
        "name": "Claras de Huevo",
        "quantity": "200",
        "unit": "g",
        "calories": 104,
        "protein": 22,
        "carbs": 1.4,
        "fats": 0.4,
        "baseCalories": 0.52,
        "baseProtein": 0.11,
        "baseCarbs": 0.006999999999999999,
        "baseFats": 0.002
      },
      {
        "name": "Huevo",
        "quantity": "1",
        "unit": "ud",
        "calories": 85.25,
        "protein": 7.15,
        "carbs": 0.6050000000000001,
        "fats": 6.05,
        "baseCalories": 85.25,
        "baseProtein": 7.15,
        "baseCarbs": 0.6050000000000001,
        "baseFats": 6.05
      },
      {
        "name": "Frutos Rojos",
        "quantity": "30",
        "unit": "g",
        "calories": 15,
        "protein": 0.3,
        "carbs": 3.5999999999999996,
        "fats": 0.15,
        "baseCalories": 0.5,
        "baseProtein": 0.01,
        "baseCarbs": 0.12,
        "baseFats": 0.005
      },
      {
        "name": "Leche",
        "quantity": "50",
        "unit": "ml",
        "category": "dairy",
        "calories": 23,
        "baseCalories": 0.46,
        "protein": 1.7000000000000002,
        "baseProtein": 0.034,
        "carbs": 2.4,
        "baseCarbs": 0.048,
        "fats": 0.8,
        "baseFats": 0.016
      }
    ],
    "preparation": "1. Mezclar la harina de avena, claras de huevo, y huevo entero (si se usa) con un poco de leche o bebida vegetal hasta obtener una masa homogénea. 2. Cocinar las tortitas en una sartén antiadherente caliente por ambos lados hasta que estén doradas. 3. Servir con los frutos rojos por encima.",
    "originalBaseRecipeId": "des_tortitas_de_avena_con_frutos_rojos"
  },
  "p4_m1": {
    "name": "Ensalada de Pepino, Tomate y Apio",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69fee83da3dd25aa2ac2564d.png",
    "calories": 294.34999999999997,
    "protein": 11.002,
    "carbs": 23.5135,
    "fats": 16.7,
    "ingredients": [
      {
        "name": "Pepino",
        "quantity": "150",
        "unit": "g",
        "calories": 150,
        "protein": 7.5,
        "carbs": 15,
        "fats": 6,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
      },
      {
        "name": "Tomate",
        "quantity": "150",
        "unit": "g",
        "calories": 45,
        "protein": 3,
        "carbs": 7.5,
        "fats": 0.3,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Apio",
        "quantity": "10",
        "unit": "g",
        "calories": 10,
        "protein": 0.5,
        "carbs": 1,
        "fats": 0.4,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
      },
      {
        "name": "Aceite de Oliva Virgen",
        "quantity": "10",
        "unit": "g",
        "calories": 88.4,
        "protein": 0,
        "carbs": 0,
        "fats": 10,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      },
      {
        "name": "Vinagre de vino tinto",
        "quantity": "5",
        "unit": "g",
        "calories": 0.95,
        "baseCalories": 0.19,
        "protein": 0.002,
        "baseProtein": 0.0004,
        "carbs": 0.013500000000000002,
        "baseCarbs": 0.0027,
        "fats": 0,
        "baseFats": 0
      },
      {
        "name": "Sal",
        "quantity": "1",
        "unit": "g",
        "calories": 0,
        "baseCalories": 0,
        "protein": 0,
        "baseProtein": 0,
        "carbs": 0,
        "baseCarbs": 0,
        "fats": 0,
        "baseFats": 0
      }
    ],
    "preparation": "1. Trocear las verduras. 2. Mezclar y aliñar con aceite de oliva, vinagre y sal.",
    "originalBaseRecipeId": "pp_ensalada_de_pepino_tomate_y_apio"
  },
  "p4_m4": {
    "name": "Hamburguesa de Ternera a la Plancha",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69fee800bc1f77cc3522f7f3.png",
    "calories": 332.202,
    "protein": 20.02078,
    "carbs": 2.6279,
    "fats": 27.50652,
    "ingredients": [
      {
        "name": "Hamburguesa de Ternera",
        "quantity": "125",
        "unit": "g",
        "calories": 287.5,
        "protein": 20,
        "carbs": 2.5,
        "fats": 22.5,
        "baseCalories": 2.3,
        "baseProtein": 0.16,
        "baseCarbs": 0.02,
        "baseFats": 0.18
      },
      {
        "name": "Aceite de Oliva Virgen",
        "quantity": "5",
        "unit": "g",
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      },
      {
        "name": "Sal",
        "quantity": "1",
        "unit": "g",
        "calories": 0,
        "baseCalories": 0,
        "protein": 0,
        "baseProtein": 0,
        "carbs": 0,
        "baseCarbs": 0,
        "fats": 0,
        "baseFats": 0
      },
      {
        "name": "Pimienta Negra",
        "quantity": "0.2",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395000000000001,
        "baseFats": 0.0326,
        "unit": "g",
        "nutrientSource": "GitHub raugar/juadel/ivandt; Pimienta Negra",
        "calories": 0.502,
        "protein": 0.020780000000000003,
        "carbs": 0.1279,
        "fats": 0.00652
      }
    ],
    "preparation": "1. Cocinar la hamburguesa de ternera a la plancha hasta el punto deseado.",
    "originalBaseRecipeId": "ac_hamburguesa_de_ternera_a_la_plancha"
  },
  "p4_m2": {
    "name": "Pizza Casera",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b51257bfc81f59120b3a5a.png",
    "calories": 759.7,
    "protein": 53.4,
    "carbs": 98.25,
    "fats": 15.25,
    "ingredients": [
      {
        "name": "Masa de Cereales",
        "quantity": "120",
        "unit": "g",
        "calories": 438,
        "protein": 14.399999999999999,
        "carbs": 90,
        "fats": 2.4,
        "baseCalories": 3.65,
        "baseProtein": 0.12,
        "baseCarbs": 0.75,
        "baseFats": 0.02
      },
      {
        "name": "Tomate Frito",
        "quantity": "25",
        "unit": "g",
        "calories": 7.5,
        "protein": 0.5,
        "carbs": 1.25,
        "fats": 0.05,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Mozzarella Light",
        "quantity": "40",
        "unit": "g",
        "calories": 40,
        "protein": 2,
        "carbs": 4,
        "fats": 1.6,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
      },
      {
        "name": "Pechuga de Pollo",
        "quantity": "125",
        "unit": "g",
        "calories": 200,
        "protein": 35,
        "carbs": 0,
        "fats": 5,
        "baseCalories": 1.6,
        "baseProtein": 0.28,
        "baseCarbs": 0,
        "baseFats": 0.04
      },
      {
        "name": "Jamón Dulce",
        "quantity": "30",
        "unit": "g",
        "calories": 30,
        "protein": 1.5,
        "carbs": 3,
        "fats": 1.2,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
      },
      {
        "name": "Aceite de Oliva Virgen",
        "quantity": "5",
        "unit": "g",
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      }
    ],
    "preparation": "1. Extender la masa. 2. Añadir tomate, queso, pollo y jamón. 3. Hornear hasta que esté dorada.",
    "originalBaseRecipeId": "cc_pizza_casera"
  },
  "laia_naranja": {
    "name": "Naranja con anacardos",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/naranja-anacardos.jpg",
    "preparation": "1. Pelar la naranja, separar los gajos y servir con los anacardos pesados.",
    "calories": 104.39999999999999,
    "protein": 2.7,
    "carbs": 11.7,
    "fats": 4.7,
    "ingredients": [
      {
        "name": "Naranja",
        "quantity": "100",
        "unit": "g",
        "calories": 47,
        "baseCalories": 0.47,
        "protein": 0.9000000000000001,
        "baseProtein": 0.009000000000000001,
        "carbs": 9,
        "baseCarbs": 0.09,
        "fats": 0.1,
        "baseFats": 0.001
      },
      {
        "name": "Anacardos",
        "quantity": "10",
        "unit": "g",
        "calories": 57.39999999999999,
        "baseCalories": 5.739999999999999,
        "protein": 1.8000000000000003,
        "baseProtein": 0.18000000000000002,
        "carbs": 2.6999999999999997,
        "baseCarbs": 0.26999999999999996,
        "fats": 4.6000000000000005,
        "baseFats": 0.46
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Naranja con anacardos"
    }
  }
};

const dailyMenus = [
  {
    "name": "LIBRE 1",
    "targetMacros": {
      "calories": 1708,
      "protein": 141,
      "carbs": 100,
      "fats": 82
    },
    "baselineTotals": {
      "calories": 1707.9520000000002,
      "protein": 141.06378,
      "carbs": 99.9059,
      "fats": 81.90652
    },
    "desayuno": [
      "p0_m0"
    ],
    "comida": [
      "laia_potaje"
    ],
    "cena": [
      "p0_m2",
      "p0_m3"
    ],
    "extra": [
      "laia_whey",
      "p0_m5"
    ]
  },
  {
    "name": "ENTRENO",
    "targetMacros": {
      "calories": 2038,
      "protein": 120,
      "carbs": 166,
      "fats": 95
    },
    "baselineTotals": {
      "calories": 2038.0020000000002,
      "protein": 120.09578,
      "carbs": 166.1279,
      "fats": 94.70652000000001
    },
    "desayuno": [
      "p1_m0"
    ],
    "comida": [
      "laia_noquis"
    ],
    "cena": [
      "p1_m2",
      "p1_m3"
    ],
    "extra": [
      "laia_choc",
      "p1_m5"
    ]
  },
  {
    "name": "LIBRE 2",
    "targetMacros": {
      "calories": 1765,
      "protein": 131,
      "carbs": 91,
      "fats": 96
    },
    "baselineTotals": {
      "calories": 1765.25,
      "protein": 131.2,
      "carbs": 90.67999999999999,
      "fats": 95.775
    },
    "desayuno": [
      "p2_m0"
    ],
    "comida": [
      "p2_m2"
    ],
    "cena": [
      "p2_m3"
    ],
    "extra": [
      "laia_pudding"
    ]
  },
  {
    "name": "ENTRENO 2",
    "targetMacros": {
      "calories": 2015,
      "protein": 165,
      "carbs": 152,
      "fats": 77
    },
    "baselineTotals": {
      "calories": 2015.4520000000002,
      "protein": 164.92278000000002,
      "carbs": 151.54139999999998,
      "fats": 77.22652
    },
    "desayuno": [
      "p3_m0"
    ],
    "comida": [
      "p3_m1"
    ],
    "cena": [
      "p3_m2"
    ],
    "extra": [
      "laia_eggs"
    ]
  },
  {
    "name": "EXTRAS",
    "targetMacros": {
      "calories": 1900,
      "protein": 124,
      "carbs": 182,
      "fats": 73
    },
    "baselineTotals": {
      "calories": 1900.402,
      "protein": 124.27278,
      "carbs": 181.59639999999996,
      "fats": 72.55651999999999
    },
    "desayuno": [
      "p4_m0"
    ],
    "comida": [
      "p4_m1",
      "p4_m4"
    ],
    "cena": [
      "p4_m2"
    ],
    "extra": [
      "laia_naranja"
    ]
  }
];
