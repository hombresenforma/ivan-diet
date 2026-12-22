// Titulo: Plan de Alimentación
// Alergias registradas: lacteos, pescados, nueces pecanas. Seleccionar productos sin esos ingredientes y comprobar etiquetado de elaborados (embutidos, pan, caldo, frutos secos, cremas y salsa).
// 22/12/2026: ajustar menus a energia real previa, proteina y CH, recetas canónicas de DATABASE/NUTR_DATA.
const foodDatabase = {
  "a_a": {
    "name": "Fajita con Revuelto de Jamón Dulce",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b51120eba48737da3f22f1.png",
    "calories": 378,
    "protein": 24.6,
    "carbs": 22.1,
    "fats": 21.2,
    "ingredients": [
      {
        "name": "Pan de Fajita",
        "quantity": "1",
        "unit": "unidad(es)",
        "gramsPerUnit": 50,
        "calories": 108,
        "protein": 3.6,
        "carbs": 20,
        "fats": 1.2,
        "baseCalories": 108,
        "baseProtein": 3.6,
        "baseCarbs": 20,
        "baseFats": 1.2
      },
      {
        "name": "Jamón Dulce",
        "quantity": "50",
        "unit": "g",
        "calories": 114.99999999999999,
        "protein": 8,
        "carbs": 1,
        "fats": 9,
        "baseCalories": 2.3,
        "baseProtein": 0.16,
        "baseCarbs": 0.02,
        "baseFats": 0.18
      },
      {
        "name": "Huevos",
        "quantity": "2",
        "unit": "unidad(es)",
        "gramsPerUnit": 50,
        "calories": 155,
        "protein": 13,
        "carbs": 1.1,
        "fats": 11,
        "baseCalories": 77.5,
        "baseProtein": 6.5,
        "baseCarbs": 0.55,
        "baseFats": 5.5
      }
    ],
    "preparation": "1. Preparar un revuelto con los huevos y el jamón dulce. 2. Rellenar la fajita caliente.",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 155
    }
  },
  "a_b": {
    "name": "Lomo de Cerdo con Boniato y Espinacas",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/prueba-chatgpt/lomo-cerdo-boniato-espinacas.jpg",
    "calories": 592.9,
    "protein": 48.85,
    "carbs": 52.35,
    "fats": 21.35,
    "ingredients": [
      {
        "name": "Lomo de Cerdo",
        "quantity": "150",
        "unit": "g",
        "category": "lean_protein",
        "calories": 255,
        "protein": 40.5,
        "carbs": 0,
        "fats": 10.500000000000002,
        "baseCalories": 1.7,
        "baseProtein": 0.27,
        "baseCarbs": 0,
        "baseFats": 0.07
      },
      {
        "name": "Boniato",
        "quantity": "250",
        "unit": "g",
        "category": "tuber",
        "calories": 215,
        "protein": 4,
        "carbs": 50.25,
        "fats": 0.25,
        "baseCalories": 0.86,
        "baseProtein": 0.016,
        "baseCarbs": 0.201,
        "baseFats": 0.001
      },
      {
        "name": "Espinacas",
        "quantity": "150",
        "unit": "g",
        "category": "vegetables",
        "calories": 34.5,
        "protein": 4.3500000000000005,
        "carbs": 2.1,
        "fats": 0.6,
        "baseCalories": 0.23,
        "baseProtein": 0.029,
        "baseCarbs": 0.014,
        "baseFats": 0.004
      },
      {
        "name": "Aceite de Oliva Virgen",
        "quantity": "10",
        "unit": "g",
        "category": "oil",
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
    "preparation": "1. Asar el boniato en dados. 2. Cocinar el lomo a la plancha. 3. Saltear las espinacas y servir todo junto.",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 30
    }
  },
  "a_c": {
    "name": "Arroz Basmati con Pavo y Verduras",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/prueba-chatgpt/arroz-basmati-pavo-verduras.jpg",
    "calories": 632.95,
    "protein": 56.00000000000001,
    "carbs": 68.75,
    "fats": 13,
    "ingredients": [
      {
        "name": "Arroz Basmati en Crudo",
        "quantity": "75",
        "unit": "g",
        "calories": 273.75,
        "protein": 9,
        "carbs": 56.25,
        "fats": 1.5,
        "baseCalories": 3.65,
        "baseProtein": 0.12,
        "baseCarbs": 0.75,
        "baseFats": 0.02
      },
      {
        "name": "Pechuga de Pavo",
        "quantity": "150",
        "unit": "g",
        "calories": 240,
        "protein": 42.00000000000001,
        "carbs": 0,
        "fats": 6,
        "baseCalories": 1.6,
        "baseProtein": 0.28,
        "baseCarbs": 0,
        "baseFats": 0.04
      },
      {
        "name": "Calabacín",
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
    "preparation": "1. Cocer el arroz basmati. 2. Saltear el pavo troceado con el calabacín y la zanahoria. 3. Incorporar el arroz y mezclar antes de servir.",
    "originalBaseRecipeId": "cc_arroz_basmati_con_pavo_y_verduras",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 29
    }
  },
  "a_d": {
    "name": "Naranja con anacardos",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/naranja-anacardos.jpg",
    "preparation": "1. Pelar la naranja, separar los gajos y servir con los anacardos pesados.",
    "calories": 266.2,
    "protein": 7.200000000000001,
    "carbs": 26.1,
    "fats": 14,
    "ingredients": [
      {
        "name": "Naranja",
        "quantity": "200",
        "unit": "g",
        "calories": 94,
        "baseCalories": 0.47,
        "protein": 1.8000000000000003,
        "baseProtein": 0.009000000000000001,
        "carbs": 18,
        "baseCarbs": 0.09,
        "fats": 0.2,
        "baseFats": 0.001
      },
      {
        "name": "Anacardos",
        "quantity": "30",
        "unit": "g",
        "calories": 172.2,
        "baseCalories": 5.739999999999999,
        "protein": 5.4,
        "baseProtein": 0.18000000000000002,
        "carbs": 8.1,
        "baseCarbs": 0.26999999999999996,
        "fats": 13.8,
        "baseFats": 0.46
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 22
    }
  },
  "a_e": {
    "name": "Tostada de Centeno con Huevo y Aguacate",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687a695da648331355d3b0b2.png",
    "calories": 444.4,
    "protein": 17.2,
    "carbs": 17.6,
    "fats": 33.15,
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
        "quantity": "75",
        "baseCalories": 1.6,
        "baseProtein": 0.02,
        "baseCarbs": 0.02,
        "baseFats": 0.15,
        "unit": "g",
        "nutrientSource": "Perfil de ingredientes leído en GitHub: carfor / juadel / ivandt; Aguacate (sin piel ni hueso)",
        "calories": 120,
        "protein": 1.5,
        "carbs": 1.5,
        "fats": 11.25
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
        "quantity": "0.5",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "unit": "g",
        "nutrientSource": "Perfil de ingredientes leído en GitHub: carfor / juadel / ivandt; Sal",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0
      },
      {
        "name": "Pimienta",
        "quantity": "0.3",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "unit": "g",
        "nutrientSource": "Perfil de ingredientes leído en GitHub: carfor / juadel / ivandt; Pimienta",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0
      }
    ],
    "preparation": "1. Tostar el pan de centeno. 2. Cocinar los huevos al gusto (revueltos, pochados, a la plancha). 3. Machacar el aguacate sobre las tostadas y añadir aceite y especias.",
    "originalBaseRecipeId": "des_tostada_de_centeno_con_huevo_y_aguacate",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 38
    }
  },
  "a_f": {
    "name": "Solomillo de Cerdo con Verduras y Salsa de Soja",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69fee46d7285562721e421f3.png",
    "calories": 514.2,
    "protein": 44,
    "carbs": 13.5,
    "fats": 30.400000000000002,
    "ingredients": [
      {
        "name": "Solomillo de Cerdo",
        "quantity": "175",
        "unit": "g",
        "calories": 385.00000000000006,
        "protein": 38.5,
        "carbs": 0,
        "fats": 24.500000000000004,
        "baseCalories": 2.2,
        "baseProtein": 0.22,
        "baseCarbs": 0,
        "baseFats": 0.14
      },
      {
        "name": "Verduras",
        "quantity": "250",
        "unit": "g",
        "calories": 75,
        "protein": 5,
        "carbs": 12.5,
        "fats": 0.5,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Salsa de Soja",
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
    "preparation": "1. Saltear el solomillo troceado. 2. Añadir verduras y cocinar hasta que estén tiernas. 3. Añadir salsa de soja al final.",
    "originalBaseRecipeId": "cc_solomillo_de_cerdo_con_verduras_y_salsa_de_soja",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 166
    }
  },
  "a_g": {
    "name": "Ternera con brócoli y sésamo",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/ternera-brocoli-sesamo.jpg",
    "calories": 562,
    "protein": 52.6,
    "carbs": 12.4,
    "fats": 32,
    "ingredients": [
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
        "name": "Brócoli",
        "quantity": "250",
        "unit": "g",
        "calories": 85,
        "protein": 7,
        "carbs": 10,
        "fats": 1,
        "baseCalories": 0.34,
        "baseProtein": 0.028,
        "baseCarbs": 0.04,
        "baseFats": 0.004
      },
      {
        "name": "Semillas de sésamo",
        "quantity": "20",
        "unit": "g",
        "calories": 114.60000000000001,
        "protein": 3.5999999999999996,
        "carbs": 2.4,
        "fats": 10,
        "baseCalories": 5.73,
        "baseProtein": 0.18,
        "baseCarbs": 0.12,
        "baseFats": 0.5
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
    ],
    "preparation": "1. Cocer el brócoli al vapor 3–4 minutos. 2. Saltear la ternera en tiras con el aceite, incorporar el brócoli y terminar con el sésamo.",
    "originalBaseRecipeId": "",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 25
    }
  },
  "a_h": {
    "name": "Hummus Casero con Palitos de Zanahoria",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/prueba-chatgpt/hummus-zanahoria.jpg",
    "calories": 248.5,
    "protein": 10.775,
    "carbs": 27.475,
    "fats": 12.2,
    "ingredients": [
      {
        "name": "Hummus",
        "quantity": "125",
        "unit": "g",
        "category": "legumes",
        "calories": 207.5,
        "protein": 9.875,
        "carbs": 17.875,
        "fats": 12,
        "baseCalories": 1.66,
        "baseProtein": 0.079,
        "baseCarbs": 0.143,
        "baseFats": 0.096
      },
      {
        "name": "Zanahoria",
        "quantity": "100",
        "unit": "g",
        "category": "vegetables",
        "calories": 41,
        "protein": 0.8999999999999999,
        "carbs": 9.6,
        "fats": 0.2,
        "baseCalories": 0.41,
        "baseProtein": 0.009,
        "baseCarbs": 0.096,
        "baseFats": 0.002
      }
    ],
    "preparation": "1. Cortar la zanahoria en bastones. 2. Servir junto al hummus para mojar.",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 31
    }
  },
  "a_i": {
    "name": "Pan wasa con Jamón Ibérico",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68cc570eeaa0586bf6a8d560.png",
    "calories": 343,
    "protein": 22.1,
    "carbs": 30.75,
    "fats": 11.950000000000001,
    "ingredients": [
      {
        "name": "Pan Wasa",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 3.34,
        "baseProtein": 0.09,
        "baseCarbs": 0.615,
        "baseFats": 0.015,
        "nutrientSource": "https://www.wasa.com/es-es/productos/original/",
        "calories": 167,
        "protein": 4.5,
        "carbs": 30.75,
        "fats": 0.75
      },
      {
        "name": "Jamón Ibérico",
        "quantity": "80",
        "unit": "g",
        "calories": 176,
        "protein": 17.6,
        "carbs": 0,
        "fats": 11.200000000000001,
        "baseCalories": 2.2,
        "baseProtein": 0.22,
        "baseCarbs": 0,
        "baseFats": 0.14
      }
    ],
    "preparation": "1. Colocar las lonchas de jamón ibérico sobre el pan wasa.",
    "originalBaseRecipeId": "des_pan_wasa_con_jamn_ibrico",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 56
    }
  },
  "a_j": {
    "name": "Patata con brócoli y pollo asado",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687de454838c601605b6e271.png",
    "calories": 703.4,
    "protein": 69.825,
    "carbs": 60.3,
    "fats": 19.465,
    "ingredients": [
      {
        "name": "Patata",
        "quantity": "275",
        "unit": "g",
        "calories": 225.50000000000003,
        "protein": 5.225,
        "carbs": 53.9,
        "fats": 0.275,
        "baseCalories": 0.8200000000000001,
        "baseProtein": 0.019,
        "baseCarbs": 0.196,
        "baseFats": 0.001,
        "category": "tuber_carb",
        "nutritionReference": "CoFID 2021 13-489 Potatoes, old, raw, flesh only"
      },
      {
        "name": "Brócoli",
        "quantity": "200",
        "unit": "g",
        "calories": 68,
        "protein": 8.6,
        "carbs": 6.4,
        "fats": 1.2,
        "baseCalories": 0.34,
        "baseProtein": 0.043,
        "baseCarbs": 0.032,
        "baseFats": 0.006,
        "category": "default_veg",
        "nutritionReference": "CoFID 2021 13-502 Broccoli, green, raw"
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
        "baseFats": 0.04,
        "category": "lean_protein",
        "nutritionReference": "Base del plan vigente del cliente; confirmar etiqueta de la marca. "
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "10",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutritionReference": "Base AOVE del plan verificado: 899 kcal/100 g",
        "calories": 89.9,
        "protein": 0,
        "carbs": 0,
        "fats": 9.99
      }
    ],
    "preparation": "1. Cocer la patata y el brócoli al vapor o en agua hirviendo hasta que estén tiernos. 2. Cocinar la pechuga de pollo a la plancha o asada al horno, sazonada al gusto. 3. Servir la patata y el brócoli como base y colocar el pollo troceado por encima. Aliñar con aceite de oliva y especias si se desea.",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 77
    },
    "notes": "Pesos: pasta, patata y verduras en crudo; pollo y pavo según el perfil de ración cocinada del plan vigente. Fruta y frutos secos conservados, sin introducir variedades nuevas. Cantidades sencillas para preparar varias raciones."
  },
  "a_k": {
    "name": "Quinoa con ternera y verduras",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/quinoa-ternera-verduras.jpg",
    "preparation": "1. Lavar y cocer la quinoa según el envase. 2. Saltear el pimiento y el calabacín con el aceite medido, añadir la ternera en tiras y cocinar; mezclar con la quinoa.",
    "ingredients": [
      {
        "name": "Quinoa",
        "quantity": "100",
        "baseCalories": 3.68,
        "baseProtein": 0.14,
        "baseCarbs": 0.64,
        "baseFats": 0.06,
        "unit": "g",
        "nutrientSource": "Perfil de ingredientes leído en GitHub: carfor / juadel / ivandt; Quinoa (seca)",
        "calories": 368,
        "protein": 14.000000000000002,
        "carbs": 64,
        "fats": 6
      },
      {
        "name": "Ternera magra",
        "quantity": "200",
        "baseCalories": 1.37,
        "baseProtein": 0.21,
        "baseCarbs": 0,
        "baseFats": 0.055,
        "unit": "g",
        "nutrientSource": "Perfil de ingredientes leído en GitHub: carfor / juadel / ivandt; Ternera magra (cruda)",
        "calories": 274,
        "protein": 42,
        "carbs": 0,
        "fats": 11
      },
      {
        "name": "Pimiento rojo",
        "quantity": "100",
        "baseCalories": 0.31,
        "baseProtein": 0.01,
        "baseCarbs": 0.042,
        "baseFats": 0.003,
        "unit": "g",
        "nutrientSource": "Perfil de ingredientes leído en GitHub: carfor / juadel / ivandt; Pimiento rojo",
        "calories": 31,
        "protein": 1,
        "carbs": 4.2,
        "fats": 0.3
      },
      {
        "name": "Calabacín",
        "quantity": "100",
        "baseCalories": 0.17,
        "baseProtein": 0.012,
        "baseCarbs": 0.021,
        "baseFats": 0.003,
        "unit": "g",
        "nutrientSource": "Perfil de ingredientes leído en GitHub: carfor / juadel / ivandt; Calabacín",
        "calories": 17,
        "protein": 1.2,
        "carbs": 2.1,
        "fats": 0.3
      },
      {
        "name": "Aceite de oliva virgen extra",
        "quantity": "10",
        "baseCalories": 9,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "unit": "g",
        "nutrientSource": "Perfil de ingredientes leído en GitHub: carfor / juadel / ivandt; Aceite de oliva virgen extra",
        "calories": 90,
        "protein": 0,
        "carbs": 0,
        "fats": 10
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 12
    },
    "calories": 780,
    "protein": 58.2,
    "carbs": 70.3,
    "fats": 27.6
  },
  "a_l": {
    "name": "Tortita de arroz con crema de almendra",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/tortita-arroz-crema-almendra.jpg",
    "calories": 276,
    "protein": 8.1,
    "carbs": 21.6,
    "fats": 17.400000000000002,
    "ingredients": [
      {
        "name": "Tortita de arroz",
        "quantity": "3",
        "unit": "ud",
        "category": "cereals",
        "calories": 90,
        "protein": 1.7999999999999998,
        "carbs": 19.5,
        "fats": 0.6000000000000001,
        "baseCalories": 30,
        "baseProtein": 0.6,
        "baseCarbs": 6.5,
        "baseFats": 0.2
      },
      {
        "name": "Crema de almendra 100%",
        "quantity": "30",
        "unit": "g",
        "category": "nuts",
        "calories": 186,
        "protein": 6.3,
        "carbs": 2.1,
        "fats": 16.8,
        "baseCalories": 6.2,
        "baseProtein": 0.21,
        "baseCarbs": 0.07,
        "baseFats": 0.56
      }
    ],
    "preparation": "1. Untar la crema de almendra sobre la tortita de arroz. 2. Consumir recién preparada para mantener la textura crujiente.",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 18
    }
  },
  "a_m": {
    "name": "Revuelto de Huevos y Claras con Jamón",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682ad5e1e819fcb589a8a30e.png",
    "calories": 384.5,
    "protein": 47.3,
    "carbs": 2.61,
    "fats": 19.5,
    "ingredients": [
      {
        "name": "Huevos",
        "quantity": "2",
        "unit": "ud",
        "calories": 170.5,
        "protein": 14.3,
        "carbs": 1.2100000000000002,
        "fats": 12.1,
        "baseCalories": 85.25,
        "baseProtein": 7.15,
        "baseCarbs": 0.6050000000000001,
        "baseFats": 6.05
      },
      {
        "name": "Claras de Huevo",
        "quantity": "200",
        "unit": "g",
        "calories": 104,
        "protein": 22,
        "carbs": 1.3999999999999997,
        "fats": 0.4,
        "baseCalories": 0.52,
        "baseProtein": 0.11,
        "baseCarbs": 0.006999999999999998,
        "baseFats": 0.002
      },
      {
        "name": "Jamón Serrano",
        "quantity": "50",
        "unit": "g",
        "calories": 110.00000000000001,
        "protein": 11,
        "carbs": 0,
        "fats": 7.000000000000001,
        "baseCalories": 2.2,
        "baseProtein": 0.22,
        "baseCarbs": 0,
        "baseFats": 0.14
      }
    ],
    "preparation": "1. Batir los huevos y las claras. 2. Cortar el jamón en taquitos o tiras. 3. Saltear ligeramente el jamón en una sartén con una pizca de aceite (opcional). 4. Verter la mezcla de huevo y remover constantemente a fuego medio-bajo hasta que cuaje al gusto.",
    "originalBaseRecipeId": "des_revuelto_de_huevos_y_claras_con_jamn",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 43
    }
  },
  "a_n": {
    "name": "Estofado de Lentejas con Verduras y Costilla",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6922cf648c174dc51742182c.png",
    "calories": 675.9,
    "protein": 51.25,
    "carbs": 33.75,
    "fats": 35.65,
    "ingredients": [
      {
        "name": "Lentejas Cocidas",
        "quantity": "100",
        "unit": "g",
        "calories": 130,
        "protein": 8,
        "carbs": 22,
        "fats": 0.5,
        "baseCalories": 1.3,
        "baseProtein": 0.08,
        "baseCarbs": 0.22,
        "baseFats": 0.005
      },
      {
        "name": "Costilla de Cerdo",
        "quantity": "175",
        "unit": "g",
        "calories": 385.00000000000006,
        "protein": 38.5,
        "carbs": 0,
        "fats": 24.500000000000004,
        "baseCalories": 2.2,
        "baseProtein": 0.22,
        "baseCarbs": 0,
        "baseFats": 0.14
      },
      {
        "name": "Zanahoria",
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
        "name": "Ajo",
        "quantity": "5",
        "unit": "g",
        "calories": 5,
        "protein": 0.25,
        "carbs": 0.5,
        "fats": 0.2,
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
        "name": "Agua",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0
      },
      {
        "name": "Laurel",
        "quantity": "1",
        "unit": "g",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0
      },
      {
        "name": "Pimentón",
        "quantity": "1",
        "unit": "g",
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0,
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0
      }
    ],
    "preparation": "1. Sofreír la costilla troceada hasta dorar. 2. Añadir las verduras picadas y pochar. 3. Añadir las lentejas (si son de bote, lavadas; si son secas, remojadas) y cubrir con agua/caldo. 4. Cocer hasta que todo esté tierno. Sazonar con laurel y pimentón.",
    "originalBaseRecipeId": "cc_estofado_de_lentejas_con_verduras_y_costilla",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 82
    }
  },
  "a_o": {
    "name": "Estofado de Ternera con Alcachofas y Setas",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6922cd70f96c9c3ef3256a9c.png",
    "calories": 668.4,
    "protein": 49.75,
    "carbs": 25.5,
    "fats": 39.300000000000004,
    "ingredients": [
      {
        "name": "Ternera para guisar",
        "quantity": "175",
        "unit": "g",
        "calories": 385.00000000000006,
        "protein": 38.5,
        "carbs": 0,
        "fats": 24.500000000000004,
        "baseCalories": 2.2,
        "baseProtein": 0.22,
        "baseCarbs": 0,
        "baseFats": 0.14
      },
      {
        "name": "Alcachofas",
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
        "name": "Setas",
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
        "name": "Ajo",
        "quantity": "5",
        "unit": "g",
        "calories": 5,
        "protein": 0.25,
        "carbs": 0.5,
        "fats": 0.2,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
      },
      {
        "name": "Caldo de Carne",
        "quantity": "100",
        "unit": "g",
        "calories": 100,
        "protein": 5,
        "carbs": 10,
        "fats": 4,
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
      }
    ],
    "preparation": "1. Salpimentar y sellar la ternera en una olla. Reservar. 2. En el mismo aceite, sofreír cebolla y ajo. 3. Añadir las setas y alcachofas (limpias). 4. Reincorporar la carne, cubrir con caldo y cocer a fuego lento hasta que la carne esté tierna (aprox 45-60 min).",
    "originalBaseRecipeId": "cc_estofado_de_ternera_con_alcachofas_y_setas",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 81
    }
  },
  "a_p": {
    "name": "Fruta Densa (Plátano, Manzana, Pera)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe4bb91eb325b93d4a82.png",
    "preparation": "1. Seleccionar la fruta densa de preferencia. 2. Para plátanos: pelar la piel y consumir directamente. 3. Para manzanas o peras: lavar bien la fruta. Se puede consumir con piel o pelada.",
    "ingredients": [
      {
        "name": "Pera",
        "quantity": "150",
        "unit": "g",
        "baseCalories": 0.49,
        "baseProtein": 0.004,
        "baseCarbs": 0.106,
        "baseFats": 0,
        "nutrientSource": "https://fen.org.es/MercadoAlimentosFEN/pdfs/pera.pdf",
        "calories": 73.5,
        "protein": 0.6,
        "carbs": 15.9,
        "fats": 0
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 124
    },
    "calories": 73.5,
    "protein": 0.6,
    "carbs": 15.9,
    "fats": 0
  },
  "a_q": {
    "name": "Crema de Cacahuete",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68ee03e1c8952ccb30699d34.png",
    "preparation": "Untar sobre tostadas, añadir a batidos o consumir directamente.",
    "ingredients": [
      {
        "name": "Crema de Cacahuete",
        "quantity": "30",
        "baseCalories": 5.88,
        "baseProtein": 0.25,
        "baseCarbs": 0.2,
        "baseFats": 0.5,
        "unit": "g",
        "nutrientSource": "GitHub raugar/juadel/ivandt; Crema de Cacahuete 100%",
        "calories": 176.4,
        "protein": 7.5,
        "carbs": 6,
        "fats": 15
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 146
    },
    "calories": 176.4,
    "protein": 7.5,
    "carbs": 6,
    "fats": 15
  },
  "a_r": {
    "name": "Fiambre de Pavo/Pollo",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68f27f364c291a8923682d43.png",
    "calories": 63,
    "protein": 13.2,
    "carbs": 0.8999999999999999,
    "fats": 0.8999999999999999,
    "ingredients": [
      {
        "name": "Lonchas de pechuga de pavo alta en carne",
        "quantity": "60",
        "unit": "g",
        "category": "poultry",
        "calories": 63,
        "protein": 13.2,
        "carbs": 0.8999999999999999,
        "fats": 0.8999999999999999,
        "baseCalories": 1.05,
        "baseProtein": 0.22,
        "baseCarbs": 0.015,
        "baseFats": 0.015
      }
    ],
    "preparation": "Servir las lonchas directamente o añadir a ensaladas y bocadillos.",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 116
    }
  }
};
const dailyMenus = [
  {
    "name": "Entreno 1",
    "targetMacros": {
      "calories": 1870,
      "protein": 137,
      "carbs": 169
    },
    "baselineTotals": {
      "calories": 1870.05,
      "protein": 136.65,
      "carbs": 169.29999999999998,
      "fats": 69.55
    },
    "desayuno": [
      "a_a"
    ],
    "comida": [
      "a_b"
    ],
    "cena": [
      "a_c"
    ],
    "extra": [
      "a_d"
    ]
  },
  {
    "name": "Libre 1",
    "targetMacros": {
      "calories": 1832,
      "protein": 138,
      "carbs": 72
    },
    "baselineTotals": {
      "calories": 1832.1,
      "protein": 137.775,
      "carbs": 71.875,
      "fats": 108.65
    },
    "desayuno": [
      "a_e"
    ],
    "comida": [
      "a_f"
    ],
    "cena": [
      "a_g"
    ],
    "extra": [
      "a_h",
      "a_r"
    ]
  },
  {
    "name": "Entreno 2",
    "targetMacros": {
      "calories": 2102,
      "protein": 158,
      "carbs": 183
    },
    "baselineTotals": {
      "calories": 2102.4,
      "protein": 158.225,
      "carbs": 182.95,
      "fats": 76.415
    },
    "desayuno": [
      "a_i"
    ],
    "comida": [
      "a_j"
    ],
    "cena": [
      "a_k"
    ],
    "extra": [
      "a_l"
    ]
  },
  {
    "name": "Libre 2",
    "targetMacros": {
      "calories": 1979,
      "protein": 156,
      "carbs": 84
    },
    "baselineTotals": {
      "calories": 1978.7000000000003,
      "protein": 156.4,
      "carbs": 83.76,
      "fats": 109.45
    },
    "desayuno": [
      "a_m"
    ],
    "comida": [
      "a_n"
    ],
    "cena": [
      "a_o"
    ],
    "extra": [
      "a_p",
      "a_q"
    ]
  }
];
