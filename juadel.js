// Titulo: Juan Carlos Delgado Pérez — 3 menús adaptados a hábitos y fotografías
// Objetivo: 1700–1800 kcal por menú. Pescado y legumbres prioritarios, poca carne, variedad entre menús. Sin olivas ni vinagrillos por preferencia; formulario declara no tener alergias.
// Pesos: pescado, pollo, arroz, patata y boniato en crudo; garbanzos ya cocidos y escurridos. Frutos secos pesados sin cáscara.
// Horarios de referencia: desayuno 06:30, comida 13:00, merienda preentreno y cena 21:00. En Menú 1, reservar el yogur griego de 150 g para antes del entreno; la fruta puede ir aparte. No se añaden ni cambian suplementos.

const foodDatabase = {
  "m1_huevos": {
    "name": "Huevo Duro Cocido",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68f27f5bfb2e440988a37788.png",
    "preparation": "Cocer the huevo en agua hirviendo durante 10-12 minutos. Pelar y servir.",
    "ingredients": [
      {
        "name": "Huevo Cocido",
        "quantity": "2",
        "unit": "ud",
        "baseCalories": 85.25,
        "baseProtein": 7.15,
        "baseCarbs": 0.6050000000000001,
        "baseFats": 6.05,
        "calories": 170.5,
        "protein": 14.3,
        "carbs": 1.2100000000000002,
        "fats": 12.1,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Huevo Duro Cocido"
    },
    "calories": 170.5,
    "protein": 14.3,
    "carbs": 1.2100000000000002,
    "fats": 12.1
  },
  "m1_batido": {
    "name": "Batido Whey de Proteínas",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f021af6c48d41b5a5c003.png",
    "preparation": "1. En un shaker, añadir la cantidad recomendada de proteína en polvo. 2. Añadir la cantidad de líquido deseada (unos 200-300 ml). 3. Cerrar bien el shaker. 4. Agitar enérgicamente durante unos 20-30 segundos hasta que el polvo esté completamente disuelto.",
    "ingredients": [
      {
        "name": "Proteína Whey en Polvo",
        "quantity": "30",
        "unit": "g",
        "baseCalories": 3.8,
        "baseProtein": 0.8,
        "baseCarbs": 0.05,
        "baseFats": 0.04,
        "calories": 114,
        "protein": 24,
        "carbs": 1.5,
        "fats": 1.2,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Agua",
        "quantity": "250",
        "unit": "ml",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "nutrientSource": "Agua potable, sin nutrientes energéticos"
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
  "m1_frutos_secos": {
    "name": "Frutos Secos (Mezcla)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68525c0b1d27cfeb580a55f7.png",
    "preparation": "Consumir directamente como un snack energético y nutritivo.",
    "ingredients": [
      {
        "name": "Mezcla de Anacardos, Almendras, Nueces y Pistachos",
        "quantity": "30",
        "unit": "g",
        "composition": [
          {
            "name": "Anacardos",
            "grams": 5
          },
          {
            "name": "Almendras",
            "grams": 5
          },
          {
            "name": "Nueces",
            "grams": 15
          },
          {
            "name": "Pistachos",
            "grams": 5
          }
        ],
        "nutrientSource": "Composición de la mezcla calculada con perfiles de GitHub y FEN; 30 g sin cáscara en total",
        "calories": 186.3,
        "baseCalories": 6.21,
        "protein": 5.109999999999999,
        "baseProtein": 0.1703333333333333,
        "carbs": 4.54,
        "baseCarbs": 0.15133333333333335,
        "fats": 17.160000000000004,
        "baseFats": 0.5720000000000002
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Frutos Secos (Mezcla)"
    },
    "calories": 186.3,
    "protein": 5.109999999999999,
    "carbs": 4.54,
    "fats": 17.160000000000004
  },
  "m1_potaje": {
    "name": "Potaje de Garbanzos con Espinacas y Bacalao",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6922cfb06984f10e4539887a.png",
    "preparation": "1. Sofreír cebolla y ajo. 2. Añadir espinacas y rehogar. 3. Añadir garbanzos y caldo (o agua). Cocer 10 min. 4. Añadir el bacalao desmigado y cocer 5 min más. 5. Servir con huevo duro picado.",
    "ingredients": [
      {
        "name": "Garbanzos Cocidos",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 1.3,
        "baseProtein": 0.08,
        "baseCarbs": 0.22,
        "baseFats": 0.005,
        "calories": 130,
        "protein": 8,
        "carbs": 22,
        "fats": 0.5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Bacalao Desalado",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0.87,
        "baseProtein": 0.2,
        "baseCarbs": 0,
        "baseFats": 0.008,
        "calories": 174,
        "protein": 40,
        "carbs": 0,
        "fats": 1.6,
        "nutrientSource": "Etiqueta Pescanova: https://www.hipercor.es/supermercado/B001018910502238-pescanova-porciones-de-bacalao-desalado-tradicional-estuche-400-g/"
      },
      {
        "name": "Espinacas",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.23,
        "baseProtein": 0.029,
        "baseCarbs": 0.014,
        "baseFats": 0.004,
        "calories": 23,
        "protein": 2.9000000000000004,
        "carbs": 1.4000000000000001,
        "fats": 0.4,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04,
        "calories": 50,
        "protein": 2.5,
        "carbs": 5,
        "fats": 2,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Ajo",
        "quantity": "3",
        "unit": "g",
        "baseCalories": 1.49,
        "baseProtein": 0.0636,
        "baseCarbs": 0.3306,
        "baseFats": 0.005,
        "calories": 4.47,
        "protein": 0.19080000000000003,
        "carbs": 0.9918,
        "fats": 0.015,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Huevo Cocido",
        "quantity": "1",
        "unit": "ud",
        "baseCalories": 85.25,
        "baseProtein": 7.15,
        "baseCarbs": 0.6050000000000001,
        "baseFats": 6.05,
        "calories": 85.25,
        "protein": 7.15,
        "carbs": 0.6050000000000001,
        "fats": 6.05,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Agua",
        "quantity": "100",
        "unit": "ml",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "nutrientSource": "Agua potable, sin nutrientes energéticos"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Potaje de Garbanzos con Espinacas y Bacalao"
    },
    "calories": 510.92,
    "protein": 60.7408,
    "carbs": 29.9968,
    "fats": 15.565
  },
  "m1_revuelto": {
    "name": "Revuelto de Huevos con Espárragos Trigueros",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f019a532eaa9f6977a78c.png",
    "preparation": "1. Lavar los espárragos trigueros y cortar la parte inferior más dura del tallo. Trocear los espárragos en trozos de unos 2-3 cm. 2. Batir los huevos en un bol con una pizca de sal y pimienta. 3. Calentar un poco de aceite de oliva en una sartén a fuego medio. Añadir los espárragos troceados y saltear durante 3-5 minutos, o hasta que estén tiernos pero aún crujientes. 4. Verter los huevos batidos sobre los espárragos en la sartén. 5. Remover suavemente con una espátula, mezclando los huevos con los espárragos, hasta que los huevos estén cuajados al gusto.",
    "ingredients": [
      {
        "name": "Espárragos Trigueros",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0.2,
        "baseProtein": 0.022000000000000002,
        "baseCarbs": 0.019,
        "baseFats": 0.001,
        "calories": 40,
        "protein": 4.4,
        "carbs": 3.8,
        "fats": 0.2,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Huevos",
        "quantity": "2",
        "unit": "ud",
        "baseCalories": 85.25,
        "baseProtein": 7.15,
        "baseCarbs": 0.6050000000000001,
        "baseFats": 6.05,
        "calories": 170.5,
        "protein": 14.3,
        "carbs": 1.2100000000000002,
        "fats": 12.1,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Sal",
        "quantity": "0.5",
        "unit": "g",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "nutrientSource": "Sal, sin nutrientes energéticos"
      },
      {
        "name": "Pimienta negra",
        "quantity": "0.5",
        "unit": "g",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395,
        "baseFats": 0.0326,
        "calories": 1.255,
        "protein": 0.05195,
        "carbs": 0.31975,
        "fats": 0.0163,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Revuelto de Huevos con Espárragos Trigueros"
    },
    "calories": 255.95499999999998,
    "protein": 18.751950000000004,
    "carbs": 5.32975,
    "fats": 17.3163
  },
  "m1_boniato": {
    "name": "Boniato asado con ensalada de tomate",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684efcd1f6c48df26aa5ba5b.png",
    "preparation": "1. Precalentar el horno a 200°C (390°F). Lavar bien el boniato, pincharlo varias veces con un tenedor para que no reviente durante la cocción. 2. Asar el boniato entero directamente sobre la rejilla del horno o en una bandeja durante 45-60 minutos, o hasta que esté tierno al pincharlo. 3. Mientras se asa el boniato, preparar la ensalada: lavar y cortar el tomate en dados pequeños. Picar la cebolla y el ajo muy finamente. 4. En un bol, mezclar el tomate, la cebolla y el ajo. Aliñar con aceite de oliva virgen extra, vinagre y sal al gusto. 5. Una vez el boniato esté asado y tierno, sacarlo del horno, dejarlo templar unos minutos, y luego abrirlo por la mitad a lo largo. Servirlo caliente o templado, acompañado de la ensalada de tomate.",
    "ingredients": [
      {
        "name": "Boniato",
        "quantity": "175",
        "unit": "g",
        "baseCalories": 0.86,
        "baseProtein": 0.016,
        "baseCarbs": 0.201,
        "baseFats": 0.001,
        "calories": 150.5,
        "protein": 2.8000000000000003,
        "carbs": 35.175000000000004,
        "fats": 0.17500000000000002,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Tomate",
        "quantity": "75",
        "unit": "g",
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002,
        "calories": 22.5,
        "protein": 1.5,
        "carbs": 3.75,
        "fats": 0.15,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Cebolla",
        "quantity": "25",
        "unit": "g",
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04,
        "calories": 25,
        "protein": 1.25,
        "carbs": 2.5,
        "fats": 1,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Ajo",
        "quantity": "3",
        "unit": "g",
        "baseCalories": 1.49,
        "baseProtein": 0.0636,
        "baseCarbs": 0.3306,
        "baseFats": 0.005,
        "calories": 4.47,
        "protein": 0.19080000000000003,
        "carbs": 0.9918,
        "fats": 0.015,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Vinagre de vino tinto",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 0.19,
        "baseProtein": 0.0004,
        "baseCarbs": 0.0027,
        "baseFats": 0,
        "calories": 0.95,
        "protein": 0.002,
        "carbs": 0.013500000000000002,
        "fats": 0,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Sal",
        "quantity": "0.5",
        "unit": "g",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "nutrientSource": "Sal, sin nutrientes energéticos"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Boniato asado con ensalada de tomate"
    },
    "calories": 247.62,
    "protein": 5.742800000000001,
    "carbs": 42.4303,
    "fats": 6.34
  },
  "m1_griego": {
    "name": "Yogur Griego Danone",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b519f7cab7f7a128c9b43c.png",
    "preparation": "Consumir directamente.",
    "ingredients": [
      {
        "name": "Yogur Griego Danone",
        "quantity": "150",
        "unit": "g",
        "baseCalories": 0.96,
        "baseProtein": 0.036,
        "baseCarbs": 0.046,
        "baseFats": 0.07,
        "calories": 144,
        "protein": 5.3999999999999995,
        "carbs": 6.8999999999999995,
        "fats": 10.500000000000002,
        "nutrientSource": "https://www.danone.es/producto/griego-natural-2/"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Yogur Griego Danone"
    },
    "calories": 144,
    "protein": 5.3999999999999995,
    "carbs": 6.8999999999999995,
    "fats": 10.500000000000002
  },
  "m1_fruta": {
    "name": "Fruta Densa (Plátano, Manzana, Pera)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe4bb91eb325b93d4a82.png",
    "preparation": "1. Seleccionar la fruta densa de preferencia. 2. Para plátanos: pelar la piel y consumir directamente. 3. Para manzanas o peras: lavar bien la fruta. Se puede consumir con piel o pelada.",
    "ingredients": [
      {
        "name": "Plátano",
        "quantity": "1",
        "unit": "ud",
        "baseCalories": 90,
        "baseProtein": 0.75,
        "baseCarbs": 22.5,
        "baseFats": 0.3,
        "calories": 90,
        "protein": 0.75,
        "carbs": 22.5,
        "fats": 0.3,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Fruta Densa (Plátano, Manzana, Pera)"
    },
    "calories": 90,
    "protein": 0.75,
    "carbs": 22.5,
    "fats": 0.3
  },
  "m2_tostada": {
    "name": "Tostada de Centeno con Huevo y Queso Cottage",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682ad5cf9b8ed31c657c80e8.png",
    "preparation": "1. Tostar el pan de centeno. 2. Cocinar los huevos al gusto (revueltos, pochados, a la plancha). 3. Untar el queso cottage sobre las tostadas. 4. Añadir el aguacate laminado (si se usa en la receta ajustada) y los huevos encima.",
    "ingredients": [
      {
        "name": "Tostada de Pan de Centeno",
        "quantity": "40",
        "unit": "g",
        "baseCalories": 2.7,
        "baseProtein": 0.09,
        "baseCarbs": 0.5,
        "baseFats": 0.03,
        "calories": 108,
        "protein": 3.5999999999999996,
        "carbs": 20,
        "fats": 1.2,
        "nutrientSource": "juadel.js: rebanada de 40 g"
      },
      {
        "name": "Huevo",
        "quantity": "2",
        "unit": "ud",
        "baseCalories": 85.25,
        "baseProtein": 7.15,
        "baseCarbs": 0.6050000000000001,
        "baseFats": 6.05,
        "calories": 170.5,
        "protein": 14.3,
        "carbs": 1.2100000000000002,
        "fats": 12.1,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Queso Cottage",
        "quantity": "125",
        "unit": "g",
        "baseCalories": 1,
        "baseProtein": 0.12,
        "baseCarbs": 0.04,
        "baseFats": 0.04,
        "calories": 125,
        "protein": 15,
        "carbs": 5,
        "fats": 5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Tostada de Centeno con Huevo y Queso Cottage"
    },
    "calories": 403.5,
    "protein": 32.9,
    "carbs": 26.21,
    "fats": 18.299999999999997
  },
  "m2_merluza": {
    "name": "Merluza a la Plancha",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b66b6dad027629d2f1e944.png",
    "preparation": "1. Sazonar los filetes o rodajas de merluza con sal, pimienta y opcionalmente un poco de ajo en polvo o perejil picado. 2. Calentar una plancha o sartén antiadherente a fuego medio-alto con un chorrito de aceite de oliva virgen extra. 3. Cuando el aceite esté caliente, colocar la merluza en la plancha. Cocinar durante unos 3-5 minutos por cada lado, dependiendo del grosor del pescado, hasta que esté opaca, bien cocida por dentro y se desmenuce fácilmente con un tenedor. 4. Servir inmediatamente, opcionalmente con un chorrito de zumo de limón fresco por encima.",
    "ingredients": [
      {
        "name": "Filete de Merluza",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0.8,
        "baseProtein": 0.149,
        "baseCarbs": 0,
        "baseFats": 0.023,
        "calories": 160,
        "protein": 29.799999999999997,
        "carbs": 0,
        "fats": 4.6,
        "nutrientSource": "https://dev.pescanova.es/tienda/pescados/merluza/filetes-de-merluza-400g/"
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Sal",
        "quantity": "0.5",
        "unit": "g",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "nutrientSource": "Sal, sin nutrientes energéticos"
      },
      {
        "name": "Pimienta negra",
        "quantity": "0.5",
        "unit": "g",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395,
        "baseFats": 0.0326,
        "calories": 1.255,
        "protein": 0.05195,
        "carbs": 0.31975,
        "fats": 0.0163,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Merluza a la Plancha"
    },
    "calories": 205.45499999999998,
    "protein": 29.85195,
    "carbs": 0.31975,
    "fats": 9.616299999999999
  },
  "m2_verdura": {
    "name": "Calabacín con Cebolla a la Plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afc8e9b8ed35d8e7cbb0e.png",
    "preparation": "1. Lavar el calabacín y cortarlo en rodajas de aproximadamente 0.5 a 1 cm de grosor. Pelar y cortar la cebolla en juliana o rodajas. 2. Calentar una plancha o sartén grande con un chorrito de aceite de oliva a fuego medio-alto. 3. Colocar las rodajas de calabacín y la cebolla sobre la plancha caliente. Cocinar durante 3-5 minutos por cada lado, o hasta que estén tiernos y presenten marcas doradas de la plancha. 4. Sazonar con sal, pimienta y opcionalmente un poco de ajo en polvo u orégano durante la cocción o al final.",
    "ingredients": [
      {
        "name": "Calabacín",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0.17,
        "baseProtein": 0.012,
        "baseCarbs": 0.021,
        "baseFats": 0.003,
        "calories": 34,
        "protein": 2.4,
        "carbs": 4.2,
        "fats": 0.6,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04,
        "calories": 50,
        "protein": 2.5,
        "carbs": 5,
        "fats": 2,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Sal",
        "quantity": "0.5",
        "unit": "g",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "nutrientSource": "Sal, sin nutrientes energéticos"
      },
      {
        "name": "Pimienta negra",
        "quantity": "0.5",
        "unit": "g",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395,
        "baseFats": 0.0326,
        "calories": 1.255,
        "protein": 0.05195,
        "carbs": 0.31975,
        "fats": 0.0163,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Calabacín con Cebolla a la Plancha"
    },
    "calories": 129.45499999999998,
    "protein": 4.95195,
    "carbs": 9.519749999999998,
    "fats": 7.6163
  },
  "m2_arroz": {
    "name": "Arroz Hervido",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69fee8aca3dd25aa2ac2626b.png",
    "preparation": "1. Cocer el arroz en agua con sal según las instrucciones del paquete hasta que esté en su punto. 2. Escurrir bien y servir.",
    "ingredients": [
      {
        "name": "Arroz",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 3.6,
        "baseProtein": 0.07,
        "baseCarbs": 0.8,
        "baseFats": 0.01,
        "calories": 180,
        "protein": 3.5000000000000004,
        "carbs": 40,
        "fats": 0.5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Sal",
        "quantity": "0.5",
        "unit": "g",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "nutrientSource": "Sal, sin nutrientes energéticos"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Arroz Hervido"
    },
    "calories": 180,
    "protein": 3.5000000000000004,
    "carbs": 40,
    "fats": 0.5
  },
  "m2_salmon": {
    "name": "Wok de Verduras con Salmón",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afda0b91eb330dd3d49b2.png",
    "preparation": "1. Cortar el salmón en dados de tamaño mediano. Picar el tomate, pimiento rojo, pimiento verde y cebolla en trozos adecuados para wok (ej. juliana gruesa o dados). 2. Calentar un wok o sartén grande con un poco de aceite a fuego alto. Saltear el salmón unos 2-3 minutos hasta que esté dorado por fuera pero ligeramente crudo por dentro. Retirar y reservar. 3. Añadir las verduras más duras (cebolla, pimientos) al wok y saltear durante 3-4 minutos. Luego añadir el tomate y saltear 1-2 minutos más. 4. Incorporar el salmón de nuevo al wok. Añadir salsa de soja (baja en sodio preferiblemente) y un toque de jengibre rallado o ajo picado (opcional). Mezclar bien y cocinar por 1-2 minutos más hasta que el salmón esté cocido y todo bien caliente. Servir inmediatamente, opcionalmente sobre una base de arroz o noodles.",
    "ingredients": [
      {
        "name": "Tomate",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002,
        "calories": 30,
        "protein": 2,
        "carbs": 5,
        "fats": 0.2,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.31,
        "baseProtein": 0.01,
        "baseCarbs": 0.042,
        "baseFats": 0.003,
        "calories": 31,
        "protein": 1,
        "carbs": 4.2,
        "fats": 0.3,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Pimiento Verde",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002,
        "calories": 30,
        "protein": 2,
        "carbs": 5,
        "fats": 0.2,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04,
        "calories": 50,
        "protein": 2.5,
        "carbs": 5,
        "fats": 2,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Lomo de Salmón",
        "quantity": "125",
        "unit": "g",
        "baseCalories": 2.2,
        "baseProtein": 0.22,
        "baseCarbs": 0,
        "baseFats": 0.14,
        "calories": 275,
        "protein": 27.5,
        "carbs": 0,
        "fats": 17.5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Salsa de Soja",
        "quantity": "10",
        "unit": "ml",
        "baseCalories": 0.89,
        "baseProtein": 0.097,
        "baseCarbs": 0.064,
        "baseFats": 0,
        "calories": 8.9,
        "protein": 0.97,
        "carbs": 0.64,
        "fats": 0,
        "nutrientSource": "https://www.kikkoman.es/productos/detail/kikkoman-salsa-de-soja-con-menos-sal-naturalmente-fermentada · valores por 100 ml"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Wok de Verduras con Salmón"
    },
    "calories": 469.09999999999997,
    "protein": 35.97,
    "carbs": 19.84,
    "fats": 25.2
  },
  "m2_bol": {
    "name": "Bol crujiente de yogur proteico, whey y manzana",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/sin-cocina/bol-yogur-proteico-manzana.jpg",
    "preparation": "Mezclar el yogur con la whey y añadir los cereales y la manzana en dados. Se prepara en 3 minutos, sin cocinar.",
    "ingredients": [
      {
        "name": "Yogur proteico natural",
        "quantity": "150",
        "unit": "g",
        "baseCalories": 0.6,
        "baseProtein": 0.1,
        "baseCarbs": 0.04,
        "baseFats": 0.005,
        "calories": 90,
        "protein": 15,
        "carbs": 6,
        "fats": 0.75,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Proteína whey",
        "quantity": "15",
        "unit": "g",
        "baseCalories": 3.8,
        "baseProtein": 0.8,
        "baseCarbs": 0.05,
        "baseFats": 0.04,
        "calories": 57,
        "protein": 12,
        "carbs": 0.75,
        "fats": 0.6,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Cereales integrales altos en proteína listos para comer",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 3.6,
        "baseProtein": 0.2,
        "baseCarbs": 0.55,
        "baseFats": 0.06,
        "calories": 180,
        "protein": 10,
        "carbs": 27.500000000000004,
        "fats": 3,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Manzana",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.52,
        "baseProtein": 0.003,
        "baseCarbs": 0.138,
        "baseFats": 0.002,
        "calories": 52,
        "protein": 0.3,
        "carbs": 13.8,
        "fats": 0.2,
        "nutrientSource": "ivandt.js · Manzana Asada"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Bol crujiente de yogur proteico, whey y manzana"
    },
    "calories": 379,
    "protein": 37.3,
    "carbs": 48.05,
    "fats": 4.55
  },
  "m3_batido": {
    "name": "Queso Fresco Batido con Frutos Rojos y Miel",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6879302d02da47667d446b43.png",
    "preparation": "1. En un bol, verter el queso fresco. 2. Añadir los frutos rojos frescos o descongelados. 3. Echar la cantidad de miel acordada por encima.",
    "ingredients": [
      {
        "name": "Queso Fresco Batido",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0.56,
        "baseProtein": 0.096,
        "baseCarbs": 0.04,
        "baseFats": 0.004,
        "calories": 112.00000000000001,
        "protein": 19.2,
        "carbs": 8,
        "fats": 0.8,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Frutos Rojos",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.5,
        "baseProtein": 0.01,
        "baseCarbs": 0.12,
        "baseFats": 0.005,
        "calories": 50,
        "protein": 1,
        "carbs": 12,
        "fats": 0.5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Miel Cruda",
        "quantity": "15",
        "unit": "g",
        "baseCalories": 3.04,
        "baseProtein": 0.003,
        "baseCarbs": 0.8200000000000001,
        "baseFats": 0,
        "calories": 45.6,
        "protein": 0.045,
        "carbs": 12.3,
        "fats": 0,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Queso Fresco Batido con Frutos Rojos y Miel"
    },
    "calories": 207.6,
    "protein": 20.245,
    "carbs": 32.3,
    "fats": 1.3
  },
  "m3_tortitas": {
    "name": "Tortitas de Legumbres (Mercadona)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682affdd9b8ed3082d7cbefc.png",
    "preparation": "1. Abrir el paquete de tortitas de legumbres. 2. Consumir directamente como snack crujiente. Son ideales para picar entre horas.",
    "ingredients": [
      {
        "name": "Tortitas de Legumbres",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 3.8,
        "baseProtein": 0.2,
        "baseCarbs": 0.55,
        "baseFats": 0.1,
        "calories": 190,
        "protein": 10,
        "carbs": 27.500000000000004,
        "fats": 5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Tortitas de Legumbres (Mercadona)"
    },
    "calories": 190,
    "protein": 10,
    "carbs": 27.500000000000004,
    "fats": 5
  },
  "m3_pollo": {
    "name": "Patata con brócoli y pollo asado",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687de454838c601605b6e271.png",
    "preparation": "1. Cocer la patata y el brócoli al vapor o en agua hirviendo hasta que estén tiernos. 2. Cocinar la pechuga de pollo a la plancha o asada al horno, sazonada al gusto. 3. Servir la patata y el brócoli como base y colocar el pollo troceado por encima. Aliñar con aceite de oliva y especias si se desea.",
    "ingredients": [
      {
        "name": "Patata",
        "quantity": "250",
        "unit": "g",
        "baseCalories": 0.9,
        "baseProtein": 0.02,
        "baseCarbs": 0.2,
        "baseFats": 0.001,
        "calories": 225,
        "protein": 5,
        "carbs": 50,
        "fats": 0.25,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Brócoli",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0.34,
        "baseProtein": 0.028,
        "baseCarbs": 0.04,
        "baseFats": 0.004,
        "calories": 68,
        "protein": 5.6000000000000005,
        "carbs": 8,
        "fats": 0.8,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Pechuga de Pollo",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 1.1,
        "baseProtein": 0.23,
        "baseCarbs": 0,
        "baseFats": 0.015,
        "calories": 220.00000000000003,
        "protein": 46,
        "carbs": 0,
        "fats": 3,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "calories": 88.4,
        "protein": 0,
        "carbs": 0,
        "fats": 10,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Patata con brócoli y pollo asado"
    },
    "calories": 601.4,
    "protein": 56.6,
    "carbs": 58,
    "fats": 14.05
  },
  "m3_revuelto": {
    "name": "Revuelto de espinacas y champiñones con queso feta",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cfe059b0c6721a19b02e4.png",
    "preparation": "1. Saltear los champiñones y las espinacas en una sartén. 2. Batir los huevos y verterlos en la sartén. 3. Remover hasta que los huevos estén casi cuajados. 4. Añadir el queso feta desmenuzado y mezclar.",
    "ingredients": [
      {
        "name": "Espinacas",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.23,
        "baseProtein": 0.029,
        "baseCarbs": 0.014,
        "baseFats": 0.004,
        "calories": 23,
        "protein": 2.9000000000000004,
        "carbs": 1.4000000000000001,
        "fats": 0.4,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Champiñones",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.22,
        "baseProtein": 0.03,
        "baseCarbs": 0.03,
        "baseFats": 0.003,
        "calories": 22,
        "protein": 3,
        "carbs": 3,
        "fats": 0.3,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Queso Feta",
        "quantity": "60",
        "unit": "g",
        "baseCalories": 2.64,
        "baseProtein": 0.14,
        "baseCarbs": 0.04,
        "baseFats": 0.21,
        "calories": 158.4,
        "protein": 8.4,
        "carbs": 2.4,
        "fats": 12.6,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Huevos",
        "quantity": "3",
        "unit": "ud",
        "baseCalories": 85.25,
        "baseProtein": 7.15,
        "baseCarbs": 0.6050000000000001,
        "baseFats": 6.05,
        "calories": 255.75,
        "protein": 21.450000000000003,
        "carbs": 1.8150000000000004,
        "fats": 18.15,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Revuelto de espinacas y champiñones con queso feta"
    },
    "calories": 503.34999999999997,
    "protein": 35.75,
    "carbs": 8.615000000000002,
    "fats": 36.449999999999996
  },
  "m3_citrico": {
    "name": "Fruta Cítrica (Mandarina, Kiwi, Naranja...)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afd3d0ed506305442ffe4.png",
    "preparation": "1. Seleccionar la fruta cítrica de preferencia. 2. Lavar bien la fruta bajo el grifo. 3. Para mandarinas y naranjas: pelar la piel con las manos. 4. Para kiwis: cortar por la mitad y comer la pulpa con una cucharita.",
    "ingredients": [
      {
        "name": "Naranja",
        "quantity": "150",
        "unit": "g",
        "baseCalories": 0.47,
        "baseProtein": 0.009,
        "baseCarbs": 0.09,
        "baseFats": 0.001,
        "calories": 70.5,
        "protein": 1.3499999999999999,
        "carbs": 13.5,
        "fats": 0.15,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Fruta Cítrica (Mandarina, Kiwi, Naranja...)"
    },
    "calories": 70.5,
    "protein": 1.3499999999999999,
    "carbs": 13.5,
    "fats": 0.15
  },
  "m3_chocolate": {
    "name": "Onza de Chocolate 85%",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b51011eba487f7273f1096.png",
    "preparation": "Consumir directamente.",
    "ingredients": [
      {
        "name": "Chocolate 85%",
        "quantity": "30",
        "unit": "g",
        "baseCalories": 5.5,
        "baseProtein": 0.06,
        "baseCarbs": 0.3,
        "baseFats": 0.4,
        "calories": 165,
        "protein": 1.7999999999999998,
        "carbs": 9,
        "fats": 12,
        "nutrientSource": "GitHub: juadel / ivandt / framoh, lectura 30-11-2026"
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Onza de Chocolate 85%"
    },
    "calories": 165,
    "protein": 1.7999999999999998,
    "carbs": 9,
    "fats": 12
  }
};

const dailyMenus = [
  {
    "name": "Menú 1",
    "desayuno": [
      "m1_huevos",
      "m1_batido",
      "m1_frutos_secos"
    ],
    "comida": [
      "m1_potaje"
    ],
    "cena": [
      "m1_revuelto",
      "m1_boniato"
    ],
    "extra": [
      "m1_griego",
      "m1_fruta"
    ],
    "baselineTotals": {
      "calories": 1719.295,
      "protein": 134.79555000000002,
      "carbs": 114.40685,
      "fats": 80.48129999999999
    },
    "targetMacros": {
      "calories": 1720,
      "protein": 135,
      "carbs": 114,
      "fats": 80
    }
  },
  {
    "name": "Menú 2",
    "desayuno": [
      "m2_tostada"
    ],
    "comida": [
      "m2_merluza",
      "m2_verdura",
      "m2_arroz"
    ],
    "cena": [
      "m2_salmon"
    ],
    "extra": [
      "m2_bol"
    ],
    "baselineTotals": {
      "calories": 1766.5099999999998,
      "protein": 144.4739,
      "carbs": 143.9395,
      "fats": 65.78259999999999
    },
    "targetMacros": {
      "calories": 1770,
      "protein": 144,
      "carbs": 144,
      "fats": 66
    }
  },
  {
    "name": "Menú 3",
    "desayuno": [
      "m3_batido",
      "m3_tortitas"
    ],
    "comida": [
      "m3_pollo"
    ],
    "cena": [
      "m3_revuelto"
    ],
    "extra": [
      "m3_citrico",
      "m3_chocolate"
    ],
    "baselineTotals": {
      "calories": 1737.85,
      "protein": 125.74499999999999,
      "carbs": 148.915,
      "fats": 68.94999999999999
    },
    "targetMacros": {
      "calories": 1740,
      "protein": 126,
      "carbs": 149,
      "fats": 69
    }
  }
];
