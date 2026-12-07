// Titulo: Marc Barbens — tres opciones sencillas
// Objetivos por opción: aproximadamente 1750 kcal; proteína 150–170 g; CH máximo 150 g.
// Cuatro tomas: desayuno, comida, cena y snacks. Los extras pueden repartirse como postre de comida y/o cena; no son una toma adicional obligatoria.
// Preferencias verificadas 07/12/2026: plancha, vapor y platos sencillos; evitar vísceras. Sin alergias alimentarias declaradas.
// Pesos en crudo/seco y parte comestible; garbanzos y conservas cocidos/escurridos; lácteos listos para consumir; huevos por unidad (~60 g comestibles).
// Recetas: DATABASE / NUTR_DATA; nombre, imagen y preparación canónicos. Mantener todos los ingredientes incluidos aceites y salsas.
// Valores aproximados de CoFID 2021, USDA SR28 y perfiles del catálogo en planes GitHub leídos hoy; pueden variar según marca.
const foodDatabase = {
  "o1_des": {
    "name": "Tostada de Centeno con Huevo y Queso Cottage",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682ad5cf9b8ed31c657c80e8.png",
    "preparation": "1. Tostar el pan de centeno. 2. Cocinar los huevos al gusto (revueltos, pochados, a la plancha). 3. Untar el queso cottage sobre las tostadas. 4. Añadir el aguacate laminado (si se usa en la receta ajustada) y los huevos encima.",
    "ingredients": [
      {
        "name": "Tostada de Pan de Centeno",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 2.7,
        "baseProtein": 0.09,
        "baseCarbs": 0.5,
        "baseFats": 0.03,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 135.0,
        "protein": 4.5,
        "carbs": 25.0,
        "fats": 1.5
      },
      {
        "name": "Huevo",
        "quantity": "2",
        "unit": "ud",
        "baseCalories": 78.6,
        "baseProtein": 7.56,
        "baseCarbs": 0.0,
        "baseFats": 5.3999999999999995,
        "nutrientSource": "CoFID 2021 12-937 · Eggs, chicken, whole, raw",
        "weighing": "crudo, parte comestible",
        "gramsPerUnit": 60,
        "calories": 157.2,
        "protein": 15.12,
        "carbs": 0.0,
        "fats": 10.799999999999999
      },
      {
        "name": "Queso Cottage",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0.68,
        "baseProtein": 0.106,
        "baseCarbs": 0.033,
        "baseFats": 0.015,
        "nutrientSource": "CoFID 2021 12-550 · Cheese, cottage, plain, reduced fat",
        "weighing": "crudo, parte comestible",
        "calories": 136.0,
        "protein": 21.2,
        "carbs": 6.6000000000000005,
        "fats": 3.0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 36,
      "name": "Tostada de Centeno con Huevo y Queso Cottage"
    },
    "calories": 428.2,
    "protein": 40.82,
    "carbs": 31.6,
    "fats": 15.299999999999999
  },
  "o1_com": {
    "name": "Pollo al limón con espárragos y espinacas",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/pollo-limon-esparragos.jpg",
    "preparation": "1. Cocinar el pollo a la plancha con parte del aceite. 2. Saltear los espárragos y las espinacas con el resto. 3. Añadir el zumo de limón al pollo y servir.",
    "ingredients": [
      {
        "name": "Pechuga de Pollo",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 1.06,
        "baseProtein": 0.24,
        "baseCarbs": 0.0,
        "baseFats": 0.011000000000000001,
        "nutrientSource": "CoFID 2021 18-290 · Chicken, light meat, raw",
        "weighing": "crudo, parte comestible",
        "calories": 212.0,
        "protein": 48.0,
        "carbs": 0.0,
        "fats": 2.2
      },
      {
        "name": "Espárragos verdes",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.25,
        "baseProtein": 0.028999999999999998,
        "baseCarbs": 0.02,
        "baseFats": 0.006,
        "nutrientSource": "CoFID 2021 13-157 · Asparagus, raw",
        "weighing": "crudo, parte comestible",
        "calories": 25.0,
        "protein": 2.9,
        "carbs": 2.0,
        "fats": 0.6
      },
      {
        "name": "Espinacas",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.16,
        "baseProtein": 0.026000000000000002,
        "baseCarbs": 0.002,
        "baseFats": 0.006,
        "nutrientSource": "CoFID 2021 13-521 · Spinach, baby, raw",
        "weighing": "crudo, parte comestible",
        "calories": 16.0,
        "protein": 2.6,
        "carbs": 0.2,
        "fats": 0.6
      },
      {
        "name": "Zumo de limón",
        "quantity": "20",
        "unit": "g",
        "baseCalories": 0.07,
        "baseProtein": 0.003,
        "baseCarbs": 0.016,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 14-277 · Lemon juice, fresh",
        "weighing": "crudo, parte comestible",
        "calories": 1.4000000000000001,
        "protein": 0.06,
        "carbs": 0.32,
        "fats": 0.0
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutrientSource": "CoFID 2021 17-038 · aceite de oliva",
        "calories": 89.9,
        "protein": 0,
        "carbs": 0,
        "fats": 9.99
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 13,
      "name": "Pollo al limón con espárragos y espinacas"
    },
    "calories": 344.3,
    "protein": 53.56,
    "carbs": 2.52,
    "fats": 13.39
  },
  "o1_arroz": {
    "name": "Arroz Hervido",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69fee8aca3dd25aa2ac2626b.png",
    "preparation": "1. Cocer el arroz en agua con sal según las instrucciones del paquete hasta que esté en su punto. 2. Escurrir bien y servir.",
    "ingredients": [
      {
        "name": "Arroz",
        "quantity": "75",
        "unit": "g",
        "baseCalories": 3.5500000000000003,
        "baseProtein": 0.067,
        "baseCarbs": 0.851,
        "baseFats": 0.01,
        "nutrientSource": "CoFID 2021 11-861 · Rice, white, long grain, raw",
        "weighing": "crudo, parte comestible",
        "calories": 266.25,
        "protein": 5.025,
        "carbs": 63.824999999999996,
        "fats": 0.75
      },
      {
        "name": "Agua",
        "quantity": "200",
        "unit": "ml",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0
      },
      {
        "name": "Sal",
        "quantity": "0.3",
        "unit": "g",
        "baseCalories": 0.0,
        "baseProtein": 0.0,
        "baseCarbs": 0.0,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 17-367 · Salt",
        "weighing": "crudo, parte comestible",
        "calories": 0.0,
        "protein": 0.0,
        "carbs": 0.0,
        "fats": 0.0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 173,
      "name": "Arroz Hervido"
    },
    "calories": 266.25,
    "protein": 5.025,
    "carbs": 63.824999999999996,
    "fats": 0.75
  },
  "o1_merluza": {
    "name": "Merluza a la Plancha",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b66b6dad027629d2f1e944.png",
    "preparation": "1. Sazonar los filetes o rodajas de merluza con sal, pimienta y opcionalmente un poco de ajo en polvo o perejil picado. 2. Calentar una plancha o sartén antiadherente a fuego medio-alto con un chorrito de aceite de oliva virgen extra. 3. Cuando el aceite esté caliente, colocar la merluza en la plancha. Cocinar durante unos 3-5 minutos por cada lado, dependiendo del grosor del pescado, hasta que esté opaca, bien cocida por dentro y se desmenuce fácilmente con un tenedor. 4. Servir inmediatamente, opcionalmente con un chorrito de zumo de limón fresco por encima.",
    "ingredients": [
      {
        "name": "Filete de Merluza",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0.92,
        "baseProtein": 0.18,
        "baseCarbs": 0.0,
        "baseFats": 0.022000000000000002,
        "nutrientSource": "CoFID 2021 16-070 · Hake, flesh only, raw",
        "weighing": "crudo, parte comestible",
        "calories": 184.0,
        "protein": 36.0,
        "carbs": 0.0,
        "fats": 4.4
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutrientSource": "CoFID 2021 17-038 · aceite de oliva",
        "calories": 44.95,
        "protein": 0,
        "carbs": 0,
        "fats": 4.995
      },
      {
        "name": "Sal",
        "quantity": "0.3",
        "unit": "g",
        "baseCalories": 0.0,
        "baseProtein": 0.0,
        "baseCarbs": 0.0,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 17-367 · Salt",
        "weighing": "crudo, parte comestible",
        "calories": 0.0,
        "protein": 0.0,
        "carbs": 0.0,
        "fats": 0.0
      },
      {
        "name": "Pimienta negra",
        "quantity": "0.2",
        "unit": "g",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395,
        "baseFats": 0.0326,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 0.502,
        "protein": 0.020780000000000003,
        "carbs": 0.12789999999999999,
        "fats": 0.00652
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 110,
      "name": "Merluza a la Plancha"
    },
    "calories": 229.452,
    "protein": 36.02078,
    "carbs": 0.12789999999999999,
    "fats": 9.40152
  },
  "o1_ens": {
    "name": "Ensalada de Tomate, Ajo y Cebolla",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe199b8ed3c4d37cbd18.png",
    "preparation": "1. Lavar bien los tomates y cortarlos en rodajas, gajos o dados, según preferencia. 2. Pelar y picar la cebolla en juliana fina. Para suavizar su sabor, se puede dejar en remojo en agua fría con un poco de vinagre durante 10 minutos y luego escurrir. 3. Pelar y picar el ajo muy finamente, o machacarlo en un mortero. 4. En un bol o fuente, combinar el tomate, la cebolla y el ajo. 5. Aliñar generosamente con aceite de oliva virgen extra de buena calidad, un poco de vinagre (opcional, preferiblemente de Jerez o manzana) y sal. Mezclar bien y dejar reposar unos minutos antes de servir para que se integren los sabores.",
    "ingredients": [
      {
        "name": "Tomate",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0.14,
        "baseProtein": 0.005,
        "baseCarbs": 0.03,
        "baseFats": 0.001,
        "nutrientSource": "CoFID 2021 13-517 · Tomatoes, standard, raw",
        "weighing": "crudo, parte comestible",
        "calories": 28.000000000000004,
        "protein": 1.0,
        "carbs": 6.0,
        "fats": 0.2
      },
      {
        "name": "Ajo",
        "quantity": "3",
        "unit": "g",
        "baseCalories": 0.98,
        "baseProtein": 0.079,
        "baseCarbs": 0.163,
        "baseFats": 0.006,
        "nutrientSource": "CoFID 2021 13-244 · Garlic, raw",
        "weighing": "crudo, parte comestible",
        "calories": 2.94,
        "protein": 0.237,
        "carbs": 0.489,
        "fats": 0.018000000000000002
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 0.35000000000000003,
        "baseProtein": 0.01,
        "baseCarbs": 0.08,
        "baseFats": 0.001,
        "nutrientSource": "CoFID 2021 13-499 · Onions, raw",
        "weighing": "crudo, parte comestible",
        "calories": 17.5,
        "protein": 0.5,
        "carbs": 4.0,
        "fats": 0.05
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutrientSource": "CoFID 2021 17-038 · aceite de oliva",
        "calories": 89.9,
        "protein": 0,
        "carbs": 0,
        "fats": 9.99
      },
      {
        "name": "Vinagre",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 0.22,
        "baseProtein": 0.004,
        "baseCarbs": 0.006,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 17-339 · Vinegar",
        "weighing": "crudo, parte comestible",
        "calories": 1.1,
        "protein": 0.02,
        "carbs": 0.03,
        "fats": 0.0
      },
      {
        "name": "Sal",
        "quantity": "0.3",
        "unit": "g",
        "baseCalories": 0.0,
        "baseProtein": 0.0,
        "baseCarbs": 0.0,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 17-367 · Salt",
        "weighing": "crudo, parte comestible",
        "calories": 0.0,
        "protein": 0.0,
        "carbs": 0.0,
        "fats": 0.0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 95,
      "name": "Ensalada de Tomate, Ajo y Cebolla"
    },
    "calories": 139.44,
    "protein": 1.757,
    "carbs": 10.519,
    "fats": 10.258000000000001
  },
  "o1_postre": {
    "name": "Yogur Protéico con Frutos Rojos y Secos",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afea2b91eb35e413d4ab6.png",
    "preparation": "1. En un bol, verter el yogur proteico. 2. Añadir los frutos rojos frescos o descongelados. 3. Espolvorear con los frutos secos troceados por encima.",
    "ingredients": [
      {
        "name": "Yogur Protéico",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0.62,
        "baseProtein": 0.105,
        "baseCarbs": 0.04,
        "baseFats": 0.003,
        "nutrientSource": "GitHub dec7-javfar-diet.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 124.0,
        "protein": 21.0,
        "carbs": 8.0,
        "fats": 0.6
      },
      {
        "name": "Frutos Rojos",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.4,
        "baseProtein": 0.009000000000000001,
        "baseCarbs": 0.091,
        "baseFats": 0.002,
        "nutrientSource": "CoFID 2021 14-325 · Blueberries",
        "weighing": "crudo, parte comestible",
        "selectedFood": "Arándanos",
        "calories": 40.0,
        "protein": 0.9000000000000001,
        "carbs": 9.1,
        "fats": 0.2
      },
      {
        "name": "Frutos Secos",
        "quantity": "30",
        "unit": "g",
        "baseCalories": 5.54,
        "baseProtein": 0.212,
        "baseCarbs": 0.053,
        "baseFats": 0.499,
        "nutrientSource": "CoFID 2021 14-896 · Almonds, whole kernels",
        "weighing": "crudo, parte comestible",
        "selectedFood": "Almendras naturales sin sal",
        "calories": 166.2,
        "protein": 6.359999999999999,
        "carbs": 1.5899999999999999,
        "fats": 14.97
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 128,
      "name": "Yogur Protéico con Frutos Rojos y Secos"
    },
    "calories": 330.2,
    "protein": 28.259999999999998,
    "carbs": 18.689999999999998,
    "fats": 15.770000000000001
  },
  "o2_des": {
    "name": "Revuelto de espinacas y champiñones con queso feta",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cfe059b0c6721a19b02e4.png",
    "preparation": "1. Saltear los champiñones y las espinacas en una sartén. 2. Batir los huevos y verterlos en la sartén. 3. Remover hasta que los huevos estén casi cuajados. 4. Añadir el queso feta desmenuzado y mezclar.",
    "ingredients": [
      {
        "name": "Espinacas",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.16,
        "baseProtein": 0.026000000000000002,
        "baseCarbs": 0.002,
        "baseFats": 0.006,
        "nutrientSource": "CoFID 2021 13-521 · Spinach, baby, raw",
        "weighing": "crudo, parte comestible",
        "calories": 16.0,
        "protein": 2.6,
        "carbs": 0.2,
        "fats": 0.6
      },
      {
        "name": "Champiñones",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.07,
        "baseProtein": 0.01,
        "baseCarbs": 0.003,
        "baseFats": 0.002,
        "nutrientSource": "CoFID 2021 13-505 · Mushrooms, white, raw",
        "weighing": "crudo, parte comestible",
        "calories": 7.000000000000001,
        "protein": 1.0,
        "carbs": 0.3,
        "fats": 0.2
      },
      {
        "name": "Queso Feta",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 2.5,
        "baseProtein": 0.156,
        "baseCarbs": 0.015,
        "baseFats": 0.20199999999999999,
        "nutrientSource": "CoFID 2021 12-525 · Cheese, Feta",
        "weighing": "crudo, parte comestible",
        "calories": 125.0,
        "protein": 7.8,
        "carbs": 0.75,
        "fats": 10.1
      },
      {
        "name": "Huevos",
        "quantity": "2",
        "unit": "ud",
        "baseCalories": 78.6,
        "baseProtein": 7.56,
        "baseCarbs": 0.0,
        "baseFats": 5.3999999999999995,
        "nutrientSource": "CoFID 2021 12-937 · Eggs, chicken, whole, raw",
        "weighing": "crudo, parte comestible",
        "gramsPerUnit": 60,
        "calories": 157.2,
        "protein": 15.12,
        "carbs": 0.0,
        "fats": 10.799999999999999
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 47,
      "name": "Revuelto de espinacas y champiñones con queso feta"
    },
    "calories": 305.2,
    "protein": 26.52,
    "carbs": 1.25,
    "fats": 21.7
  },
  "o2_ens": {
    "name": "Ensalada de garbanzos con verduras y queso",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68ff252d3f16b5241c27c1e4.png",
    "preparation": "1. Enjuagar los garbanzos y escurrirlos. 2. Picar el aguacate, pepino y tomates cherry. 3. Mezclar todos los ingredientes en un bol con las espinacas. 4. Cortar el queso de Burgos en dados y añadirlo a la ensalada. 5. Aliñar al gusto con aceite de oliva, vinagre y sal.",
    "ingredients": [
      {
        "name": "Garbanzos en Conserva",
        "quantity": "250",
        "unit": "g",
        "baseCalories": 1.29,
        "baseProtein": 0.084,
        "baseCarbs": 0.18300000000000002,
        "baseFats": 0.03,
        "nutrientSource": "CoFID 2021 13-670 · Beans, chick peas, canned, re-heated, drained",
        "weighing": "crudo, parte comestible",
        "calories": 322.5,
        "protein": 21.0,
        "carbs": 45.75000000000001,
        "fats": 7.5
      },
      {
        "name": "Aguacate",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 1.71,
        "baseProtein": 0.018000000000000002,
        "baseCarbs": 0.018,
        "baseFats": 0.174,
        "nutrientSource": "CoFID 2021 14-386 · Avocado, Hass, flesh only",
        "weighing": "crudo, parte comestible",
        "calories": 171.0,
        "protein": 1.8000000000000003,
        "carbs": 1.7999999999999998,
        "fats": 17.4
      },
      {
        "name": "Pepino",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.14,
        "baseProtein": 0.01,
        "baseCarbs": 0.012,
        "baseFats": 0.006,
        "nutrientSource": "CoFID 2021 13-523 · Cucumber, raw, flesh and skin",
        "weighing": "crudo, parte comestible",
        "calories": 14.000000000000002,
        "protein": 1.0,
        "carbs": 1.2,
        "fats": 0.6
      },
      {
        "name": "Tomates Cherry",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.22,
        "baseProtein": 0.011000000000000001,
        "baseCarbs": 0.036000000000000004,
        "baseFats": 0.005,
        "nutrientSource": "CoFID 2021 13-519 · Tomatoes, cherry, raw",
        "weighing": "crudo, parte comestible",
        "calories": 22.0,
        "protein": 1.1,
        "carbs": 3.6000000000000005,
        "fats": 0.5
      },
      {
        "name": "Espinacas",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 0.16,
        "baseProtein": 0.026000000000000002,
        "baseCarbs": 0.002,
        "baseFats": 0.006,
        "nutrientSource": "CoFID 2021 13-521 · Spinach, baby, raw",
        "weighing": "crudo, parte comestible",
        "calories": 8.0,
        "protein": 1.3,
        "carbs": 0.1,
        "fats": 0.3
      },
      {
        "name": "Queso de Burgos 0%",
        "quantity": "125",
        "unit": "g",
        "baseCalories": 0.5,
        "baseProtein": 0.1,
        "baseCarbs": 0.04,
        "baseFats": 0,
        "nutrientSource": "GitHub dec7-jesusr-diet.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 62.5,
        "protein": 12.5,
        "carbs": 5.0,
        "fats": 0
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutrientSource": "CoFID 2021 17-038 · aceite de oliva",
        "calories": 89.9,
        "protein": 0,
        "carbs": 0,
        "fats": 9.99
      },
      {
        "name": "Vinagre",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 0.22,
        "baseProtein": 0.004,
        "baseCarbs": 0.006,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 17-339 · Vinegar",
        "weighing": "crudo, parte comestible",
        "calories": 1.1,
        "protein": 0.02,
        "carbs": 0.03,
        "fats": 0.0
      },
      {
        "name": "Sal",
        "quantity": "0.3",
        "unit": "g",
        "baseCalories": 0.0,
        "baseProtein": 0.0,
        "baseCarbs": 0.0,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 17-367 · Salt",
        "weighing": "crudo, parte comestible",
        "calories": 0.0,
        "protein": 0.0,
        "carbs": 0.0,
        "fats": 0.0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 92,
      "name": "Ensalada de garbanzos con verduras y queso"
    },
    "calories": 691.0,
    "protein": 38.72,
    "carbs": 57.480000000000004,
    "fats": 36.29
  },
  "o2_pavo": {
    "name": "Pechuga de Pavo a la Plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f003ef6c48dfc43a5bdb3.png",
    "preparation": "1. Si los filetes de pechuga de pavo son muy gruesos, se pueden abrir tipo libro o golpear ligeramente para que tengan un grosor más uniforme y se cocinen mejor. 2. Sazonar los filetes de pavo con sal, pimienta y tus especias favoritas. 3. Calentar una plancha o sartén antiadherente a fuego medio-alto con una gota de aceite de oliva. 4. Cocinar la pechuga de pavo durante unos 3-4 minutos por cada lado, o hasta que esté dorada por fuera y completamente cocida por dentro.",
    "ingredients": [
      {
        "name": "Pechuga de Pavo",
        "quantity": "125",
        "unit": "g",
        "baseCalories": 1.05,
        "baseProtein": 0.244,
        "baseCarbs": 0.0,
        "baseFats": 0.008,
        "nutrientSource": "CoFID 2021 18-349 · Turkey, light meat, raw",
        "weighing": "crudo, parte comestible",
        "calories": 131.25,
        "protein": 30.5,
        "carbs": 0.0,
        "fats": 1.0
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutrientSource": "CoFID 2021 17-038 · aceite de oliva",
        "calories": 44.95,
        "protein": 0,
        "carbs": 0,
        "fats": 4.995
      },
      {
        "name": "Sal",
        "quantity": "0.3",
        "unit": "g",
        "baseCalories": 0.0,
        "baseProtein": 0.0,
        "baseCarbs": 0.0,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 17-367 · Salt",
        "weighing": "crudo, parte comestible",
        "calories": 0.0,
        "protein": 0.0,
        "carbs": 0.0,
        "fats": 0.0
      },
      {
        "name": "Pimienta negra",
        "quantity": "0.2",
        "unit": "g",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395,
        "baseFats": 0.0326,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 0.502,
        "protein": 0.020780000000000003,
        "carbs": 0.12789999999999999,
        "fats": 0.00652
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 111,
      "name": "Pechuga de Pavo a la Plancha"
    },
    "calories": 176.702,
    "protein": 30.52078,
    "carbs": 0.12789999999999999,
    "fats": 6.00152
  },
  "o2_lomo": {
    "name": "Cinta de Cerdo a la Plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f007b4d606644a53332bf.png",
    "preparation": "1. Sazonar los filetes de cinta de lomo de cerdo por ambos lados con sal, pimienta y ajo en polvo (opcional). 2. Calentar una plancha o sartén antiadherente a fuego medio-alto con un poco de aceite de oliva. 3. Cocinar los filetes de lomo durante unos 2-4 minutos por cada lado, dependiendo del grosor y del punto de cocción deseado. Es importante no cocinarlos en exceso para evitar que queden secos.",
    "ingredients": [
      {
        "name": "Cinta de Lomo de Cerdo",
        "quantity": "175",
        "unit": "g",
        "baseCalories": 1.1,
        "baseProtein": 0.23199999999999998,
        "baseCarbs": 0.0,
        "baseFats": 0.019,
        "nutrientSource": "CoFID 2021 18-521 · Pork, loin steaks, raw, lean",
        "weighing": "crudo, parte comestible",
        "calories": 192.50000000000003,
        "protein": 40.599999999999994,
        "carbs": 0.0,
        "fats": 3.3249999999999997
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutrientSource": "CoFID 2021 17-038 · aceite de oliva",
        "calories": 44.95,
        "protein": 0,
        "carbs": 0,
        "fats": 4.995
      },
      {
        "name": "Sal",
        "quantity": "0.3",
        "unit": "g",
        "baseCalories": 0.0,
        "baseProtein": 0.0,
        "baseCarbs": 0.0,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 17-367 · Salt",
        "weighing": "crudo, parte comestible",
        "calories": 0.0,
        "protein": 0.0,
        "carbs": 0.0,
        "fats": 0.0
      },
      {
        "name": "Pimienta negra",
        "quantity": "0.2",
        "unit": "g",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395,
        "baseFats": 0.0326,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 0.502,
        "protein": 0.020780000000000003,
        "carbs": 0.12789999999999999,
        "fats": 0.00652
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 112,
      "name": "Cinta de Cerdo a la Plancha"
    },
    "calories": 237.95200000000003,
    "protein": 40.620779999999996,
    "carbs": 0.12789999999999999,
    "fats": 8.32652
  },
  "o2_cal": {
    "name": "Calabacín con Cebolla a la Plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afc8e9b8ed35d8e7cbb0e.png",
    "preparation": "1. Lavar el calabacín y cortarlo en rodajas de aproximadamente 0.5 a 1 cm de grosor. Pelar y cortar la cebolla en juliana o rodajas. 2. Calentar una plancha o sartén grande con un chorrito de aceite de oliva a fuego medio-alto. 3. Colocar las rodajas de calabacín y la cebolla sobre la plancha caliente. Cocinar durante 3-5 minutos por cada lado, o hasta que estén tiernos y presenten marcas doradas de la plancha. 4. Sazonar con sal, pimienta y opcionalmente un poco de ajo en polvo u orégano durante la cocción o al final.",
    "ingredients": [
      {
        "name": "Calabacín",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0.16,
        "baseProtein": 0.013000000000000001,
        "baseCarbs": 0.023,
        "baseFats": 0.002,
        "nutrientSource": "CoFID 2021 13-627 · Courgette, raw",
        "weighing": "crudo, parte comestible",
        "calories": 32.0,
        "protein": 2.6,
        "carbs": 4.6,
        "fats": 0.4
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 0.35000000000000003,
        "baseProtein": 0.01,
        "baseCarbs": 0.08,
        "baseFats": 0.001,
        "nutrientSource": "CoFID 2021 13-499 · Onions, raw",
        "weighing": "crudo, parte comestible",
        "calories": 17.5,
        "protein": 0.5,
        "carbs": 4.0,
        "fats": 0.05
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutrientSource": "CoFID 2021 17-038 · aceite de oliva",
        "calories": 44.95,
        "protein": 0,
        "carbs": 0,
        "fats": 4.995
      },
      {
        "name": "Sal",
        "quantity": "0.3",
        "unit": "g",
        "baseCalories": 0.0,
        "baseProtein": 0.0,
        "baseCarbs": 0.0,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 17-367 · Salt",
        "weighing": "crudo, parte comestible",
        "calories": 0.0,
        "protein": 0.0,
        "carbs": 0.0,
        "fats": 0.0
      },
      {
        "name": "Pimienta negra",
        "quantity": "0.2",
        "unit": "g",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395,
        "baseFats": 0.0326,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 0.502,
        "protein": 0.020780000000000003,
        "carbs": 0.12789999999999999,
        "fats": 0.00652
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 94,
      "name": "Calabacín con Cebolla a la Plancha"
    },
    "calories": 94.952,
    "protein": 3.12078,
    "carbs": 8.7279,
    "fats": 5.45152
  },
  "o2_batido": {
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
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 114.0,
        "protein": 24.0,
        "carbs": 1.5,
        "fats": 1.2
      },
      {
        "name": "Agua",
        "quantity": "250",
        "unit": "ml",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 126,
      "name": "Batido Whey de Proteínas"
    },
    "calories": 114.0,
    "protein": 24.0,
    "carbs": 1.5,
    "fats": 1.2
  },
  "o2_chocolate": {
    "name": "Onza de Chocolate 85%",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b51011eba487f7273f1096.png",
    "preparation": "Consumir directamente.",
    "ingredients": [
      {
        "name": "Chocolate 85%",
        "quantity": "25",
        "unit": "g",
        "baseCalories": 5.5,
        "baseProtein": 0.06,
        "baseCarbs": 0.3,
        "baseFats": 0.4,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 137.5,
        "protein": 1.5,
        "carbs": 7.5,
        "fats": 10.0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 158,
      "name": "Onza de Chocolate 85%"
    },
    "calories": 137.5,
    "protein": 1.5,
    "carbs": 7.5,
    "fats": 10.0
  },
  "o3_des": {
    "name": "Pudding de chía alto en proteína",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687d043e9b0c67b6db9b08b8.png",
    "preparation": "1. Mezclar las semillas de chía, la leche (o bebida vegetal) y la proteína en polvo en un recipiente. 2. Remover bien y dejar reposar en la nevara durante al menos 4 horas o toda la noche. 3. Servir frío, opcionalmente con fruta o frutos secos.",
    "ingredients": [
      {
        "name": "Semillas de Chía",
        "quantity": "25",
        "unit": "g",
        "baseCalories": 4.86,
        "baseProtein": 0.1654,
        "baseCarbs": 0.0772,
        "baseFats": 0.3074,
        "baseFiber": 0.344,
        "nutrientSource": "USDA SR28 NDB12006; CH disponibles =42.12−34.4 g fibra por 100g",
        "calories": 121.50000000000001,
        "protein": 4.135,
        "carbs": 1.9300000000000002,
        "fats": 7.6850000000000005
      },
      {
        "name": "Leche",
        "quantity": "250",
        "unit": "ml",
        "baseCalories": 0.46,
        "baseProtein": 0.035,
        "baseCarbs": 0.047,
        "baseFats": 0.017,
        "nutrientSource": "CoFID 2021 12-313 · Milk, semi-skimmed, pasteurised, average",
        "weighing": "crudo, parte comestible",
        "calories": 115.0,
        "protein": 8.75,
        "carbs": 11.75,
        "fats": 4.25
      },
      {
        "name": "Proteína en Polvo",
        "quantity": "35",
        "unit": "g",
        "baseCalories": 3.8,
        "baseProtein": 0.8,
        "baseCarbs": 0.05,
        "baseFats": 0.04,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 133.0,
        "protein": 28.0,
        "carbs": 1.75,
        "fats": 1.4000000000000001
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 49,
      "name": "Pudding de chía alto en proteína"
    },
    "calories": 369.5,
    "protein": 40.885,
    "carbs": 15.43,
    "fats": 13.335
  },
  "o3_ternera": {
    "name": "Solomillo de Ternera con Pimientos Salteados",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/699b48a055d8bc3caf4b1f0b.png",
    "preparation": "1. Cortar los pimientos y la cebolla en tiras. 2. Saltear las verduras en una sartén con aceite hasta que estén tiernas. 3. Cocinar el solomillo de ternera a la plancha al punto deseado. 4. Servir el solomillo acompañado de los pimientos salteados.",
    "ingredients": [
      {
        "name": "Solomillo de Ternera",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 1.4000000000000001,
        "baseProtein": 0.212,
        "baseCarbs": 0.0,
        "baseFats": 0.061,
        "nutrientSource": "CoFID 2021 18-016 · Beef, fillet steak, raw, lean",
        "weighing": "crudo, parte comestible",
        "calories": 280.0,
        "protein": 42.4,
        "carbs": 0.0,
        "fats": 12.2
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.31,
        "baseProtein": 0.01,
        "baseCarbs": 0.042,
        "baseFats": 0.003,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 31.0,
        "protein": 1.0,
        "carbs": 4.2,
        "fats": 0.3
      },
      {
        "name": "Pimiento Verde",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.15,
        "baseProtein": 0.008,
        "baseCarbs": 0.026000000000000002,
        "baseFats": 0.003,
        "nutrientSource": "CoFID 2021 13-318 · Peppers, capsicum, green, raw",
        "weighing": "crudo, parte comestible",
        "calories": 15.0,
        "protein": 0.8,
        "carbs": 2.6,
        "fats": 0.3
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 0.35000000000000003,
        "baseProtein": 0.01,
        "baseCarbs": 0.08,
        "baseFats": 0.001,
        "nutrientSource": "CoFID 2021 13-499 · Onions, raw",
        "weighing": "crudo, parte comestible",
        "calories": 17.5,
        "protein": 0.5,
        "carbs": 4.0,
        "fats": 0.05
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutrientSource": "CoFID 2021 17-038 · aceite de oliva",
        "calories": 89.9,
        "protein": 0,
        "carbs": 0,
        "fats": 9.99
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 150,
      "name": "Solomillo de Ternera con Pimientos Salteados"
    },
    "calories": 433.4,
    "protein": 44.699999999999996,
    "carbs": 10.8,
    "fats": 22.84
  },
  "o3_patata": {
    "name": "Patata Hervida",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69fee88fa3dd25aa2ac25fdc.png",
    "preparation": "1. Pelar y trocear la patata. 2. Hervir en agua con sal hasta que esté tierna (15-20 min). 3. Escurrir y aliñar al gusto.",
    "ingredients": [
      {
        "name": "Patata",
        "quantity": "250",
        "unit": "g",
        "baseCalories": 0.8200000000000001,
        "baseProtein": 0.019,
        "baseCarbs": 0.196,
        "baseFats": 0.001,
        "nutrientSource": "CoFID 2021 13-489 · Potatoes, old, raw, flesh only",
        "weighing": "crudo, parte comestible",
        "calories": 205.00000000000003,
        "protein": 4.75,
        "carbs": 49.0,
        "fats": 0.25
      },
      {
        "name": "Agua",
        "quantity": "500",
        "unit": "ml",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0
      },
      {
        "name": "Sal",
        "quantity": "0.3",
        "unit": "g",
        "baseCalories": 0.0,
        "baseProtein": 0.0,
        "baseCarbs": 0.0,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 17-367 · Salt",
        "weighing": "crudo, parte comestible",
        "calories": 0.0,
        "protein": 0.0,
        "carbs": 0.0,
        "fats": 0.0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 172,
      "name": "Patata Hervida"
    },
    "calories": 205.00000000000003,
    "protein": 4.75,
    "carbs": 49.0,
    "fats": 0.25
  },
  "o3_salmon": {
    "name": "Wok de Verduras con Salmón",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afda0b91eb330dd3d49b2.png",
    "preparation": "1. Cortar el salmón en dados de tamaño mediano. Picar el tomate, pimiento rojo, pimiento verde y cebolla en trozos adecuados para wok (ej. juliana gruesa o dados). 2. Calentar un wok o sartén grande con un poco de aceite a fuego alto. Saltear el salmón unos 2-3 minutos hasta que esté dorado por fuera pero ligeramente crudo por dentro. Retirar y reservar. 3. Añadir las verduras más duras (cebolla, pimientos) al wok y saltear durante 3-4 minutos. Luego añadir el tomate y saltear 1-2 minutos más. 4. Incorporar el salmón de nuevo al wok. Añadir salsa de soja (baja en sodio preferiblemente) y un toque de jengibre rallado o ajo picado (opcional). Mezclar bien y cocinar por 1-2 minutos más hasta que el salmón esté cocido y todo bien caliente. Servir inmediatamente, opcionalmente sobre una base de arroz o noodles.",
    "ingredients": [
      {
        "name": "Tomate",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.14,
        "baseProtein": 0.005,
        "baseCarbs": 0.03,
        "baseFats": 0.001,
        "nutrientSource": "CoFID 2021 13-517 · Tomatoes, standard, raw",
        "weighing": "crudo, parte comestible",
        "calories": 14.000000000000002,
        "protein": 0.5,
        "carbs": 3.0,
        "fats": 0.1
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "75",
        "unit": "g",
        "baseCalories": 0.31,
        "baseProtein": 0.01,
        "baseCarbs": 0.042,
        "baseFats": 0.003,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 23.25,
        "protein": 0.75,
        "carbs": 3.1500000000000004,
        "fats": 0.225
      },
      {
        "name": "Pimiento Verde",
        "quantity": "75",
        "unit": "g",
        "baseCalories": 0.15,
        "baseProtein": 0.008,
        "baseCarbs": 0.026000000000000002,
        "baseFats": 0.003,
        "nutrientSource": "CoFID 2021 13-318 · Peppers, capsicum, green, raw",
        "weighing": "crudo, parte comestible",
        "calories": 11.25,
        "protein": 0.6,
        "carbs": 1.9500000000000002,
        "fats": 0.225
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 0.35000000000000003,
        "baseProtein": 0.01,
        "baseCarbs": 0.08,
        "baseFats": 0.001,
        "nutrientSource": "CoFID 2021 13-499 · Onions, raw",
        "weighing": "crudo, parte comestible",
        "calories": 17.5,
        "protein": 0.5,
        "carbs": 4.0,
        "fats": 0.05
      },
      {
        "name": "Lomo de Salmón",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 2.17,
        "baseProtein": 0.204,
        "baseCarbs": 0.0,
        "baseFats": 0.15,
        "nutrientSource": "CoFID 2021 16-356 · Salmon, farmed, flesh only, raw",
        "weighing": "crudo, parte comestible",
        "calories": 434.0,
        "protein": 40.8,
        "carbs": 0.0,
        "fats": 30.0
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutrientSource": "CoFID 2021 17-038 · aceite de oliva",
        "calories": 89.9,
        "protein": 0,
        "carbs": 0,
        "fats": 9.99
      },
      {
        "name": "Salsa de Soja",
        "quantity": "5",
        "unit": "ml",
        "baseCalories": 0.89,
        "baseProtein": 0.097,
        "baseCarbs": 0.064,
        "baseFats": 0,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 4.45,
        "protein": 0.485,
        "carbs": 0.32,
        "fats": 0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 68,
      "name": "Wok de Verduras con Salmón"
    },
    "calories": 594.35,
    "protein": 43.635,
    "carbs": 12.42,
    "fats": 40.59
  },
  "o3_postre": {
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
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 112.00000000000001,
        "protein": 19.2,
        "carbs": 8.0,
        "fats": 0.8
      },
      {
        "name": "Frutos Rojos",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.3,
        "baseProtein": 0.006,
        "baseCarbs": 0.061,
        "baseFats": 0.005,
        "nutrientSource": "CoFID 2021 14-324 · Strawberries, raw",
        "weighing": "crudo, parte comestible",
        "selectedFood": "Fresas",
        "calories": 30.0,
        "protein": 0.6,
        "carbs": 6.1,
        "fats": 0.5
      },
      {
        "name": "Miel Cruda",
        "quantity": "10",
        "unit": "g",
        "baseCalories": 2.88,
        "baseProtein": 0.004,
        "baseCarbs": 0.7640000000000001,
        "baseFats": 0.0,
        "nutrientSource": "CoFID 2021 17-050 · Honey",
        "weighing": "crudo, parte comestible",
        "calories": 28.799999999999997,
        "protein": 0.04,
        "carbs": 7.6400000000000015,
        "fats": 0.0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 129,
      "name": "Queso Fresco Batido con Frutos Rojos y Miel"
    },
    "calories": 170.8,
    "protein": 19.84,
    "carbs": 21.740000000000002,
    "fats": 1.3
  }
};

const dailyMenus = [
  {
    "name": "Opciones 1",
    "desayuno": [
      "o1_des"
    ],
    "comida": [
      "o1_com",
      "o1_arroz"
    ],
    "cena": [
      "o1_merluza",
      "o1_ens"
    ],
    "extra": [
      "o1_postre"
    ],
    "baselineTotals": {
      "calories": 1737.842,
      "protein": 165.44278,
      "carbs": 127.2819,
      "fats": 64.86952
    },
    "targetMacros": {
      "calories": 1750,
      "protein": 160,
      "carbs": 150
    }
  },
  {
    "name": "Opciones 2",
    "desayuno": [
      "o2_des"
    ],
    "comida": [
      "o2_ens",
      "o2_pavo"
    ],
    "cena": [
      "o2_lomo",
      "o2_cal"
    ],
    "extra": [
      "o2_batido",
      "o2_chocolate"
    ],
    "baselineTotals": {
      "calories": 1757.306,
      "protein": 165.00234,
      "carbs": 76.7137,
      "fats": 88.96956
    },
    "targetMacros": {
      "calories": 1750,
      "protein": 160,
      "carbs": 150
    }
  },
  {
    "name": "Opciones 3",
    "desayuno": [
      "o3_des"
    ],
    "comida": [
      "o3_ternera",
      "o3_patata"
    ],
    "cena": [
      "o3_salmon"
    ],
    "extra": [
      "o3_postre"
    ],
    "baselineTotals": {
      "calories": 1773.05,
      "protein": 153.81,
      "carbs": 109.39,
      "fats": 78.315
    },
    "targetMacros": {
      "calories": 1750,
      "protein": 160,
      "carbs": 150
    }
  }
];
