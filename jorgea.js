// Titulo: Plan de Alimentación
// Ajuste 10/12/2026: dos comidas de entreno renovadas, recorte moderado calculado sobre cantidades; libres e invierno conservados.
const foodDatabase = {
  "p0_m0": {
    "name": "Revuelto de Huevos con Jamón",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682ad5e1e819fcb589a8a30e.png",
    "calories": 231.7,
    "protein": 17.5,
    "carbs": 0.55,
    "fats": 17.5,
    "ingredients": [
      {
        "name": "Huevos",
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 77.5,
        "protein": 6.5,
        "carbs": 0.55,
        "fats": 5.5,
        "baseCalories": 77.5,
        "baseProtein": 6.5,
        "baseCarbs": 0.55,
        "baseFats": 5.5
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
    "preparation": "1. Batir los huevos. 2. Cortar el jamón en taquitos o tiras. 3. Saltear ligeramente el jamón en una sartén con una pizca de aceite (opcional). 4. Verter los huevos batidos y remover constantemente a fuego medio-bajo hasta que cuajen al gusto.",
    "originalBaseRecipeId": "des_revuelto_de_huevos_con_jamn",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 42
    }
  },
  "p0_m1": {
    "name": "Quinoa con ternera y verduras",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/quinoa-ternera-verduras.jpg",
    "calories": 546.7,
    "protein": 36.5,
    "carbs": 45,
    "fats": 23.8,
    "ingredients": [
      {
        "name": "Quinoa",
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
        "name": "Ternera magra",
        "quantity": "125",
        "unit": "g",
        "calories": 275,
        "protein": 27.5,
        "carbs": 0,
        "fats": 17.5,
        "baseCalories": 2.2,
        "baseProtein": 0.22,
        "baseCarbs": 0,
        "baseFats": 0.14
      },
      {
        "name": "Pimiento rojo",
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
        "name": "Calabacín",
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
        "name": "Aceite de oliva virgen extra",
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
    "preparation": "1. Lavar y cocer la quinoa según el envase. 2. Saltear el pimiento y el calabacín con el aceite medido, añadir la ternera en tiras y cocinar; mezclar con la quinoa.",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 12
    }
  },
  "p0_m2": {
    "name": "Wok de Verduras con Salmón",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afda0b91eb330dd3d49b2.png",
    "calories": 517.1,
    "protein": 42.3,
    "carbs": 24.29,
    "fats": 26.900000000000002,
    "ingredients": [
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
        "name": "Pimiento Rojo",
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
        "name": "Pimiento Verde",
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
        "name": "Salsa de Soja",
        "quantity": "10",
        "unit": "g",
        "nutritionReference": "CoFID 2021 17-721: Soy sauce, light and dark varieties; valores por 100 g",
        "baseCalories": 0.79,
        "calories": 7.9,
        "baseProtein": 0.03,
        "protein": 0.3,
        "baseCarbs": 0.179,
        "carbs": 1.79,
        "baseFats": 0,
        "fats": 0
      }
    ],
    "preparation": "1. Cortar el salmón en dados de tamaño mediano. Picar el tomate, pimiento rojo, pimiento verde y cebolla en trozos adecuados para wok (ej. juliana gruesa o dados). 2. Calentar un wok o sartén grande con un poco de aceite a fuego alto. Saltear el salmón unos 2-3 minutos hasta que esté dorado por fuera pero ligeramente crudo por dentro. Retirar y reservar. 3. Añadir las verduras más duras (cebolla, pimientos) al wok y saltear durante 3-4 minutos. Luego añadir el tomate y saltear 1-2 minutos más. 4. Incorporar el salmón de nuevo al wok. Añadir salsa de soja (baja en sodio preferiblemente) y un toque de jengibre rallado o ajo picado (opcional). Mezclar bien y cocinar por 1-2 minutos más hasta que el salmón esté cocido y todo bien caliente. Servir inmediatamente, opcionalmente sobre una base de arroz o noodles.",
    "originalBaseRecipeId": "cc_wok_de_verduras_con_salmn",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 68
    }
  },
  "p0_m4": {
    "name": "Fruta Cítrica (Mandarina, Kiwi, Naranja...)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afd3d0ed506305442ffe4.png",
    "calories": 93,
    "protein": 1,
    "carbs": 23,
    "fats": 0,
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
      },
      {
        "name": "Mandarina",
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 48,
        "protein": 0.4,
        "carbs": 12,
        "fats": 0.16,
        "baseCalories": 48,
        "baseProtein": 0.4,
        "baseCarbs": 12,
        "baseFats": 0.16
      }
    ],
    "preparation": "1. Seleccionar la fruta cítrica de preferencia (mandarina, kiwi, naranja, pomelo, etc.). 2. Lavar bien la fruta bajo el grifo. 3. Para mandarinas y naranjas: pelar la piel con las manos o con ayuda de un cuchillo. Separar los gajos si se desea. 4. Para kiwis: cortar por la mitad y comer la pulpa con una cucharita, o pelar con un cuchillo y cortar en rodajas. 5. Para pomelos: cortar por la mitad y extraer los gajos, o comer con cuchara. Consumir directamente.",
    "originalBaseRecipeId": "ext_fruta_ctrica_mandarina_kiwi_naranja"
  },
  "p1_m0": {
    "name": "Tostada de Centeno con Aguacate y Atún",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682aff33e819fcc7a1a8d946.png",
    "calories": 366.5,
    "protein": 38.6,
    "carbs": 15.9,
    "fats": 14.6,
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
        "name": "Aguacate",
        "quantity": "50",
        "unit": "g",
        "calories": 85.5,
        "protein": 0.9000000000000001,
        "carbs": 0.8999999999999999,
        "fats": 8.7,
        "baseCalories": 1.71,
        "baseProtein": 0.018000000000000002,
        "baseCarbs": 0.018,
        "baseFats": 0.174,
        "nutritionReference": "CoFID 2021 14-386: Avocado, Hass, flesh only"
      },
      {
        "name": "Atún en Conserva",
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
      }
    ],
    "preparation": "1. Tostar el pan de centeno hasta que esté dorado y crujiente. 2. Mientras tanto, machacar o laminar el aguacate. 3. Extender el aguacate sobre la tostada. 4. Escurrir bien el atún y desmenuzarlo sobre el aguacate. Opcional: añadir un chorrito de zumo de limón sobre el aguacate para evitar que se oxide y un poco de pimienta negra.",
    "originalBaseRecipeId": "des_tostada_de_centeno_con_aguacate_y_atn",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 46
    }
  },
  "p1_m1": {
    "name": "Albóndigas de pavo con calabacín",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/albondigas-pavo-calabacin.jpg",
    "calories": 491.7,
    "protein": 60.50000000000001,
    "carbs": 16.65,
    "fats": 17.65,
    "ingredients": [
      {
        "name": "Pechuga de pavo",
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
        "name": "Calabacín",
        "quantity": "125",
        "unit": "g",
        "calories": 37.5,
        "protein": 2.5,
        "carbs": 6.25,
        "fats": 0.25,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Tomate",
        "quantity": "200",
        "unit": "g",
        "calories": 60,
        "protein": 4,
        "carbs": 10,
        "fats": 0.4,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Queso parmesano",
        "quantity": "20",
        "unit": "g",
        "calories": 70,
        "protein": 5,
        "carbs": 0.4,
        "fats": 5,
        "baseCalories": 3.5,
        "baseProtein": 0.25,
        "baseCarbs": 0.02,
        "baseFats": 0.25
      },
      {
        "name": "Aceite de oliva virgen extra",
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
    "preparation": "1. Picar el pavo o usar pavo picado 100%, formar bolitas y dorarlas con el aceite. 2. Añadir tomate triturado y cocinar tapado hasta que el pavo esté hecho. 3. Incorporar el calabacín en tiras al final y servir con parmesano.",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 21
    }
  },
  "p1_m2": {
    "name": "Calabacín con Cebolla a la Plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afc8e9b8ed35d8e7cbb0e.png",
    "calories": 119.702,
    "protein": 5.0208,
    "carbs": 12.5774,
    "fats": 5.50652,
    "ingredients": [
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
      },
      {
        "name": "Sal",
        "quantity": "1",
        "unit": "g",
        "nutritionReference": "CoFID 2021 17-367: Salt; valores por 100 g",
        "baseCalories": 0,
        "calories": 0,
        "baseProtein": 0,
        "protein": 0,
        "baseCarbs": 0,
        "carbs": 0,
        "baseFats": 0,
        "fats": 0
      },
      {
        "name": "Pimienta",
        "quantity": "0.2",
        "unit": "g",
        "nutritionReference": "USDA SR Legacy FDC 170931, pimienta negra; CH disponibles sin fibra",
        "baseCalories": 2.51,
        "calories": 0.502,
        "baseProtein": 0.10400000000000001,
        "protein": 0.020800000000000003,
        "baseCarbs": 0.387,
        "carbs": 0.07740000000000001,
        "baseFats": 0.0326,
        "fats": 0.00652
      }
    ],
    "preparation": "1. Lavar el calabacín y cortarlo en rodajas de aproximadamente 0.5 a 1 cm de grosor. Pelar y cortar la cebolla en juliana o rodajas. 2. Calentar una plancha o sartén grande con un chorrito de aceite de oliva a fuego medio-alto. 3. Colocar las rodajas de calabacín y la cebolla sobre la plancha caliente. Cocinar durante 3-5 minutos por cada lado, o hasta que estén tiernos y presenten marcas doradas de la plancha. 4. Sazonar con sal, pimienta y opcionalmente un poco de ajo en polvo u orégano durante la cocción o al final.",
    "originalBaseRecipeId": "pp_calabacn_con_cebolla_a_la_plancha",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 94
    }
  },
  "p1_m3": {
    "name": "Revuelto de Huevos con Espárragos Trigueros",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f019a532eaa9f6977a78c.png",
    "calories": 249.702,
    "protein": 15.5208,
    "carbs": 6.1774,
    "fats": 18.00652,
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
      },
      {
        "name": "Sal",
        "quantity": "1",
        "unit": "g",
        "nutritionReference": "CoFID 2021 17-367: Salt; valores por 100 g",
        "baseCalories": 0,
        "calories": 0,
        "baseProtein": 0,
        "protein": 0,
        "baseCarbs": 0,
        "carbs": 0,
        "baseFats": 0,
        "fats": 0
      },
      {
        "name": "Pimienta",
        "quantity": "0.2",
        "unit": "g",
        "nutritionReference": "USDA SR Legacy FDC 170931, pimienta negra; CH disponibles sin fibra",
        "baseCalories": 2.51,
        "calories": 0.502,
        "baseProtein": 0.10400000000000001,
        "protein": 0.020800000000000003,
        "baseCarbs": 0.387,
        "carbs": 0.07740000000000001,
        "baseFats": 0.0326,
        "fats": 0.00652
      }
    ],
    "preparation": "1. Lavar los espárragos trigueros y cortar la parte inferior más dura del tallo. Trocear los espárragos en trozos de unos 2-3 cm. 2. Batir los huevos en un bol con una pizca de sal y pimienta. 3. Calentar un poco de aceite de oliva en una sartén a fuego medio. Añadir los espárragos troceados y saltear durante 3-5 minutos, o hasta que estén tiernos pero aún crujientes. 4. Verter los huevos batidos sobre los espárragos en la sartén. 5. Remover suavemente con una espátula, mezclando los huevos con los espárragos, hasta que los huevos estén cuajados al gusto.",
    "originalBaseRecipeId": "ac_revuelto_de_huevos_con_esprragos_trigueros",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 114
    }
  },
  "p1_m4": {
    "name": "Yogur Protéico con Frutos Rojos y Secos",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afea2b91eb35e413d4ab6.png",
    "calories": 251,
    "protein": 9,
    "carbs": 25,
    "fats": 13,
    "ingredients": [
      {
        "name": "Yogur Protéico",
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 125,
        "protein": 6.25,
        "carbs": 12.5,
        "fats": 5,
        "baseCalories": 125,
        "baseProtein": 6.25,
        "baseCarbs": 12.5,
        "baseFats": 5
      },
      {
        "name": "Frutos Rojos",
        "quantity": "60",
        "unit": "g",
        "calories": 36,
        "protein": 0.3,
        "carbs": 9,
        "fats": 0.12,
        "baseCalories": 0.6,
        "baseProtein": 0.005,
        "baseCarbs": 0.15,
        "baseFats": 0.002
      },
      {
        "name": "Frutos Secos",
        "quantity": "20",
        "unit": "g",
        "calories": 90,
        "protein": 2,
        "carbs": 3,
        "fats": 8,
        "baseCalories": 4.5,
        "baseProtein": 0.1,
        "baseCarbs": 0.15,
        "baseFats": 0.4
      }
    ],
    "preparation": "1. En un bol, verter el yogur proteico. 2. Añadir los frutos rojos frescos o descongelados. 3. Espolvorear con los frutos secos troceados por encima. Servir inmediatamente.",
    "originalBaseRecipeId": "ext_yogur_protico_con_frutos_rojos_y_secos"
  },
  "p2_m0": {
    "name": "Tostada de Centeno con Huevo y Aguacate",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687a695da648331355d3b0b2.png",
    "calories": 382,
    "protein": 12,
    "carbs": 20,
    "fats": 28,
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
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 77.5,
        "protein": 6.5,
        "carbs": 0.55,
        "fats": 5.5,
        "baseCalories": 77.5,
        "baseProtein": 6.5,
        "baseCarbs": 0.55,
        "baseFats": 5.5
      },
      {
        "name": "Aguacate",
        "quantity": "30",
        "unit": "g",
        "calories": 135,
        "protein": 3,
        "carbs": 4.5,
        "fats": 12,
        "baseCalories": 4.5,
        "baseProtein": 0.1,
        "baseCarbs": 0.15,
        "baseFats": 0.4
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
    "preparation": "1. Tostar el pan de centeno. 2. Cocinar los huevos al gusto (revueltos, pochados, a la plancha). 3. Machacar el aguacate sobre las tostadas y añadir aceite y especias.",
    "originalBaseRecipeId": "des_tostada_de_centeno_con_huevo_y_aguacate"
  },
  "p2_m1": {
    "name": "Potaje de Garbanzos con Espinacas y Bacalao",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6922cfb06984f10e4539887a.png",
    "preparation": "1. Sofreír cebolla y ajo. 2. Añadir espinacas y rehogar. 3. Añadir garbanzos y caldo (o agua). Cocer 10 min. 4. Añadir el bacalao desmigado y cocer 5 min más. 5. Servir con huevo duro picado.",
    "ingredients": [
      {
        "name": "Garbanzos Cocidos",
        "quantity": "125",
        "unit": "g",
        "baseCalories": 1.29,
        "baseProtein": 0.084,
        "baseCarbs": 0.18300000000000002,
        "baseFats": 0.03,
        "nutrientSource": "CoFID 2021 13-670 · Beans, chick peas, canned, re-heated, drained",
        "weighing": "crudo, parte comestible",
        "calories": 161.25,
        "protein": 10.5,
        "carbs": 22.875000000000004,
        "fats": 3.75
      },
      {
        "name": "Bacalao Desalado",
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
        "name": "Espinacas",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.16,
        "baseProtein": 0.026000000000000002,
        "baseCarbs": 0.002,
        "baseFats": 0.006,
        "nutrientSource": "CoFID 2021 13-521 · Spinach, baby, raw",
        "weighing": "crudo, parte comestible",
        "calories": 16,
        "protein": 2.6,
        "carbs": 0.2,
        "fats": 0.6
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
        "carbs": 4,
        "fats": 0.05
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
        "name": "Huevo Cocido",
        "quantity": "1",
        "unit": "ud",
        "baseCalories": 78.6,
        "baseProtein": 7.56,
        "baseCarbs": 0,
        "baseFats": 5.3999999999999995,
        "nutrientSource": "CoFID 2021 12-937 · Eggs, chicken, whole, raw",
        "weighing": "crudo, parte comestible",
        "gramsPerUnit": 60,
        "calories": 78.6,
        "protein": 7.56,
        "carbs": 0,
        "fats": 5.3999999999999995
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
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 83
    },
    "calories": 561.24,
    "protein": 63.39700000000001,
    "carbs": 27.564000000000004,
    "fats": 20.813000000000002
  },
  "p2_m2": {
    "name": "Patata con brócoli y pollo asado",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687de454838c601605b6e271.png",
    "calories": 453,
    "protein": 47,
    "carbs": 26,
    "fats": 16,
    "ingredients": [
      {
        "name": "Patata",
        "quantity": "100",
        "unit": "g",
        "calories": 80,
        "protein": 2,
        "carbs": 18,
        "fats": 0,
        "baseCalories": 0.8,
        "baseProtein": 0.02,
        "baseCarbs": 0.18,
        "baseFats": 0
      },
      {
        "name": "Brócoli",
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
        "name": "Pechuga de Pollo",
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
    "preparation": "1. Cocer la patata y el brócoli al vapor o en agua hirviendo hasta que estén tiernos. 2. Cocinar la pechuga de pollo a la plancha o asada al horno, sazonada al gusto. 3. Servir la patata y el brócoli como base y colocar el pollo troceado por encima. Aliñar con aceite de oliva y especias si se desea.",
    "originalBaseRecipeId": "cc_patata_con_brcoli_y_pollo_asado"
  },
  "p2_m3": {
    "name": "Fruta Densa (Plátano, Manzana)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe4bb91eb325b93d4a82.png",
    "calories": 90,
    "protein": 1,
    "carbs": 23,
    "fats": 0,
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
    "preparation": "1. Seleccionar la fruta densa de preferencia (plátano, manzana, pera, etc.). 2. Para plátanos: pelar la piel y consumir directamente. 3. Para manzanas o peras: lavar bien la fruta. Se puede consumir con piel (rica en fibra) o pelada, según preferencia. Se puede comer entera a mordiscos o cortada en trozos.",
    "originalBaseRecipeId": "ext_fruta_densa_pltano_manzana"
  },
  "p2_m4": {
    "name": "Frutos Secos (Mezcla)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68525c0b1d27cfeb580a55f7.png",
    "calories": 135,
    "protein": 3,
    "carbs": 5,
    "fats": 12,
    "ingredients": [
      {
        "name": "Anacardos",
        "quantity": "10",
        "unit": "g",
        "calories": 45,
        "protein": 1,
        "carbs": 1.5,
        "fats": 4,
        "baseCalories": 4.5,
        "baseProtein": 0.1,
        "baseCarbs": 0.15,
        "baseFats": 0.4
      },
      {
        "name": "Almendras",
        "quantity": "10",
        "unit": "g",
        "calories": 45,
        "protein": 1,
        "carbs": 1.5,
        "fats": 4,
        "baseCalories": 4.5,
        "baseProtein": 0.1,
        "baseCarbs": 0.15,
        "baseFats": 0.4
      },
      {
        "name": "Nueces",
        "quantity": "10",
        "unit": "g",
        "calories": 45,
        "protein": 1,
        "carbs": 1.5,
        "fats": 4,
        "baseCalories": 4.5,
        "baseProtein": 0.1,
        "baseCarbs": 0.15,
        "baseFats": 0.4
      }
    ],
    "preparation": "Consumir directamente como un snack energético y nutritivo. Se puede tomar un puñado (ej. 25-30g) o ajustar la cantidad según las necesidades calóricas.",
    "originalBaseRecipeId": "ext_frutos_secos_mezcla"
  },
  "p3_m0": {
    "name": "Tostada de Centeno con Huevo y Queso Cottage",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682ad5cf9b8ed31c657c80e8.png",
    "calories": 374,
    "protein": 22,
    "carbs": 18,
    "fats": 24,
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
        "name": "Huevo",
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
        "name": "Queso Cottage",
        "quantity": "50",
        "unit": "g",
        "calories": 50,
        "protein": 6,
        "carbs": 2,
        "fats": 2,
        "baseCalories": 1,
        "baseProtein": 0.12,
        "baseCarbs": 0.04,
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
    "preparation": "1. Tostar el pan de centeno. 2. Cocinar los huevos al gusto (revueltos, pochados, a la plancha). 3. Untar el queso cottage sobre las tostadas. 4. Añadir el aguacate laminado (si se usa en la receta ajustada) y los huevos encima.",
    "originalBaseRecipeId": "des_tostada_de_centeno_con_huevo_y_queso_cottage"
  },
  "p3_m1": {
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
        "baseCarbs": 0,
        "baseFats": 0.011000000000000001,
        "nutrientSource": "CoFID 2021 18-290 · Chicken, light meat, raw",
        "weighing": "crudo, parte comestible",
        "calories": 212,
        "protein": 48,
        "carbs": 0,
        "fats": 2.2
      },
      {
        "name": "Espárragos verdes",
        "quantity": "150",
        "unit": "g",
        "baseCalories": 0.25,
        "baseProtein": 0.028999999999999998,
        "baseCarbs": 0.02,
        "baseFats": 0.006,
        "nutrientSource": "CoFID 2021 13-157 · Asparagus, raw",
        "weighing": "crudo, parte comestible",
        "calories": 37.5,
        "protein": 4.35,
        "carbs": 3,
        "fats": 0.9
      },
      {
        "name": "Espinacas",
        "quantity": "150",
        "unit": "g",
        "baseCalories": 0.16,
        "baseProtein": 0.026000000000000002,
        "baseCarbs": 0.002,
        "baseFats": 0.006,
        "nutrientSource": "CoFID 2021 13-521 · Spinach, baby, raw",
        "weighing": "crudo, parte comestible",
        "calories": 24,
        "protein": 3.9000000000000004,
        "carbs": 0.3,
        "fats": 0.9
      },
      {
        "name": "Zumo de limón",
        "quantity": "20",
        "unit": "g",
        "baseCalories": 0.07,
        "baseProtein": 0.003,
        "baseCarbs": 0.016,
        "baseFats": 0,
        "nutrientSource": "CoFID 2021 14-277 · Lemon juice, fresh",
        "weighing": "crudo, parte comestible",
        "calories": 1.4000000000000001,
        "protein": 0.06,
        "carbs": 0.32,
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
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 13
    },
    "calories": 364.79999999999995,
    "protein": 56.31,
    "carbs": 3.6199999999999997,
    "fats": 13.99
  },
  "p3_m3": {
    "name": "Pollo al curry thai con arroz",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684ef8924d606648e7332262.png",
    "calories": 672,
    "protein": 66,
    "carbs": 53,
    "fats": 20,
    "ingredients": [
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
        "name": "Arroz Integral",
        "quantity": "60",
        "unit": "g",
        "calories": 219,
        "protein": 7.199999999999999,
        "carbs": 45,
        "fats": 1.2,
        "baseCalories": 3.65,
        "baseProtein": 0.11999999999999998,
        "baseCarbs": 0.75,
        "baseFats": 0.02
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
    "preparation": "1. Cortar el pollo en trozos de bocado. Picar la cebolla y cortar la zanahoria en rodajas finas o bastones. 2. En una sartén grande o wok, calentar un poco de aceite y saltear la cebolla y zanahoria hasta que la cebolla esté transparente. 3. Añadir el pollo y cocinar hasta que se dore por todos lados. 4. Incorporar la pasta de curry thai (ajustar cantidad según el picante deseado) y cocinar por 1 minuto, removiendo para que se impregnen los sabores. 5. Verter la leche de coco y llevar a ebullición suave. Reducir el fuego y cocinar a fuego lento durante 10-15 minutos, o hasta que el pollo esté tierno y la salsa haya espesado ligeramente. Sazonar con sal si es necesario. 6. Servir el pollo al curry caliente sobre una cama de arroz integral cocido. Opcional: decorar con cilantro fresco picado.",
    "originalBaseRecipeId": "cc_pollo_al_curry_thai_con_arroz"
  },
  "p3_m4": {
    "name": "Yogur Protéico (Sabores, Natural...)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afd789b8ed38b127cbc09.png",
    "calories": 125,
    "protein": 6,
    "carbs": 13,
    "fats": 5,
    "ingredients": [
      {
        "name": "Yogur Protéico",
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 125,
        "protein": 6.25,
        "carbs": 12.5,
        "fats": 5,
        "baseCalories": 125,
        "baseProtein": 6.25,
        "baseCarbs": 12.5,
        "baseFats": 5
      }
    ],
    "preparation": "1. Seleccionar el yogur proteico de preferencia (natural o con sabores). 2. Abrir el envase. 3. Consumir directamente con una cuchara. Opcional: se puede acompañar de frutas frescas troceadas, frutos secos, semillas o un poco de miel o edulcorante si es natural y se desea endulzar.",
    "originalBaseRecipeId": "ext_yogur_protico_sabores_natural"
  },
  "p3_m5": {
    "name": "Fruta Densa (Plátano, Manzana)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe4bb91eb325b93d4a82.png",
    "calories": 72,
    "protein": 1,
    "carbs": 18,
    "fats": 0,
    "ingredients": [
      {
        "name": "Plátano",
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 72,
        "protein": 0.6,
        "carbs": 18,
        "fats": 0.24,
        "baseCalories": 72,
        "baseProtein": 0.6,
        "baseCarbs": 18,
        "baseFats": 0.24
      }
    ],
    "preparation": "1. Seleccionar la fruta densa de preferencia (plátano, manzana, pera, etc.). 2. Para plátanos: pelar la piel y consumir directamente. 3. Para manzanas o peras: lavar bien la fruta. Se puede consumir con piel (rica en fibra) o pelada, según preferencia. Se puede comer entera a mordiscos o cortada en trozos.",
    "originalBaseRecipeId": "ext_fruta_densa_pltano_manzana"
  },
  "p4_m0": {
    "name": "Tortitas de Avena con Frutos Rojos",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682ad5d9e819fce58fa8a30c.png",
    "calories": 408,
    "protein": 28,
    "carbs": 56,
    "fats": 8,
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
        "quantity": "125",
        "unit": "g",
        "calories": 65,
        "protein": 13.75,
        "carbs": 0.8749999999999999,
        "fats": 0.25,
        "baseCalories": 0.52,
        "baseProtein": 0.11,
        "baseCarbs": 0.006999999999999999,
        "baseFats": 0.002
      },
      {
        "name": "Huevo",
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 77.5,
        "protein": 6.5,
        "carbs": 0.55,
        "fats": 5.5,
        "baseCalories": 77.5,
        "baseProtein": 6.5,
        "baseCarbs": 0.55,
        "baseFats": 5.5
      },
      {
        "name": "Frutos Rojos",
        "quantity": "100",
        "unit": "g",
        "calories": 60,
        "protein": 0.5,
        "carbs": 15,
        "fats": 0.2,
        "baseCalories": 0.6,
        "baseProtein": 0.005,
        "baseCarbs": 0.15,
        "baseFats": 0.002
      },
      {
        "name": "Leche",
        "quantity": "50",
        "unit": "g",
        "calories": 23,
        "protein": 1.7000000000000002,
        "carbs": 2.4,
        "fats": 0.8,
        "baseCalories": 0.46,
        "baseProtein": 0.034,
        "baseCarbs": 0.048,
        "baseFats": 0.016
      }
    ],
    "preparation": "1. Mezclar la harina de avena, claras de huevo, y huevo entero (si se usa) con un poco de leche o bebida vegetal hasta obtener una masa homogénea. 2. Cocinar las tortitas en una sartén antiadherente caliente por ambos lados hasta que estén doradas. 3. Servir con los frutos rojos por encima."
  },
  "p4_m1": {
    "name": "Estofado de Lentejas con Verduras y Costilla",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6922cf648c174dc51742182c.png",
    "calories": 487,
    "protein": 40,
    "carbs": 32,
    "fats": 20,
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
        "quantity": "125",
        "unit": "g",
        "calories": 275,
        "protein": 27.5,
        "carbs": 0,
        "fats": 17.5,
        "baseCalories": 2.2,
        "baseProtein": 0.22,
        "baseCarbs": 0,
        "baseFats": 0.14
      },
      {
        "name": "Zanahoria",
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
        "name": "Pimiento Rojo",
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
        "name": "Cebolla",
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
        "name": "Ajo",
        "quantity": "5",
        "unit": "g",
        "calories": 1.5,
        "protein": 0.1,
        "carbs": 0.25,
        "fats": 0.01,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Agua",
        "quantity": "200",
        "unit": "g",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0
      },
      {
        "name": "Laurel",
        "quantity": "1",
        "unit": "g",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0
      },
      {
        "name": "Pimentón",
        "quantity": "1",
        "unit": "g",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0
      }
    ],
    "preparation": "1. Sofreír la costilla troceada hasta dorar. 2. Añadir las verduras picadas y pochar. 3. Añadir las lentejas (si son de bote, lavadas; si son secas, remojadas) y cubrir con agua/caldo. 4. Cocer hasta que todo esté tierno. Sazonar con laurel y pimentón."
  },
  "p4_m2": {
    "name": "Crema de Verduras Variadas",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cd68425d68cc771ebd10a.png",
    "calories": 120,
    "protein": 7,
    "carbs": 15,
    "fats": 3,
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
        "name": "Tomate",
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
        "name": "Cebolla",
        "quantity": "75",
        "unit": "g",
        "calories": 75,
        "protein": 3.75,
        "carbs": 7.5,
        "fats": 3,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
      }
    ],
    "preparation": "1. Puedes comprar una crema preparada o bien cocinar unas cuantas verduras en una olla."
  },
  "p4_m3": {
    "name": "Merluza a la Plancha",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b66b6dad027629d2f1e944.png",
    "calories": 364,
    "protein": 56,
    "carbs": 0,
    "fats": 13,
    "ingredients": [
      {
        "name": "Filete de Merluza",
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
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0
      },
      {
        "name": "Pimienta",
        "quantity": "1",
        "unit": "g",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "baseCalories": 0,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0
      }
    ],
    "preparation": "1. Sazonar los filetes o rodajas de merluza con sal, pimienta y opcionalmente un poco de ajo en polvo o perejil picado. 2. Calentar una plancha o sartén antiadherente a fuego medio-alto con un chorrito de aceite de oliva virgen extra. 3. Cuando el aceite esté caliente, colocar la merluza en la plancha. Cocinar durante unos 3-5 minutos por cada lado, dependiendo del grosor del pescado, hasta que esté opaca, bien cocida por dentro y se desmenuce fácilmente con un tenedor. 4. Servir inmediatamente, opcionalmente con un chorrito de zumo de limón fresco por encima."
  },
  "p4_m4": {
    "name": "Onza de Chocolate 85%",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b51011eba487f7273f1096.png",
    "calories": 110,
    "protein": 1,
    "carbs": 6,
    "fats": 8,
    "ingredients": [
      {
        "name": "Chocolate 85%",
        "quantity": "20",
        "unit": "g",
        "calories": 110,
        "protein": 1.2,
        "carbs": 6,
        "fats": 8,
        "baseCalories": 5.5,
        "baseProtein": 0.06,
        "baseCarbs": 0.3,
        "baseFats": 0.4
      }
    ],
    "preparation": "Consumir directamente."
  },
  "nov27_libre1_yogur": {
    "name": "Yogur Griego Desnatado con Proteína en Polvo",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68e7efa6d27b18380fc8e8fd.png",
    "preparation": "1. Mezclar el yogur griego con la proteína en polvo en un bol hasta que esté bien integrado y sin grumos.",
    "ingredients": [
      {
        "name": "Yogur Griego Desnatado",
        "quantity": "125",
        "unit": "g",
        "nutritionReference": "Etiqueta oficial FAGE Total 0%, 54 kcal, 10,3 P, 3 CH, 0,1 G por 100 g; https://es.fage/productos/fage-total-0",
        "baseCalories": 0.54,
        "calories": 67.5,
        "baseProtein": 0.103,
        "protein": 12.875,
        "baseCarbs": 0.03,
        "carbs": 3.75,
        "baseFats": 0.001,
        "fats": 0.125
      },
      {
        "name": "Proteína en Polvo",
        "quantity": "20",
        "unit": "g",
        "nutritionReference": "Base del plan vigente verificado",
        "baseCalories": 3.8,
        "calories": 76,
        "baseProtein": 0.8,
        "protein": 16,
        "baseCarbs": 0.05,
        "carbs": 1,
        "baseFats": 0.04,
        "fats": 0.8
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 58
    },
    "notes": "Elegir yogur griego desnatado tipo FAGE 0%. Proteína en polvo medida en gramos.",
    "calories": 143.5,
    "protein": 28.875,
    "carbs": 4.75,
    "fats": 0.925
  }
};
const dailyMenus = [
  {
    "name": "Libre 1",
    "targetMacros": {
      "calories": 1500,
      "protein": 126.2,
      "carbs": 97.6,
      "fats": 69.1
    },
    "baselineTotals": {
      "calories": 1532,
      "protein": 126.175,
      "carbs": 97.59,
      "fats": 69.125
    },
    "desayuno": [
      "p0_m0"
    ],
    "comida": [
      "p0_m1"
    ],
    "cena": [
      "p0_m2"
    ],
    "extra": [
      "nov27_libre1_yogur",
      "p0_m4"
    ]
  },
  {
    "name": "Libre 2",
    "targetMacros": {
      "calories": 1500,
      "protein": 128.6,
      "carbs": 76.3,
      "fats": 68.8
    },
    "baselineTotals": {
      "calories": 1478.604,
      "protein": 128.64159999999998,
      "carbs": 76.3048,
      "fats": 68.76304
    },
    "desayuno": [
      "p1_m0"
    ],
    "comida": [
      "p1_m1"
    ],
    "cena": [
      "p1_m2",
      "p1_m3"
    ],
    "extra": [
      "p1_m4"
    ]
  },
  {
    "name": "Entreno 1",
    "targetMacros": {
      "calories": 1622,
      "protein": 126,
      "carbs": 100,
      "fats": 78
    },
    "baselineTotals": {
      "calories": 1621.54,
      "protein": 126.34700000000001,
      "carbs": 100.114,
      "fats": 77.813
    },
    "desayuno": [
      "p2_m0"
    ],
    "comida": [
      "p2_m1"
    ],
    "cena": [
      "p2_m2"
    ],
    "extra": [
      "p2_m3",
      "p2_m4"
    ]
  },
  {
    "name": "Entreno 2",
    "targetMacros": {
      "calories": 1609,
      "protein": 151,
      "carbs": 105,
      "fats": 63
    },
    "baselineTotals": {
      "calories": 1608.6,
      "protein": 151.06,
      "carbs": 104.72,
      "fats": 62.63
    },
    "desayuno": [
      "p3_m0"
    ],
    "comida": [
      "p3_m1"
    ],
    "cena": [
      "p3_m3"
    ],
    "extra": [
      "p3_m4",
      "p3_m5"
    ]
  },
  {
    "name": "Extras INVIERNO",
    "targetMacros": {
      "calories": 1650,
      "protein": 150,
      "carbs": 120
    },
    "baselineTotals": {
      "calories": 1489,
      "protein": 133,
      "carbs": 110,
      "fats": 52
    },
    "desayuno": [
      "p4_m0"
    ],
    "comida": [
      "p4_m1"
    ],
    "cena": [
      "p4_m2",
      "p4_m3"
    ],
    "extra": [
      "p4_m4"
    ]
  }
];
