// Titulo: Plan de Alimentación
// Ajuste 10/12/2026: dos comidas renovadas con recetas completas de NUTR_DATA; kcal diarias conservadas (diferencia <1 kcal).
const foodDatabase = {
  "p0_m0": {
    "name": "Tostada de Centeno con Huevo y Queso Cottage",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682ad5cf9b8ed31c657c80e8.png",
    "calories": 354,
    "protein": 20.3,
    "carbs": 33.4,
    "fats": 15.1,
    "ingredients": [
      {
        "name": "Tostada de Pan de Centeno",
        "quantity": "2",
        "unit": "rebanada(s)",
        "calories": 162,
        "protein": 5.4,
        "carbs": 30,
        "fats": 1.8,
        "baseCalories": 81,
        "baseProtein": 2.7,
        "baseCarbs": 15,
        "baseFats": 0.9
      },
      {
        "name": "Huevo",
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 77.5,
        "protein": 6.5,
        "carbs": 0.6,
        "fats": 5.5,
        "baseCalories": 77.5,
        "baseProtein": 6.5,
        "baseCarbs": 0.55,
        "baseFats": 5.5
      },
      {
        "name": "Queso Cottage",
        "quantity": "70",
        "unit": "g",
        "calories": 70,
        "protein": 8.4,
        "carbs": 2.8,
        "fats": 2.8,
        "baseCalories": 1,
        "baseProtein": 0.12,
        "baseCarbs": 0.04,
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
      }
    ],
    "preparation": "1. Tostar el pan de centeno. 2. Cocinar los huevos al gusto (revueltos, pochados, a la plancha). 3. Untar el queso cottage sobre las tostadas. 4. Añadir el aguacate laminado (si se usa en la receta ajustada) y los huevos encima.",
    "originalBaseRecipeId": "des_tostada_de_centeno_con_huevo_y_queso_cottage"
  },
  "p0_m2": {
    "name": "Boniato asado con ensalada de tomate",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684efcd1f6c48df26aa5ba5b.png",
    "calories": 309.12,
    "protein": 10.4928,
    "carbs": 53.0053,
    "fats": 5.87,
    "ingredients": [
      {
        "name": "Boniato",
        "quantity": "175",
        "unit": "g",
        "calories": 157.5,
        "protein": 3.5,
        "carbs": 35,
        "fats": 0.17500000000000002,
        "baseCalories": 0.9,
        "baseProtein": 0.02,
        "baseCarbs": 0.2,
        "baseFats": 0.001
      },
      {
        "name": "Tomate",
        "quantity": "280",
        "unit": "g",
        "calories": 84,
        "protein": 5.6000000000000005,
        "carbs": 14,
        "fats": 0.56,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      },
      {
        "name": "Cebolla",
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
        "fats": 0.015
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
        "fats": 0
      },
      {
        "name": "Sal",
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
    "preparation": "1. Precalentar el horno a 200°C (390°F). Lavar bien el boniato, pincharlo varias veces con un tenedor para que no reviente durante la cocción. 2. Asar el boniato entero directamente sobre la rejilla del horno o en una bandeja durante 45-60 minutos, o hasta que esté tierno al pincharlo. 3. Mientras se asa el boniato, preparar la ensalada: lavar y cortar el tomate en dados pequeños. Picar la cebolla y el ajo muy finamente. 4. En un bol, mezclar el tomate, la cebolla y el ajo. Aliñar con aceite de oliva virgen extra, vinagre y sal al gusto. 5. Una vez el boniato esté asado y tierno, sacarlo del horno, dejarlo templar unos minutos, y luego abrirlo por la mitad a lo largo. Servirlo caliente o templado, acompañado de la ensalada de tomate.",
    "originalBaseRecipeId": "pp_boniato_asado_con_ensalada_de_tomate"
  },
  "p0_m3": {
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
        "protein": 56,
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
      }
    ],
    "preparation": "1. Sazonar los filetes o rodajas de merluza con sal, pimienta y opcionalmente un poco de ajo en polvo o perejil picado. 2. Calentar una plancha o sartén antiadherente a fuego medio-alto con un chorrito de aceite de oliva virgen extra. 3. Cuando el aceite esté caliente, colocar la merluza en la plancha. Cocinar durante unos 3-5 minutos por cada lado, dependiendo del grosor del pescado, hasta que esté opaca, bien cocida por dentro y se desmenuce fácilmente con un tenedor. 4. Servir inmediatamente, opcionalmente con un chorrito de zumo de limón fresco por encima.",
    "originalBaseRecipeId": "ac_merluza_a_la_plancha"
  },
  "p0_m4": {
    "name": "Fruta Cítrica (Mandarina, Kiwi, Naranja...)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afd3d0ed506305442ffe4.png",
    "calories": 45,
    "protein": 0.4,
    "carbs": 11.2,
    "fats": 0.2,
    "ingredients": [
      {
        "name": "Kiwi",
        "quantity": "1",
        "unit": "unidad(es)",
        "calories": 45,
        "protein": 0.4,
        "carbs": 11.2,
        "fats": 0.2,
        "baseCalories": 45,
        "baseProtein": 0.375,
        "baseCarbs": 11.25,
        "baseFats": 0.15
      }
    ],
    "preparation": "1. Seleccionar la fruta cítrica de preferencia. 2. Lavar bien la fruta bajo el grifo. 3. Para mandarinas y naranjas: pelar la piel con las manos. 4. Para kiwis: cortar por la mitad y comer la pulpa con una cucharita.",
    "originalBaseRecipeId": "ext_fruta_ctrica_mandarina_kiwi_naranja"
  },
  "p0_m5": {
    "name": "Queso Fresco Batido con Frutos Rojos y Miel",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6879302d02da47667d446b43.png",
    "calories": 192.7,
    "protein": 24.765,
    "carbs": 23.1,
    "fats": 1.375,
    "ingredients": [
      {
        "name": "Queso Fresco Batido",
        "quantity": "250",
        "unit": "g",
        "calories": 140,
        "protein": 24,
        "carbs": 10,
        "fats": 1,
        "baseCalories": 0.56,
        "baseProtein": 0.096,
        "baseCarbs": 0.04,
        "baseFats": 0.004
      },
      {
        "name": "Frutos Rojos",
        "quantity": "75",
        "unit": "g",
        "calories": 37.5,
        "protein": 0.75,
        "carbs": 9,
        "fats": 0.375,
        "baseCalories": 0.5,
        "baseProtein": 0.01,
        "baseCarbs": 0.12,
        "baseFats": 0.005
      },
      {
        "name": "Miel Cruda",
        "quantity": "5",
        "unit": "g",
        "calories": 15.2,
        "protein": 0.015,
        "carbs": 4.1,
        "fats": 0,
        "baseCalories": 3.04,
        "baseProtein": 0.003,
        "baseCarbs": 0.82,
        "baseFats": 0
      }
    ],
    "preparation": "1. En un bol, verter el queso fresco. 2. Añadir los frutos rojos frescos o descongelados. 3. Echar la cantidad de miel acordada por encima.",
    "originalBaseRecipeId": "ext_queso_fresco_batido_con_frutos_rojos_y_miel"
  },
  "p1_m0": {
    "name": "Bol proteico de skyr, frutos rojos y avena",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/sin-cocina/bol-skyr-frutos-rojos-avena.jpg",
    "calories": 524,
    "protein": 59.2,
    "carbs": 53.5,
    "fats": 5.8,
    "ingredients": [
      {
        "name": "Skyr natural 0%",
        "quantity": "250",
        "unit": "g",
        "calories": 157.5,
        "protein": 27.5,
        "carbs": 10,
        "fats": 0.5,
        "baseCalories": 0.63,
        "baseProtein": 0.11,
        "baseCarbs": 0.04,
        "baseFats": 0.002
      },
      {
        "name": "Proteína whey",
        "quantity": "30",
        "unit": "g",
        "calories": 114,
        "protein": 24,
        "carbs": 1.5,
        "fats": 1.2,
        "baseCalories": 3.8,
        "baseProtein": 0.8,
        "baseCarbs": 0.05,
        "baseFats": 0.04
      },
      {
        "name": "Frutos rojos lavados",
        "quantity": "150",
        "unit": "g",
        "calories": 67.5,
        "protein": 1.2,
        "carbs": 12,
        "fats": 0.6,
        "baseCalories": 0.45,
        "baseProtein": 0.008,
        "baseCarbs": 0.08,
        "baseFats": 0.004
      },
      {
        "name": "Copos de avena",
        "quantity": "50",
        "unit": "g",
        "calories": 185,
        "protein": 6.5,
        "carbs": 30,
        "fats": 3.5,
        "baseCalories": 3.7,
        "baseProtein": 0.13,
        "baseCarbs": 0.6,
        "baseFats": 0.07
      }
    ],
    "preparation": "Poner el skyr en un bol, mezclar la proteína y añadir la avena y los frutos rojos. Se prepara en 3 minutos, sin fuego, cocina ni electrodomésticos."
  },
  "p1_m1": {
    "name": "Pimientos Salteados con Cebolla y Tomate Cherry.",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cd7144d6fb7451eb7bbf9.png",
    "calories": 104,
    "protein": 4,
    "carbs": 10,
    "fats": 5.4,
    "ingredients": [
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
        "name": "Tomate Cherry",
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
    "preparation": "1. Lavar las verduras y cortarlas a láminas finas a lo largo. 2. Poner un poco de aceite en una sartén y saltear las verduras.",
    "originalBaseRecipeId": "pp_pimientos_salteados_con_cebolla_y_tomate_cherry"
  },
  "p1_m2": {
    "name": "Revuelto de Huevos con Queso Habarti Light",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f0183653a2c532c17327c.png",
    "calories": 356,
    "protein": 26.7,
    "carbs": 1.6,
    "fats": 27.5,
    "ingredients": [
      {
        "name": "Huevos",
        "quantity": "3",
        "unit": "unidad(es)",
        "calories": 232.5,
        "protein": 19.5,
        "carbs": 1.6,
        "fats": 16.5,
        "baseCalories": 77.5,
        "baseProtein": 6.5,
        "baseCarbs": 0.55,
        "baseFats": 5.5
      },
      {
        "name": "Queso Habarti Light",
        "quantity": "30",
        "unit": "g",
        "calories": 78,
        "protein": 7.2,
        "carbs": 0,
        "fats": 6,
        "baseCalories": 2.6,
        "baseProtein": 0.24,
        "baseCarbs": 0,
        "baseFats": 0.2
      },
      {
        "name": "Aceite de Oliva",
        "quantity": "5",
        "unit": "g",
        "calories": 45,
        "protein": 0,
        "carbs": 0,
        "fats": 5,
        "baseCalories": 9,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1
      }
    ],
    "preparation": "1. Batir los huevos en un bol con una pizca de sal y pimienta. 2. Cortar el queso Havarti light en trocitos pequeños o rallarlo. 3. Calentar una sartén antiadherente a fuego medio con una pizca de aceite de oliva o mantequilla (opcional). 4. Verter los huevos batidos en la sartén caliente. Dejar que empiecen a cuajar ligeramente por los bordes. 5. Añadir los trocitos de queso Havarti light distribuyéndolos por encima de los huevos. 6. Remover suavemente con una espátula, llevando los bordes cuajados hacia el centro y permitiendo que la parte líquida fluya hacia los lados, hasta que los huevos estén cuajados al gusto y el queso esté derretido e integrado.",
    "originalBaseRecipeId": "ac_revuelto_de_huevos_con_queso_habarti_light"
  },
  "p1_m3": {
    "name": "Arroz Basmati con Pavo y Verduras",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/prueba-chatgpt/arroz-basmati-pavo-verduras.jpg",
    "calories": 672.7,
    "protein": 70.4,
    "carbs": 58.5,
    "fats": 14.84,
    "ingredients": [
      {
        "name": "Arroz Basmati en Crudo",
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
        "name": "Pechuga de Pavo",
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
        "name": "Calabacín",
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
        "name": "Zanahoria",
        "quantity": "220",
        "unit": "g",
        "calories": 66,
        "protein": 4.4,
        "carbs": 11,
        "fats": 0.44,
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
    "originalBaseRecipeId": "cc_arroz_basmati_con_pavo_y_verduras"
  },
  "p1_m4": {
    "name": "Fruta Densa (Plátano, Manzana, Pera)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe4bb91eb325b93d4a82.png",
    "calories": 45,
    "protein": 0.375,
    "carbs": 11.25,
    "fats": 0.15,
    "ingredients": [
      {
        "name": "Plátano",
        "quantity": "0.5",
        "unit": "ud",
        "calories": 45,
        "protein": 0.375,
        "carbs": 11.25,
        "fats": 0.15,
        "baseCalories": 90,
        "baseProtein": 0.75,
        "baseCarbs": 22.5,
        "baseFats": 0.3
      }
    ],
    "preparation": "1. Seleccionar la fruta densa de preferencia. 2. Para plátanos: pelar la piel y consumir directamente. 3. Para manzanas o peras: lavar bien la fruta. Se puede consumir con piel o pelada.",
    "originalBaseRecipeId": "ext_fruta_densa_pltano_manzana_pera"
  },
  "p2_m0": {
    "name": "Sandwich Vegetal de Atún",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cd60954a1880bed54596d.png",
    "calories": 311,
    "protein": 39.7,
    "carbs": 20,
    "fats": 6.1,
    "ingredients": [
      {
        "name": "Pan de Centeno",
        "quantity": "1",
        "unit": "rebanada(s)",
        "gramsPerUnit": 30,
        "calories": 81,
        "protein": 2.7,
        "carbs": 15,
        "fats": 0.9,
        "baseCalories": 81,
        "baseProtein": 2.7,
        "baseCarbs": 15,
        "baseFats": 0.9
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
        "name": "Lechuga",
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
      }
    ],
    "preparation": "1. Prepara un bocadillo con un par de rebanadas de Pan de Centeno. 2. Añade el Atún y opcionalmente tomate y lechuga.",
    "originalBaseRecipeId": "des_sandwich_vegetal_de_atn"
  },
  "p2_m3": {
    "name": "Quinoa con ternera y verduras",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/quinoa-ternera-verduras.jpg",
    "calories": 578.2,
    "protein": 37,
    "carbs": 44.5,
    "fats": 21,
    "ingredients": [
      {
        "name": "Quinoa",
        "quantity": "50",
        "unit": "g",
        "calories": 184,
        "protein": 7.000000000000001,
        "carbs": 32,
        "fats": 3,
        "baseCalories": 3.68,
        "baseProtein": 0.14,
        "baseCarbs": 0.64,
        "baseFats": 0.06
      },
      {
        "name": "Ternera magra",
        "quantity": "125",
        "unit": "g",
        "calories": 275,
        "protein": 25,
        "carbs": 0,
        "fats": 12.5,
        "baseCalories": 2.2,
        "baseProtein": 0.2,
        "baseCarbs": 0,
        "baseFats": 0.1
      },
      {
        "name": "Pimiento rojo",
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
    "originalBaseRecipeId": "cc_quinoa_con_ternera_y_verduras"
  },
  "p2_m4": {
    "name": "Batido Whey de Proteínas",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f021af6c48d41b5a5c003.png",
    "calories": 114,
    "protein": 24,
    "carbs": 1.5,
    "fats": 1.2,
    "ingredients": [
      {
        "name": "Proteína Whey en Polvo",
        "quantity": "30",
        "unit": "g",
        "calories": 114,
        "protein": 24,
        "carbs": 1.5,
        "fats": 1.2,
        "baseCalories": 3.8,
        "baseProtein": 0.8,
        "baseCarbs": 0.05,
        "baseFats": 0.04
      },
      {
        "name": "Agua",
        "quantity": "250",
        "unit": "ml",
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
    "preparation": "1. En un shaker, añadir la cantidad recomendada de proteína en polvo. 2. Añadir la cantidad de líquido deseada (unos 200-300 ml). 3. Cerrar bien el shaker. 4. Agitar enérgicamente durante unos 20-30 segundos hasta que el polvo esté completamente disuelto.",
    "originalBaseRecipeId": "ext_batido_whey_de_protenas"
  },
  "p2_m5": {
    "name": "Naranja con anacardos",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/naranja-anacardos.jpg",
    "calories": 135,
    "protein": 1.75,
    "carbs": 24,
    "fats": 4.3,
    "ingredients": [
      {
        "name": "Naranja",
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
      },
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
      }
    ],
    "preparation": "1. Pelar la naranja, separar los gajos y servir con los anacardos pesados.",
    "originalBaseRecipeId": "ext_naranja_con_anacardos"
  },
  "p3_ext": {
    "name": "Yogur Protéico (Sabores, Natural...)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afd789b8ed38b127cbc09.png",
    "calories": 108.5,
    "protein": 18.375,
    "carbs": 7,
    "fats": 0.525,
    "ingredients": [
      {
        "name": "Yogur Protéico",
        "quantity": "175",
        "unit": "g",
        "calories": 108.5,
        "protein": 18.375,
        "carbs": 7,
        "fats": 0.525,
        "baseCalories": 0.62,
        "baseProtein": 0.105,
        "baseCarbs": 0.04,
        "baseFats": 0.003
      }
    ],
    "preparation": "1. Seleccionar el yogur proteico de preferencia. 2. Abrir el envase. 3. Consumir directamente con una cuchara.",
    "originalBaseRecipeId": "ext_yogur_protico_sabores_natural"
  },
  "p3_m0": {
    "name": "Fajita con Revuelto de Jamón Dulce",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b51120eba48737da3f22f1.png",
    "calories": 255.5,
    "protein": 13.6,
    "carbs": 27.55,
    "fats": 9.5,
    "ingredients": [
      {
        "name": "Pan de Fajita",
        "quantity": "1",
        "unit": "unidad(es)",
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
        "quantity": "70",
        "unit": "g",
        "calories": 70,
        "protein": 3.5,
        "carbs": 7,
        "fats": 2.8,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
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
      }
    ],
    "preparation": "1. Preparar un revuelto con los huevos y el jamón dulce. 2. Rellenar la fajita caliente.",
    "originalBaseRecipeId": "des_fajita_con_revuelto_de_jamn_dulce"
  },
  "p3_m1": {
    "name": "Ensalada de Queso Fresco, Pavo y Nueces",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/699b499d20c03528200c03e2.png",
    "calories": 820.9,
    "protein": 70.25,
    "carbs": 16.2,
    "fats": 49.65,
    "ingredients": [
      {
        "name": "Canónigos o Lechuga",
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
        "name": "Queso Fresco",
        "quantity": "85",
        "unit": "g",
        "calories": 297.5,
        "protein": 21.25,
        "carbs": 1.7,
        "fats": 21.25,
        "baseCalories": 3.5,
        "baseProtein": 0.25,
        "baseCarbs": 0.02,
        "baseFats": 0.25
      },
      {
        "name": "Pechuga de Pavo",
        "quantity": "150",
        "unit": "g",
        "calories": 240,
        "protein": 42,
        "carbs": 0,
        "fats": 6,
        "baseCalories": 1.6,
        "baseProtein": 0.28,
        "baseCarbs": 0,
        "baseFats": 0.04
      },
      {
        "name": "Nueces",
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
        "name": "Tomates Cherry",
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
    "preparation": "1. Lavar los canónigos y los tomates cherry. 2. Cortar el queso fresco y el pavo en dados. 3. Trocear las nueces. 4. En un bol, mezclar todos los ingredientes. 5. Aliñar con una vinagreta suave.",
    "originalBaseRecipeId": "cc_ensalada_de_queso_fresco_pavo_y_nueces"
  },
  "p3_m2": {
    "name": "Bacalao con Pisto de Verduras",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69fee682bc1f77cc3522d18f.png",
    "calories": 330,
    "protein": 48,
    "carbs": 15,
    "fats": 6.6,
    "ingredients": [
      {
        "name": "Bacalao",
        "quantity": "150",
        "unit": "g",
        "calories": 240,
        "protein": 42,
        "carbs": 0,
        "fats": 6,
        "baseCalories": 1.6,
        "baseProtein": 0.28,
        "baseCarbs": 0,
        "baseFats": 0.04
      },
      {
        "name": "Pisto de Verduras",
        "quantity": "300",
        "unit": "g",
        "calories": 90,
        "protein": 6,
        "carbs": 15,
        "fats": 0.6,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002
      }
    ],
    "preparation": "1. Cocinar el bacalao a la plancha. 2. Servir sobre una base de pisto de verduras caliente.",
    "originalBaseRecipeId": "cc_bacalao_con_pisto_de_verduras"
  },
  "p3_ext2": {
    "name": "Tortitas de Legumbres (Mercadona)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682affdd9b8ed3082d7cbefc.png",
    "calories": 32,
    "protein": 1.6,
    "carbs": 3.2,
    "fats": 1.28,
    "ingredients": [
      {
        "name": "Tortitas de Legumbres",
        "quantity": "4",
        "unit": "unidad(es)",
        "calories": 32,
        "protein": 1.6,
        "carbs": 3.2,
        "fats": 1.28,
        "baseCalories": 8,
        "baseProtein": 0.4,
        "baseCarbs": 0.8,
        "baseFats": 0.32
      }
    ],
    "preparation": "1. Abrir el paquete de tortitas de legumbres. 2. Consumir directamente como snack crujiente. Son ideales para picar entre horas.",
    "originalBaseRecipeId": "ext_tortitas_de_legumbres_mercadona"
  },
  "p0_m1": {
    "name": "Solomillo de Ternera con Pimientos Salteados",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/699b48a055d8bc3caf4b1f0b.png",
    "preparation": "1. Cortar los pimientos y la cebolla en tiras. 2. Saltear las verduras en una sartén con aceite hasta que estén tiernas. 3. Cocinar el solomillo de ternera a la plancha al punto deseado. 4. Servir el solomillo acompañado de los pimientos salteados.",
    "ingredients": [
      {
        "name": "Solomillo de Ternera",
        "quantity": "200",
        "unit": "g",
        "calories": 260,
        "protein": 42,
        "carbs": 0,
        "fats": 10,
        "baseCalories": 1.3,
        "baseProtein": 0.21,
        "baseCarbs": 0,
        "baseFats": 0.05
      },
      {
        "name": "Pimiento Rojo",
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
        "name": "Pimiento Verde",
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
        "name": "Cebolla",
        "quantity": "35",
        "unit": "g",
        "calories": 10.5,
        "protein": 0.7000000000000001,
        "carbs": 1.75,
        "fats": 0.07,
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
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 150
    },
    "calories": 433.9,
    "protein": 47.7,
    "carbs": 14.25,
    "fats": 20.57
  },
  "p2_m1": {
    "name": "Falso Risotto de Coliflor con Pollo y Setas",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6922cee78c174d4e6d420b9d.png",
    "preparation": "1. Rallar la coliflor hasta que parezca arroz. 2. Saltear pollo y champiñones con cebolla. 3. Añadir la coliflor y saltear 5 min (no debe ablandarse demasiado). 4. Sazonar al gusto.",
    "ingredients": [
      {
        "name": "Coliflor",
        "quantity": "125",
        "unit": "g",
        "calories": 37.5,
        "protein": 3.125,
        "carbs": 5.500000000000001,
        "fats": 0.5,
        "baseCalories": 0.3,
        "baseProtein": 0.025,
        "baseCarbs": 0.044000000000000004,
        "baseFats": 0.004,
        "category": "default_veg",
        "nutritionReference": "CoFID 2021 13-512 Cauliflower, raw"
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
        "name": "Champiñones",
        "quantity": "100",
        "unit": "g",
        "calories": 7.000000000000001,
        "protein": 1,
        "carbs": 0.3,
        "fats": 0.2,
        "baseCalories": 0.07,
        "baseProtein": 0.01,
        "baseCarbs": 0.003,
        "baseFats": 0.002,
        "category": "default_veg",
        "nutritionReference": "CoFID 2021 13-505 Mushrooms, white, raw"
      },
      {
        "name": "Cebolla",
        "quantity": "15",
        "unit": "g",
        "calories": 4.5,
        "protein": 0.3,
        "carbs": 0.75,
        "fats": 0.03,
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
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 87
    },
    "calories": 413.2,
    "protein": 60.425000000000004,
    "carbs": 6.550000000000001,
    "fats": 13.729999999999999
  },
  "invierno_desayuno": {
    "name": "Tortitas de Avena con Frutos Rojos",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682ad5d9e819fce58fa8a30c.png",
    "calories": 393.65,
    "protein": 31.325,
    "carbs": 48.995,
    "fats": 8.428,
    "ingredients": [
      {
        "name": "Harina de Avena",
        "quantity": "45",
        "unit": "g",
        "calories": 164.25,
        "protein": 5.4,
        "carbs": 33.75,
        "fats": 0.9,
        "baseCalories": 3.65,
        "baseProtein": 0.12,
        "baseCarbs": 0.75,
        "baseFats": 0.02,
        "category": "grain_carb_dry"
      },
      {
        "name": "Claras de Huevo",
        "quantity": "150",
        "unit": "g",
        "calories": 78,
        "protein": 16.5,
        "carbs": 1,
        "fats": 0.333,
        "baseCalories": 0.52,
        "baseProtein": 0.11,
        "baseCarbs": 0.006666666666666666,
        "baseFats": 0.0022222222222222222,
        "category": "egg_whites"
      },
      {
        "name": "Huevo",
        "quantity": "1",
        "unit": "ud",
        "calories": 85.3,
        "protein": 7.2,
        "carbs": 0.6,
        "fats": 6.1,
        "baseCalories": 85.3,
        "baseProtein": 7.2,
        "baseCarbs": 0.6,
        "baseFats": 6.1,
        "category": "egg"
      },
      {
        "name": "Frutos Rojos",
        "quantity": "100",
        "unit": "g",
        "calories": 50,
        "protein": 1,
        "carbs": 12,
        "fats": 0.5,
        "baseCalories": 0.5,
        "baseProtein": 0.01,
        "baseCarbs": 0.12,
        "baseFats": 0.005,
        "category": "berries"
      },
      {
        "name": "Leche",
        "quantity": "35",
        "unit": "ml",
        "baseCalories": 0.46,
        "baseProtein": 0.035,
        "baseCarbs": 0.047,
        "baseFats": 0.017,
        "nutrientSource": "CoFID 2021 12-313 · Milk, semi-skimmed, pasteurised, average",
        "weighing": "crudo, parte comestible",
        "calories": 16.1,
        "protein": 1.225,
        "carbs": 1.645,
        "fats": 0.595
      }
    ],
    "preparation": "1. Mezclar la harina de avena, claras de huevo, y huevo entero (si se usa) con un poco de leche o bebida vegetal hasta obtener una masa homogénea. 2. Cocinar las tortitas en una sartén antiadherente caliente por ambos lados hasta que estén doradas. 3. Servir con los frutos rojos por encima.",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Tortitas de Avena con Frutos Rojos"
    }
  },
  "invierno_comida": {
    "name": "Estofado de Lentejas con Verduras y Costilla",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6922cf648c174dc51742182c.png",
    "ingredients": [
      {
        "name": "Lentejas Cocidas",
        "quantity": "175",
        "unit": "g",
        "baseCalories": 1.3,
        "baseProtein": 0.08,
        "baseCarbs": 0.22,
        "baseFats": 0.005,
        "calories": 227.5,
        "protein": 14,
        "carbs": 38.5,
        "fats": 0.875
      },
      {
        "name": "Costilla de Cerdo",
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
        "weighing": "En crudo, parte comestible sin hueso"
      },
      {
        "name": "Zanahoria",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002,
        "calories": 30,
        "protein": 2,
        "carbs": 5,
        "fats": 0.2
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "100",
        "unit": "g",
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002,
        "calories": 30,
        "protein": 2,
        "carbs": 5,
        "fats": 0.2
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002,
        "calories": 15,
        "protein": 1,
        "carbs": 2.5,
        "fats": 0.1
      },
      {
        "name": "Ajo",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002,
        "calories": 1.5,
        "protein": 0.1,
        "carbs": 0.25,
        "fats": 0.01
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
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutritionReference": "Base AOVE del plan verificado: 899 kcal/100 g",
        "calories": 44.95,
        "protein": 0,
        "carbs": 0,
        "fats": 4.995
      }
    ],
    "preparation": "1. Sofreír la costilla troceada hasta dorar. 2. Añadir las verduras picadas y pochar. 3. Añadir las lentejas (si son de bote, lavadas; si son secas, remojadas) y cubrir con agua/caldo. 4. Cocer hasta que todo esté tierno. Sazonar con laurel y pimentón.",
    "calories": 623.95,
    "protein": 46.6,
    "carbs": 51.25,
    "fats": 23.88,
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Estofado de Lentejas con Verduras y Costilla"
    }
  },
  "invierno_cena": {
    "name": "Berenjenas Rellenas de Pavo al Horno",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6922cdf6e7de6638e2767e27.png",
    "calories": 446.95,
    "protein": 58.8,
    "carbs": 14.7,
    "fats": 14.995,
    "ingredients": [
      {
        "name": "Berenjena",
        "quantity": "200",
        "unit": "g",
        "calories": 30,
        "protein": 1.8,
        "carbs": 4.4,
        "fats": 0.8,
        "baseCalories": 0.15,
        "baseProtein": 0.009000000000000001,
        "baseCarbs": 0.022000000000000002,
        "baseFats": 0.004,
        "category": "default_veg",
        "nutritionReference": "CoFID 2021 13-161 Aubergine, raw"
      },
      {
        "name": "Carne Picada de Pavo",
        "quantity": "175",
        "unit": "g",
        "calories": 280,
        "protein": 49,
        "carbs": 0,
        "fats": 7,
        "baseCalories": 1.6,
        "baseProtein": 0.28,
        "baseCarbs": 0,
        "baseFats": 0.04,
        "category": "lean_protein",
        "nutritionReference": "Base del plan vigente del cliente; confirmar etiqueta de la marca. "
      },
      {
        "name": "Cebolla",
        "quantity": "60",
        "unit": "g",
        "calories": 21,
        "protein": 0.6,
        "carbs": 4.8,
        "fats": 0.06,
        "baseCalories": 0.35,
        "baseProtein": 0.01,
        "baseCarbs": 0.08,
        "baseFats": 0.001,
        "category": "default_veg",
        "nutritionReference": "CoFID 2021 13-499 Onions, raw"
      },
      {
        "name": "Tomate Frito",
        "quantity": "70",
        "unit": "g",
        "calories": 21,
        "protein": 1.4,
        "carbs": 3.5,
        "fats": 0.14,
        "baseCalories": 0.3,
        "baseProtein": 0.02,
        "baseCarbs": 0.05,
        "baseFats": 0.002,
        "category": "default_veg",
        "nutritionReference": "Base del plan vigente del cliente; confirmar etiqueta de la marca. "
      },
      {
        "name": "Queso Havarti Light",
        "quantity": "50",
        "unit": "g",
        "calories": 50,
        "protein": 6,
        "carbs": 2,
        "fats": 2,
        "baseCalories": 1,
        "baseProtein": 0.12,
        "baseCarbs": 0.04,
        "baseFats": 0.04,
        "category": "light_cheese",
        "nutritionReference": "Base del plan vigente del cliente; confirmar etiqueta de la marca. "
      },
      {
        "name": "Aceite de Oliva Virgen Extra",
        "quantity": "5",
        "unit": "g",
        "baseCalories": 8.99,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 0.999,
        "nutritionReference": "Base AOVE del plan verificado: 899 kcal/100 g",
        "calories": 44.95,
        "protein": 0,
        "carbs": 0,
        "fats": 4.995
      }
    ],
    "preparation": "1. Asar las berenjenas partidas por la mitad. Vaciar la carne. 2. Sofreír cebolla y carne de pavo. Añadir la carne de berenjena picada y tomate. 3. Rellenar las pieles, cubrir con queso y gratinar.",
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Berenjenas Rellenas de Pavo al Horno"
    },
    "notes": "Pesos: pasta, patata y verduras en crudo; pollo y pavo según el perfil de ración cocinada del plan vigente. Fruta y frutos secos conservados, sin introducir variedades nuevas. Cantidades sencillas para preparar varias raciones."
  },
  "invierno_extra": {
    "name": "Pudding de chía alto en proteína",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687d043e9b0c67b6db9b08b8.png",
    "preparation": "1. Mezclar las semillas de chía, la leche (o bebida vegetal) y la proteína en polvo en un recipiente. 2. Remover bien y dejar reposar en la nevara durante al menos 4 horas o toda la noche. 3. Servir frío, opcionalmente con fruta o frutos secos.",
    "ingredients": [
      {
        "name": "Semillas de Chía",
        "quantity": "15",
        "unit": "g",
        "baseCalories": 4.86,
        "baseProtein": 0.1654,
        "baseCarbs": 0.0772,
        "baseFats": 0.3074,
        "baseFiber": 0.344,
        "nutrientSource": "USDA SR28 NDB12006; CH disponibles =42.12−34.4 g fibra por 100g",
        "calories": 72.9,
        "protein": 2.481,
        "carbs": 1.158,
        "fats": 4.611
      },
      {
        "name": "Leche",
        "quantity": "200",
        "unit": "ml",
        "baseCalories": 0.46,
        "baseProtein": 0.035,
        "baseCarbs": 0.047,
        "baseFats": 0.017,
        "nutrientSource": "CoFID 2021 12-313 · Milk, semi-skimmed, pasteurised, average",
        "weighing": "crudo, parte comestible",
        "calories": 92,
        "protein": 7,
        "carbs": 9.4,
        "fats": 3.4
      },
      {
        "name": "Proteína en Polvo",
        "quantity": "20",
        "unit": "g",
        "baseCalories": 3.8,
        "baseProtein": 0.8,
        "baseCarbs": 0.05,
        "baseFats": 0.04,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 76,
        "protein": 16,
        "carbs": 1,
        "fats": 0.8
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "name": "Pudding de chía alto en proteína"
    },
    "calories": 240.9,
    "protein": 25.481,
    "carbs": 11.558,
    "fats": 8.811
  }
};
const dailyMenus = [
  {
    "name": "Entreno 1",
    "targetMacros": {
      "calories": 1700,
      "protein": 160,
      "carbs": 135
    },
    "desayuno": [
      "p0_m0"
    ],
    "comida": [
      "p0_m1"
    ],
    "cena": [
      "p0_m2",
      "p0_m3"
    ],
    "extra": [
      "p0_m4",
      "p0_m5"
    ],
    "baselineTotals": {
      "calories": 1698.62,
      "protein": 159.63280000000003,
      "carbs": 134.9553,
      "fats": 56.065
    }
  },
  {
    "name": "Entreno 2",
    "targetMacros": {
      "calories": 1700,
      "protein": 160,
      "carbs": 135
    },
    "desayuno": [
      "p1_m0"
    ],
    "comida": [
      "p1_m1",
      "p1_m2"
    ],
    "cena": [
      "p1_m3"
    ],
    "extra": [
      "p1_m4"
    ],
    "baselineTotals": {
      "calories": 1701.4,
      "protein": 160.675,
      "carbs": 134.9,
      "fats": 53.69
    }
  },
  {
    "name": "Libre 1",
    "targetMacros": {
      "calories": 1550,
      "protein": 160,
      "carbs": 100
    },
    "desayuno": [
      "p2_m0"
    ],
    "comida": [
      "p2_m1"
    ],
    "cena": [
      "p2_m3"
    ],
    "extra": [
      "p2_m4",
      "p2_m5"
    ],
    "baselineTotals": {
      "calories": 1551.4,
      "protein": 162.875,
      "carbs": 96.55,
      "fats": 46.33
    }
  },
  {
    "name": "Ayuno",
    "targetMacros": {
      "calories": 1550,
      "protein": 150,
      "carbs": 100
    },
    "desayuno": [],
    "comida": [
      "p3_m1"
    ],
    "cena": [
      "p3_m2",
      "p3_ext"
    ],
    "extra": [
      "p3_m0",
      "p3_ext2"
    ],
    "baselineTotals": {
      "calories": 1546.9,
      "protein": 151.825,
      "carbs": 68.95,
      "fats": 67.555
    }
  },
  {
    "name": "Invierno",
    "targetMacros": {
      "calories": 1700,
      "protein": 160,
      "carbs": 135
    },
    "desayuno": [
      "invierno_desayuno"
    ],
    "comida": [
      "invierno_comida"
    ],
    "cena": [
      "invierno_cena"
    ],
    "extra": [
      "invierno_extra"
    ],
    "baselineTotals": {
      "calories": 1705.45,
      "protein": 162.206,
      "carbs": 126.503,
      "fats": 56.114
    }
  }
];
