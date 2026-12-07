// Titulo: Plan de Alimentación
// Alergias: 
// 07/12/2026: +150 kcal aproximadas en Entreno 1/2 y Libre 1/2, calculadas sobre cantidades actuales. EXTRAS sin cambios. Pan del desayuno normalizado a 50 g y frutos secos de Entreno 2 a 20 g totales; aceites de recetas modificadas contabilizados.
const foodDatabase = {
  "p0_m0": {
    "name": "Tostada de Centeno con Aguacate y Atún",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682aff33e819fcc7a1a8d946.png",
    "calories": 494,
    "protein": 47.92000000000001,
    "carbs": 29.04,
    "fats": 20.16,
    "ingredients": [
      {
        "name": "Tostada de Pan de Centeno",
        "quantity": "50",
        "unit": "g",
        "calories": 126,
        "protein": 4,
        "carbs": 22,
        "fats": 2,
        "baseCalories": 2.52,
        "baseProtein": 0.08,
        "baseCarbs": 0.44,
        "baseFats": 0.04
      },
      {
        "name": "Aguacate",
        "quantity": "80",
        "unit": "g",
        "calories": 128,
        "protein": 1.92,
        "carbs": 7.039999999999999,
        "fats": 12.16,
        "baseCalories": 1.6,
        "baseProtein": 0.024,
        "baseCarbs": 0.088,
        "baseFats": 0.152
      },
      {
        "name": "Atún en Conserva",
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
      }
    ],
    "preparation": "1. Tostar el pan de centeno hasta que esté dorado y crujiente. 2. Mientras tanto, machacar o laminar el aguacate. 3. Extender el aguacate sobre la tostada. 4. Escurrir bien el atún y desmenuzarlo sobre el aguacate. Opcional: añadir un chorrito de zumo de limón sobre el aguacate para evitar que se oxide y un poco de pimienta negra.",
    "originalBaseRecipeId": "des_tostada_de_centeno_con_aguacate_y_atn"
  },
  "p0_m1": {
    "name": "Ensalada de Lentejas",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682aff5a365e949c0a73d706.png",
    "calories": 738.9,
    "protein": 41.1667,
    "carbs": 89.3333,
    "fats": 26.1667,
    "ingredients": [
      {
        "name": "Lentejas Cocidas",
        "quantity": "300",
        "unit": "g",
        "calories": 390,
        "protein": 24,
        "carbs": 66,
        "fats": 1.5,
        "baseCalories": 1.3,
        "baseProtein": 0.08,
        "baseCarbs": 0.22,
        "baseFats": 0.005
      },
      {
        "name": "Tomate",
        "quantity": "100",
        "unit": "g",
        "calories": 18,
        "protein": 1,
        "carbs": 4,
        "fats": 0,
        "baseCalories": 0.18,
        "baseProtein": 0.01,
        "baseCarbs": 0.04,
        "baseFats": 0
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "calories": 20,
        "protein": 1,
        "carbs": 5,
        "fats": 0,
        "baseCalories": 0.4,
        "baseProtein": 0.02,
        "baseCarbs": 0.1,
        "baseFats": 0
      },
      {
        "name": "Queso de Burgos 0%",
        "quantity": "125",
        "unit": "g",
        "calories": 62.5,
        "protein": 12.5,
        "carbs": 5,
        "fats": 0,
        "baseCalories": 0.5,
        "baseProtein": 0.1,
        "baseCarbs": 0.04,
        "baseFats": 0
      },
      {
        "name": "Aguacate",
        "quantity": "100",
        "unit": "g",
        "calories": 160,
        "protein": 2.666667,
        "carbs": 9.333333,
        "fats": 14.666667,
        "baseCalories": 1.6,
        "baseProtein": 0.02666666666666667,
        "baseCarbs": 0.09333333333333334,
        "baseFats": 0.14666666666666667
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
        "fats": 10
      },
      {
        "name": "Vinagre",
        "quantity": "10",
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
    "preparation": "1. Si usas lentejas de bote, enjuagarlas bien bajo el grifo y escurrirlas. Si las cocinas, déjalas enfriar. 2. Picar el tomate y la cebolla (preferiblemente morada) en dados pequeños. Cortar el queso de Burgos 0% y el aguacate en dados. 3. En un bol grande, mezclar con cuidado las lentejas, el tomate, la cebolla, el queso de Burgos y el aguacate. 4. Aliñar con aceite de oliva virgen extra, vinagre (de manzana o Jerez) y sal al gusto.",
    "originalBaseRecipeId": "pp_ensalada_de_lentejas"
  },
  "p0_m2": {
    "name": "Pechuga de Pavo a la Plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f003ef6c48dfc43a5bdb3.png",
    "calories": 181.7,
    "protein": 28.75,
    "carbs": 0,
    "fats": 7.5,
    "ingredients": [
      {
        "name": "Pechuga de Pavo",
        "quantity": "125",
        "unit": "g",
        "calories": 137.5,
        "protein": 28.75,
        "carbs": 0,
        "fats": 2.5,
        "baseCalories": 1.1,
        "baseProtein": 0.23,
        "baseCarbs": 0,
        "baseFats": 0.02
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
        "fats": 5
      }
    ],
    "preparation": "1. Si los filetes de pechuga de pavo son muy gruesos, se pueden abrir tipo libro o golpear ligeramente para que tengan un grosor más uniforme y se cocinen mejor. 2. Sazonar los filetes de pavo con sal, pimienta y tus especias favoritas. 3. Calentar una plancha o sartén antiadherente a fuego medio-alto con una gota de aceite de oliva. 4. Cocinar la pechuga de pavo durante unos 3-4 minutos por cada lado, o hasta que esté dorada por fuera y completamente cocida por dentro.",
    "originalBaseRecipeId": "ac_pechuga_de_pavo_a_la_plancha"
  },
  "p0_m3": {
    "name": "Poke de aguacate, mango, tomate, soja, cebolla, arroz and pollo",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684efa4ef6c48db833a5b1af.png",
    "calories": 879.25,
    "protein": 62.150000000000006,
    "carbs": 107.75,
    "fats": 20.759999999999998,
    "ingredients": [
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
        "name": "Mango",
        "quantity": "30",
        "unit": "g",
        "calories": 18,
        "protein": 0.15,
        "carbs": 4.5,
        "fats": 0.06,
        "baseCalories": 0.6,
        "baseProtein": 0.005,
        "baseCarbs": 0.15,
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
        "name": "Arroz",
        "quantity": "125",
        "unit": "g",
        "calories": 456.25,
        "protein": 14.999999999999998,
        "carbs": 93.75,
        "fats": 2.5,
        "baseCalories": 3.65,
        "baseProtein": 0.11999999999999998,
        "baseCarbs": 0.75,
        "baseFats": 0.02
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
      }
    ],
    "preparation": "1. Cocer el arroz (preferiblemente de sushi o grano corto siguiendo las instrucciones del paquete) y dejar enfriar. 2. Cocinar la pechuga de pollo (hervida, a la plancha o al vapor) y cortarla en dados. Dejar enfriar. 3. Cortar el aguacate y el mango en dados. Picar el tomate en dados pequeños y la cebolla (preferiblemente morada) en juliana fina o brunoise. 4. Para el aliño, mezclar en un cuenco salsa de soja, un chorrito de aceite de sésamo, zumo de lima o limón y opcionalmente un poco de jengibre rallado y miel o sirope de agave. 5. En un bol individual, colocar una base de arroz. Disponer encima de forma separada y estética: el pollo, aguacate, mango, tomate y cebolla. 6. Rociar generosamente con el aliño justo antes de servir. Opcional: espolvorear con semillas de sésamo tostadas o furikake.",
    "originalBaseRecipeId": "cc_poke_de_aguacate_mango_tomate_soja_cebolla_arroz_y_pollo"
  },
  "p0_m4": {
    "name": "Fruta Densa (Plátano, Manzana, Pera)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe4bb91eb325b93d4a82.png",
    "calories": 234,
    "protein": 1.95,
    "carbs": 58.5,
    "fats": 0.78,
    "ingredients": [
      {
        "name": "Plátano",
        "quantity": "2",
        "unit": "unidad(es)",
        "calories": 144,
        "protein": 1.2,
        "carbs": 36,
        "fats": 0.48,
        "baseCalories": 72,
        "baseProtein": 0.6,
        "baseCarbs": 18,
        "baseFats": 0.24
      },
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
  "p0_m5": {
    "name": "Yogur Protéico (Sabores, Natural...)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afd789b8ed38b127cbc09.png",
    "calories": 128,
    "protein": 19.2,
    "carbs": 8,
    "fats": 1.6,
    "ingredients": [
      {
        "name": "Yogur Protéico",
        "quantity": "200",
        "unit": "g",
        "calories": 128,
        "protein": 19.2,
        "carbs": 8,
        "fats": 1.6,
        "baseCalories": 0.64,
        "baseProtein": 0.096,
        "baseCarbs": 0.04,
        "baseFats": 0.008
      }
    ],
    "preparation": "1. Seleccionar el yogur proteico de preferencia. 2. Abrir el envase. 3. Consumir directamente con una cuchara.",
    "originalBaseRecipeId": "ext_yogur_protico_sabores_natural"
  },
  "p0_m6": {
    "name": "Queso Fresco Batido con Frutos Rojos y Miel",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/6879302d02da47667d446b43.png",
    "calories": 254,
    "protein": 17,
    "carbs": 39.400000000000006,
    "fats": 3.7,
    "ingredients": [
      {
        "name": "Queso Fresco Batido",
        "quantity": "200",
        "unit": "g",
        "calories": 128,
        "protein": 16,
        "carbs": 6.4,
        "fats": 3.2,
        "baseCalories": 0.64,
        "baseProtein": 0.08,
        "baseCarbs": 0.032,
        "baseFats": 0.016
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
        "baseFats": 0.005
      },
      {
        "name": "Miel Cruda",
        "quantity": "25",
        "unit": "g",
        "calories": 76,
        "protein": 0,
        "carbs": 21.000000000000004,
        "fats": 0,
        "baseCalories": 3.04,
        "baseProtein": 0,
        "baseCarbs": 0.8400000000000001,
        "baseFats": 0
      }
    ],
    "preparation": "1. En un bol, verter el queso fresco. 2. Añadir los frutos rojos frescos o descongelados. 3. Echar la cantidad de miel acordada por encima.",
    "originalBaseRecipeId": "ext_queso_fresco_batido_con_frutos_rojos_y_miel"
  },
  "p1_m0": {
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
  "p1_m1": {
    "name": "Fruta Densa (Plátano, Manzana, Pera)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe4bb91eb325b93d4a82.png",
    "calories": 72,
    "protein": 0.6,
    "carbs": 18,
    "fats": 0.24,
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
    "preparation": "1. Seleccionar la fruta densa de preferencia. 2. Para plátanos: pelar la piel y consumir directamente. 3. Para manzanas o peras: lavar bien la fruta. Se puede consumir con piel o pelada.",
    "originalBaseRecipeId": "ext_fruta_densa_pltano_manzana"
  },
  "p1_m2": {
    "name": "Ensalada de Pasta con Pollo",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afc47b91eb349463d47dd.png",
    "calories": 1100.15,
    "protein": 79.7,
    "carbs": 141.05,
    "fats": 22.014000000000003,
    "ingredients": [
      {
        "name": "Pasta Integral",
        "quantity": "175",
        "unit": "g",
        "calories": 638.75,
        "protein": 21,
        "carbs": 131.25,
        "fats": 3.5,
        "baseCalories": 3.65,
        "baseProtein": 0.12000000000000001,
        "baseCarbs": 0.75,
        "baseFats": 0.02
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
        "name": "Canónigos",
        "quantity": "50",
        "unit": "g",
        "calories": 10,
        "protein": 1,
        "carbs": 1,
        "fats": 0.15,
        "baseCalories": 0.2,
        "baseProtein": 0.02,
        "baseCarbs": 0.02,
        "baseFats": 0.003
      },
      {
        "name": "Tomate",
        "quantity": "75",
        "unit": "g",
        "calories": 15,
        "protein": 0.75,
        "carbs": 3,
        "fats": 0.15,
        "baseCalories": 0.2,
        "baseProtein": 0.01,
        "baseCarbs": 0.04,
        "baseFats": 0.002
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "50",
        "unit": "g",
        "calories": 15,
        "protein": 0.5,
        "carbs": 3,
        "fats": 0.14,
        "baseCalories": 0.3,
        "baseProtein": 0.01,
        "baseCarbs": 0.06,
        "baseFats": 0.0028000000000000004
      },
      {
        "name": "Pimiento Verde",
        "quantity": "25",
        "unit": "g",
        "calories": 5,
        "protein": 0.25,
        "carbs": 1,
        "fats": 0.05,
        "baseCalories": 0.2,
        "baseProtein": 0.01,
        "baseCarbs": 0.04,
        "baseFats": 0.002
      },
      {
        "name": "Cebolla",
        "quantity": "20",
        "unit": "g",
        "calories": 8,
        "protein": 0.2,
        "carbs": 1.7999999999999998,
        "fats": 0.023999999999999997,
        "baseCalories": 0.4,
        "baseProtein": 0.01,
        "baseCarbs": 0.09,
        "baseFats": 0.0012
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
        "fats": 10
      },
      {
        "name": "Vinagre",
        "quantity": "10",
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
      },
      {
        "name": "Pimienta",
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
    "preparation": "1. Cocer la pasta según las instrucciones del paquete. Escurrir, pasar por agua fría para detener la cocción y dejar enfriar. 2. Cocinar la pechuga de pollo (a la plancha, hervida o asada) y desmenuzarla o cortarla en dados. 3. Lavar los canónigos. Picar el tomate, pimiento rojo, pimiento verde y cebolla en trozos pequeños. 4. En un bol grande, combinar la pasta fría, el pollo, los canónigos y las verduras picadas. 5. Aliñar con aceite de oliva virgen extra, vinagre o tu salsa para ensaladas favorita (ej. yogur, mostaza y miel). Salpimentar al gusto.",
    "originalBaseRecipeId": "cc_ensalada_de_pasta_con_pollo"
  },
  "p1_m3": {
    "name": "Patatas Cocidas con Salteado de Verduras y Hamburguesa a la plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cf8559b0c6709fc9afa98.png",
    "calories": 540,
    "protein": 37.5,
    "carbs": 69.5,
    "fats": 11.100000000000001,
    "ingredients": [
      {
        "name": "Patata",
        "quantity": "300",
        "unit": "g",
        "calories": 270,
        "protein": 6,
        "carbs": 60,
        "fats": 0.3,
        "baseCalories": 0.9,
        "baseProtein": 0.02,
        "baseCarbs": 0.2,
        "baseFats": 0.001
      },
      {
        "name": "Pimiento Verde",
        "quantity": "50",
        "unit": "g",
        "calories": 10,
        "protein": 0.5,
        "carbs": 2,
        "fats": 0.1,
        "baseCalories": 0.2,
        "baseProtein": 0.01,
        "baseCarbs": 0.04,
        "baseFats": 0.002
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "50",
        "unit": "g",
        "calories": 15,
        "protein": 0.5,
        "carbs": 3,
        "fats": 0.15,
        "baseCalories": 0.3,
        "baseProtein": 0.01,
        "baseCarbs": 0.06,
        "baseFats": 0.003
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "calories": 20,
        "protein": 0.5,
        "carbs": 4.5,
        "fats": 0.05,
        "baseCalories": 0.4,
        "baseProtein": 0.01,
        "baseCarbs": 0.09,
        "baseFats": 0.001
      },
      {
        "name": "Hamburguesa de Pavo-Pollo",
        "quantity": "150",
        "unit": "g",
        "calories": 225,
        "protein": 30,
        "carbs": 0,
        "fats": 10.500000000000002,
        "baseCalories": 1.5,
        "baseProtein": 0.2,
        "baseCarbs": 0,
        "baseFats": 0.07
      }
    ],
    "preparation": "1. Cocer las patatas en agua con sal. 2. Mientras, saltear las verduras (pimiento, cebolla) en una sartén. 3. Cocinar la hamburguesa a la plancha. 4. Servir las patatas cocidas con el salteado de verduras y la hamburguesa.",
    "originalBaseRecipeId": "cc_patatas_cocidas_con_salteado_de_verduras_y_hamburguesa_a_la_plancha"
  },
  "p1_m4": {
    "name": "Frutos Secos (Mezcla)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68525c0b1d27cfeb580a55f7.png",
    "calories": 117.4,
    "protein": 3.74,
    "carbs": 4.675,
    "fats": 10.211666666666666,
    "ingredients": [
      {
        "name": "Anacardos",
        "quantity": "5",
        "unit": "g",
        "calories": 27.65,
        "protein": 0.9099999999999999,
        "carbs": 1.51,
        "fats": 2.19,
        "baseCalories": 5.529999999999999,
        "baseProtein": 0.182,
        "baseCarbs": 0.302,
        "baseFats": 0.438
      },
      {
        "name": "Almendras",
        "quantity": "5",
        "unit": "g",
        "calories": 28.95,
        "protein": 1.06,
        "carbs": 1.08,
        "fats": 2.4966666666666666,
        "baseCalories": 5.79,
        "baseProtein": 0.21200000000000002,
        "baseCarbs": 0.21600000000000003,
        "baseFats": 0.49933333333333335
      },
      {
        "name": "Nueces",
        "quantity": "5",
        "unit": "g",
        "calories": 32.7,
        "protein": 0.76,
        "carbs": 0.69,
        "fats": 3.26,
        "baseCalories": 6.540000000000001,
        "baseProtein": 0.152,
        "baseCarbs": 0.13799999999999998,
        "baseFats": 0.6519999999999999
      },
      {
        "name": "Pistachos",
        "quantity": "5",
        "unit": "g",
        "calories": 28.1,
        "protein": 1.01,
        "carbs": 1.395,
        "fats": 2.265,
        "baseCalories": 5.62,
        "baseProtein": 0.202,
        "baseCarbs": 0.279,
        "baseFats": 0.453
      }
    ],
    "preparation": "Consumir directamente como un snack energético y nutritivo.",
    "originalBaseRecipeId": "ext_frutos_secos_mezcla"
  },
  "p1_m5": {
    "name": "Yogur Proteico con Cereales de Avena",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68e7ef66df76fef1b58db3f2.png",
    "calories": 645,
    "protein": 24.75,
    "carbs": 107.5,
    "fats": 12.1,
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
        "name": "Cereales de Avena",
        "quantity": "100",
        "unit": "g",
        "calories": 365,
        "protein": 11.999999999999998,
        "carbs": 75,
        "fats": 2,
        "baseCalories": 3.65,
        "baseProtein": 0.11999999999999998,
        "baseCarbs": 0.75,
        "baseFats": 0.02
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
      }
    ],
    "preparation": "1. Verter el yogur en un bol. 2. Añadir los cereales de avena y los frutos rojos por encima.",
    "originalBaseRecipeId": "ext_yogur_proteico_con_cereales_de_avena"
  },
  "p1_m6": {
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
  "p2_m0": {
    "name": "Tostada de Centeno con Huevo y Queso Cottage",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682ad5cf9b8ed31c657c80e8.png",
    "calories": 378.33333333333337,
    "protein": 29.333333333333336,
    "carbs": 24.333333333333332,
    "fats": 17,
    "ingredients": [
      {
        "name": "Tostada de Pan de Centeno",
        "quantity": "40",
        "unit": "g",
        "calories": 100,
        "protein": 3,
        "carbs": 20,
        "fats": 1,
        "baseCalories": 2.5,
        "baseProtein": 0.075,
        "baseCarbs": 0.5,
        "baseFats": 0.025
      },
      {
        "name": "Huevo",
        "quantity": "2",
        "unit": "unidad",
        "calories": 155,
        "protein": 13,
        "carbs": 1,
        "fats": 11,
        "baseCalories": 77.5,
        "baseProtein": 6.5,
        "baseCarbs": 0.5,
        "baseFats": 5.5
      },
      {
        "name": "Queso Cottage",
        "quantity": "125",
        "unit": "g",
        "calories": 123.33333333333334,
        "protein": 13.333333333333334,
        "carbs": 3.3333333333333335,
        "fats": 5,
        "baseCalories": 0.9866666666666667,
        "baseProtein": 0.10666666666666667,
        "baseCarbs": 0.02666666666666667,
        "baseFats": 0.04
      }
    ],
    "preparation": "1. Tostar el pan de centeno. 2. Cocinar los huevos al gusto (revueltos, pochados, a la plancha). 3. Untar el queso cottage sobre las tostadas. 4. Añadir el aguacate laminado (si se usa en la receta ajustada) y los huevos encima.",
    "originalBaseRecipeId": "des_tostada_de_centeno_con_huevo_y_queso_cottage"
  },
  "p2_m1": {
    "name": "Fajitas de Pollo y Verduras",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afcef0ed50608b742ff33.png",
    "calories": 757.702,
    "protein": 74.02078,
    "carbs": 75.1279,
    "fats": 18.00652,
    "ingredients": [
      {
        "name": "Pechuga de Pollo",
        "quantity": "200",
        "unit": "g",
        "calories": 330,
        "protein": 62,
        "carbs": 0,
        "fats": 7.000000000000001,
        "baseCalories": 1.65,
        "baseProtein": 0.31,
        "baseCarbs": 0,
        "baseFats": 0.035
      },
      {
        "name": "Pan de Fajita",
        "quantity": "100",
        "unit": "g",
        "calories": 300,
        "protein": 8,
        "carbs": 56.00000000000001,
        "fats": 6,
        "baseCalories": 3,
        "baseProtein": 0.08,
        "baseCarbs": 0.56,
        "baseFats": 0.06
      },
      {
        "name": "Tomate",
        "quantity": "100",
        "unit": "g",
        "calories": 18,
        "protein": 1,
        "carbs": 4,
        "fats": 0,
        "baseCalories": 0.18,
        "baseProtein": 0.01,
        "baseCarbs": 0.04,
        "baseFats": 0
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "75",
        "unit": "g",
        "calories": 20,
        "protein": 1,
        "carbs": 5,
        "fats": 0,
        "baseCalories": 0.26666666666666666,
        "baseProtein": 0.013333333333333334,
        "baseCarbs": 0.06666666666666667,
        "baseFats": 0
      },
      {
        "name": "Pimiento Verde",
        "quantity": "75",
        "unit": "g",
        "calories": 15,
        "protein": 1,
        "carbs": 3,
        "fats": 0,
        "baseCalories": 0.2,
        "baseProtein": 0.013333333333333334,
        "baseCarbs": 0.04,
        "baseFats": 0
      },
      {
        "name": "Cebolla",
        "quantity": "75",
        "unit": "g",
        "calories": 30,
        "protein": 1,
        "carbs": 7,
        "fats": 0,
        "baseCalories": 0.4,
        "baseProtein": 0.013333333333333334,
        "baseCarbs": 0.09333333333333334,
        "baseFats": 0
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
        "fats": 5
      },
      {
        "name": "Sal",
        "quantity": "0.3",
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
        "name": "Pimienta negra",
        "quantity": "0.2",
        "unit": "g",
        "baseCalories": 2.51,
        "baseProtein": 0.1039,
        "baseCarbs": 0.6395,
        "baseFats": 0.0326,
        "calories": 0.502,
        "protein": 0.020780000000000003,
        "carbs": 0.12789999999999999,
        "fats": 0.00652
      }
    ],
    "preparation": "1. Cortar la pechuga de pollo en tiras finas. Cortar el pimiento rojo, pimiento Verde y cebolla en juliana. Picar el tomate en dados pequeños. 2. Calentar un poco de aceite en una sartén grande. Saltear el pollo hasta que esté dorado y cocido. Retirar y reservar. 3. En la misma sartén, añadir un poco más de aceite si es necesario y saltear las verduras (pimientos y cebolla) hasta que estén tiernas pero crujientes. 4. Volver a añadir el pollo a la sartén con las verduras. Sazonar con especias para fajitas (opcional) o sal y pimienta. Mezclar bien. 5. Calentar las tortillas de fajita según las instrucciones del paquete. 6. Rellenar las tortillas con la mezcla de pollo y verduras, y añadir el tomate fresco picado por encima. Opcional: servir con guacamole, crema agria o salsa.",
    "originalBaseRecipeId": "cc_fajitas_de_pollo_y_verduras"
  },
  "p2_m2": {
    "name": "Ensalada de Tomate, Aguacate, Cebolla y Lima",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cf9a725d68c4bc3ec3502.png",
    "calories": 233.7,
    "protein": 4,
    "carbs": 25.5,
    "fats": 16,
    "ingredients": [
      {
        "name": "Tomate",
        "quantity": "150",
        "unit": "g",
        "calories": 27,
        "protein": 1,
        "carbs": 6,
        "fats": 0,
        "baseCalories": 0.18,
        "baseProtein": 0.006666666666666667,
        "baseCarbs": 0.04,
        "baseFats": 0
      },
      {
        "name": "Aguacate",
        "quantity": "75",
        "unit": "g",
        "calories": 120,
        "protein": 2,
        "carbs": 7,
        "fats": 11,
        "baseCalories": 1.6,
        "baseProtein": 0.02666666666666667,
        "baseCarbs": 0.09333333333333334,
        "baseFats": 0.14666666666666667
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "calories": 20,
        "protein": 1,
        "carbs": 5,
        "fats": 0,
        "baseCalories": 0.4,
        "baseProtein": 0.02,
        "baseCarbs": 0.1,
        "baseFats": 0
      },
      {
        "name": "Lima",
        "quantity": "75",
        "unit": "g",
        "calories": 22.5,
        "protein": 0,
        "carbs": 7.5,
        "fats": 0,
        "baseCalories": 0.3,
        "baseProtein": 0,
        "baseCarbs": 0.1,
        "baseFats": 0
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
        "fats": 5
      },
      {
        "name": "Sal",
        "quantity": "0.3",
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
    "preparation": "1. Cortar el tomate y el aguacate en dados. 2. Picar la cebolla en juliana fina. 3. Mezclar todos los ingredientes en un bol. 4. Exprimir el zumo de media lima por encima, añadir aceite de oliva y sal. Mezclar bien.",
    "originalBaseRecipeId": "pp_ensalada_de_tomate_aguacate_cebolla_y_lima"
  },
  "p2_m3": {
    "name": "Revuelto de Huevos con Queso Habarti Light",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f0183653a2c532c17327c.png",
    "calories": 320.5,
    "protein": 26.25,
    "carbs": 2.5,
    "fats": 23.25,
    "ingredients": [
      {
        "name": "Huevos",
        "quantity": "3",
        "unit": "unidad",
        "calories": 233,
        "protein": 20,
        "carbs": 2,
        "fats": 17,
        "baseCalories": 77.66666666666667,
        "baseProtein": 6.666666666666667,
        "baseCarbs": 0.6666666666666666,
        "baseFats": 5.666666666666667
      },
      {
        "name": "Queso Havarti Light",
        "quantity": "25",
        "unit": "g",
        "calories": 87.5,
        "protein": 6.25,
        "carbs": 0.5,
        "fats": 6.25,
        "baseCalories": 3.5,
        "baseProtein": 0.25,
        "baseCarbs": 0.02,
        "baseFats": 0.25
      }
    ],
    "preparation": "1. Batir los huevos en un bol con una pizca de sal y pimienta. 2. Cortar el queso Havarti light en trocitos pequeños o rallarlo. 3. Calentar una sartén antiadherente a fuego medio con una pizca de aceite de oliva o mantequilla (opcional). 4. Verter los huevos batidos en la sartén caliente. Dejar que empiecen a cuajar ligeramente por los bordes. 5. Añadir los trocitos de queso Havarti light distribuyéndolos por encima de los huevos. 6. Remover suavemente con una espátula, llevando los bordes cuajados hacia el centro y permitiendo que la parte líquida fluya hacia los lados, hasta que los huevos estén cuajados al gusto y el queso esté derretido e integrado.",
    "originalBaseRecipeId": "ac_revuelto_de_huevos_con_queso_habarti_light"
  },
  "p2_m4": {
    "name": "Yogurt Protéico con Frutos Rojos y Secos",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afea2b91eb35e413d4ab6.png",
    "calories": 217.5,
    "protein": 8.25,
    "carbs": 20.75,
    "fats": 11.25,
    "ingredients": [
      {
        "name": "Yogur Protéico",
        "quantity": "125",
        "unit": "g",
        "calories": 125,
        "protein": 6.25,
        "carbs": 12.5,
        "fats": 5,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
      },
      {
        "name": "Frutos Rojos",
        "quantity": "50",
        "unit": "g",
        "calories": 25,
        "protein": 0.5,
        "carbs": 6,
        "fats": 0.25,
        "baseCalories": 0.5,
        "baseProtein": 0.01,
        "baseCarbs": 0.12,
        "baseFats": 0.005
      },
      {
        "name": "Frutos Secos",
        "quantity": "15",
        "unit": "g",
        "calories": 67.5,
        "protein": 1.5,
        "carbs": 2.25,
        "fats": 6,
        "baseCalories": 4.5,
        "baseProtein": 0.1,
        "baseCarbs": 0.15,
        "baseFats": 0.4
      }
    ],
    "preparation": "1. En un bol, verter el yogur proteico. 2. Añadir los frutos rojos frescos o descongelados. 3. Espolvorear con los frutos secos troceados por encima. Servir inmediatamente.",
    "originalBaseRecipeId": "des_yogurt_protico_con_frutos_rojos_y_secos"
  },
  "p2_m5": {
    "name": "Fruta Cítrica (Mandarina, Kiwi, Naranja...)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afd3d0ed506305442ffe4.png",
    "calories": 156,
    "protein": 3,
    "carbs": 39,
    "fats": 0,
    "ingredients": [
      {
        "name": "Kiwi",
        "quantity": "1",
        "unit": "unidad",
        "calories": 46,
        "protein": 1,
        "carbs": 11,
        "fats": 0,
        "baseCalories": 46,
        "baseProtein": 1,
        "baseCarbs": 11,
        "baseFats": 0
      },
      {
        "name": "Mandarina",
        "quantity": "1",
        "unit": "unidad",
        "calories": 40,
        "protein": 1,
        "carbs": 10,
        "fats": 0,
        "baseCalories": 40,
        "baseProtein": 1,
        "baseCarbs": 10,
        "baseFats": 0
      },
      {
        "name": "Naranja",
        "quantity": "1",
        "unit": "unidad",
        "calories": 70,
        "protein": 1,
        "carbs": 18,
        "fats": 0,
        "baseCalories": 70,
        "baseProtein": 1,
        "baseCarbs": 18,
        "baseFats": 0
      }
    ],
    "preparation": "1. Seleccionar la fruta cítrica de preferencia. 2. Lavar bien la fruta bajo el grifo. 3. Para mandarinas y naranjas: pelar la piel con las manos. 4. Para kiwis: cortar por la mitad y comer la pulpa con una cucharita.",
    "originalBaseRecipeId": "ext_fruta_ctrica_mandarina_kiwi_naranja"
  },
  "p3_m0": {
    "name": "Tostada de Pan Wasa con Salmón ahumado y Aguacate",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687d025bddc9c119c957ab9c.png",
    "calories": 480,
    "protein": 31,
    "carbs": 39.5,
    "fats": 23.5,
    "ingredients": [
      {
        "name": "Pan Wasa",
        "quantity": "50",
        "unit": "g",
        "calories": 175,
        "protein": 5,
        "carbs": 35,
        "fats": 1,
        "baseCalories": 3.5,
        "baseProtein": 0.1,
        "baseCarbs": 0.7,
        "baseFats": 0.02
      },
      {
        "name": "Salmón Ahumado",
        "quantity": "125",
        "unit": "g",
        "calories": 225,
        "protein": 25,
        "carbs": 0,
        "fats": 15,
        "baseCalories": 1.8,
        "baseProtein": 0.2,
        "baseCarbs": 0,
        "baseFats": 0.12
      },
      {
        "name": "Aguacate",
        "quantity": "50",
        "unit": "g",
        "calories": 80,
        "protein": 1,
        "carbs": 4.5,
        "fats": 7.5,
        "baseCalories": 1.6,
        "baseProtein": 0.02,
        "baseCarbs": 0.09,
        "baseFats": 0.15
      }
    ],
    "preparation": "1. Untar o laminar el aguacate sobre la tostada de pan Wasa. 2. Colocar el salmón ahumado por encima. 3. Opcional: añadir eneldo o pimienta.",
    "originalBaseRecipeId": "des_tostada_de_pan_wasa_con_salmn_ahumado_y_aguacate"
  },
  "p3_m1": {
    "name": "Ensala de Patata, Atún y Huevo",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afc08b91eb31afe3d4796.png",
    "calories": 841.2,
    "protein": 67.4,
    "carbs": 89.08333333333334,
    "fats": 24.3,
    "ingredients": [
      {
        "name": "Patata",
        "quantity": "300",
        "unit": "g",
        "calories": 231,
        "protein": 6,
        "carbs": 51.00000000000001,
        "fats": 0.3,
        "baseCalories": 0.77,
        "baseProtein": 0.02,
        "baseCarbs": 0.17,
        "baseFats": 0.001
      },
      {
        "name": "Pimiento Verde",
        "quantity": "50",
        "unit": "g",
        "calories": 10,
        "protein": 0.45000000000000007,
        "carbs": 2.3,
        "fats": 0.1,
        "baseCalories": 0.2,
        "baseProtein": 0.009000000000000001,
        "baseCarbs": 0.046,
        "baseFats": 0.002
      },
      {
        "name": "Pimiento Rojo",
        "quantity": "50",
        "unit": "g",
        "calories": 15.5,
        "protein": 0.5,
        "carbs": 3,
        "fats": 0.15,
        "baseCalories": 0.31,
        "baseProtein": 0.01,
        "baseCarbs": 0.06,
        "baseFats": 0.003
      },
      {
        "name": "Cebolla",
        "quantity": "50",
        "unit": "g",
        "calories": 20,
        "protein": 0.55,
        "carbs": 4.65,
        "fats": 0.05,
        "baseCalories": 0.4,
        "baseProtein": 0.011000000000000001,
        "baseCarbs": 0.09300000000000001,
        "baseFats": 0.001
      },
      {
        "name": "Tomate",
        "quantity": "100",
        "unit": "g",
        "calories": 18,
        "protein": 0.9000000000000001,
        "carbs": 3.9,
        "fats": 0.2,
        "baseCalories": 0.18,
        "baseProtein": 0.009000000000000001,
        "baseCarbs": 0.039,
        "baseFats": 0.002
      },
      {
        "name": "Maíz",
        "quantity": "125",
        "unit": "g",
        "calories": 107.5,
        "protein": 4,
        "carbs": 23.133333333333336,
        "fats": 1.5,
        "baseCalories": 0.86,
        "baseProtein": 0.032,
        "baseCarbs": 0.18506666666666668,
        "baseFats": 0.012
      },
      {
        "name": "Atún en Conserva",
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
        "name": "Huevo Cocido",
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
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5
      },
      {
        "name": "Vinagre",
        "quantity": "5",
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
        "name": "Sal",
        "quantity": "0.3",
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
    "preparation": "1. Cocer las patatas con piel en agua con sal hasta que estén tiernas (unos 20-25 minutos). Dejar enfriar, pelar y cortar en dados. 2. Cocer los huevos en agua hirviendo durante 10 minutos. Dejar enfriar, pelar y cortar en rodajas o trozos. 3. Picar finamente el pimiento verde, pimiento rojo, cebolla y tomate. 4. En un bol grande, mezclar las patatas, los huevos, las verduras picadas, el maíz dulce (escurrido) y el atún (escurrido y desmenuzado). 5. Aliñar con aceite de oliva virgen extra, vinagre y sal al gusto. Mezclar con cuidado.",
    "originalBaseRecipeId": "cc_ensala_de_patata_atn_y_huevo"
  },
  "p3_m2": {
    "name": "Crema de Verduras Variadas",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cd68425d68cc771ebd10a.png",
    "calories": 120,
    "protein": 8,
    "carbs": 20,
    "fats": 0.8,
    "ingredients": [
      {
        "name": "Calabaza",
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
        "name": "Tomate",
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
      }
    ],
    "preparation": "1. Puedes comprar una crema preparada o bien cocinar unas cuantas verduras en una olla.",
    "originalBaseRecipeId": "pp_crema_de_verduras_variadas"
  },
  "p3_m3": {
    "name": "Solomillo/Filete de Ternera a la Plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe6c0ed5060d3743015a.png",
    "calories": 348.4,
    "protein": 42,
    "carbs": 0,
    "fats": 20,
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
        "fats": 10
      }
    ],
    "preparation": "1. Sacar el filete o solomillo de ternera del refrigerador unos 15-20 minutos antes de cocinar para que se temple. 2. Sazonar la carne con sal y pimienta negra recién molida justo antes de ponerla en la plancha. 3. Calentar una plancha o sartén de fondo grueso a fuego alto hasta que esté bien caliente. Añadir una gota de aceite de oliva y extenderlo. 4. Cocinar el filete al gusto. 5. Dejar reposar la carne un par de minutos antes de servir para que los jugos se redistribuyan.",
    "originalBaseRecipeId": "ac_solomillofilete_de_ternera_a_la_plancha"
  },
  "p3_m4": {
    "name": "Frutos Secos (Mezcla)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68525c0b1d27cfeb580a55f7.png",
    "calories": 291.4,
    "protein": 9.45,
    "carbs": 11.940000000000001,
    "fats": 25.11,
    "ingredients": [
      {
        "name": "Anacardos",
        "quantity": "15",
        "unit": "g",
        "calories": 82.94999999999999,
        "protein": 2.73,
        "carbs": 4.53,
        "fats": 6.57,
        "baseCalories": 5.529999999999999,
        "baseProtein": 0.182,
        "baseCarbs": 0.302,
        "baseFats": 0.438
      },
      {
        "name": "Almendras",
        "quantity": "15",
        "unit": "g",
        "calories": 86.85,
        "protein": 3.18,
        "carbs": 3.24,
        "fats": 7.49,
        "baseCalories": 5.79,
        "baseProtein": 0.21200000000000002,
        "baseCarbs": 0.21600000000000003,
        "baseFats": 0.49933333333333335
      },
      {
        "name": "Nueces",
        "quantity": "10",
        "unit": "g",
        "calories": 65.4,
        "protein": 1.52,
        "carbs": 1.38,
        "fats": 6.52,
        "baseCalories": 6.540000000000001,
        "baseProtein": 0.152,
        "baseCarbs": 0.13799999999999998,
        "baseFats": 0.6519999999999999
      },
      {
        "name": "Pistachos",
        "quantity": "10",
        "unit": "g",
        "calories": 56.2,
        "protein": 2.02,
        "carbs": 2.79,
        "fats": 4.53,
        "baseCalories": 5.62,
        "baseProtein": 0.202,
        "baseCarbs": 0.279,
        "baseFats": 0.453
      }
    ],
    "preparation": "Consumir directamente como un snack energético y nutritivo.",
    "originalBaseRecipeId": "ext_frutos_secos_mezcla"
  },
  "p3_m5": {
    "name": "Yogur Protéico (Sabores, Natural...)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afd789b8ed38b127cbc09.png",
    "calories": 130,
    "protein": 21.2,
    "carbs": 8,
    "fats": 0.4,
    "ingredients": [
      {
        "name": "Yogur Protéico",
        "quantity": "200",
        "unit": "g",
        "calories": 130,
        "protein": 21.2,
        "carbs": 8,
        "fats": 0.4,
        "baseCalories": 0.65,
        "baseProtein": 0.106,
        "baseCarbs": 0.04,
        "baseFats": 0.002
      }
    ],
    "preparation": "1. Seleccionar el yogur proteico de preferencia. 2. Abrir el envase. 3. Consumir directamente con una cuchara.",
    "originalBaseRecipeId": "ext_yogur_protico_sabores_natural"
  },
  "p3_m6": {
    "name": "Fruta Densa (Plátano, Manzana, Pera)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe4bb91eb325b93d4a82.png",
    "calories": 213.6,
    "protein": 2.64,
    "carbs": 54.72,
    "fats": 0.72,
    "ingredients": [
      {
        "name": "Plátano",
        "quantity": "2",
        "unit": "unidad",
        "calories": 213.6,
        "protein": 2.64,
        "carbs": 54.72,
        "fats": 0.72,
        "baseCalories": 106.8,
        "baseProtein": 1.32,
        "baseCarbs": 27.36,
        "baseFats": 0.36
      }
    ],
    "preparation": "1. Seleccionar la fruta densa de preferencia. 2. Para plátanos: pelar la piel y consumir directamente. 3. Para manzanas o peras: lavar bien la fruta. Se puede consumir con piel o pelada.",
    "originalBaseRecipeId": "ext_fruta_densa_pltano_manzana"
  },
  "p4_m0": {
    "name": "Yogur Proteico con Cereales de Avena",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68e7ef66df76fef1b58db3f2.png",
    "calories": 405.5,
    "protein": 15.15,
    "carbs": 71,
    "fats": 6.65,
    "ingredients": [
      {
        "name": "Yogur Protéico",
        "quantity": "125",
        "unit": "g",
        "calories": 125,
        "protein": 6.25,
        "carbs": 12.5,
        "fats": 5,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
      },
      {
        "name": "Cereales de Avena",
        "quantity": "70",
        "unit": "g",
        "calories": 255.5,
        "protein": 8.4,
        "carbs": 52.5,
        "fats": 1.4000000000000001,
        "baseCalories": 3.65,
        "baseProtein": 0.12,
        "baseCarbs": 0.75,
        "baseFats": 0.02
      },
      {
        "name": "Frutos Rojos",
        "quantity": "50",
        "unit": "g",
        "calories": 25,
        "protein": 0.5,
        "carbs": 6,
        "fats": 0.25,
        "baseCalories": 0.5,
        "baseProtein": 0.01,
        "baseCarbs": 0.12,
        "baseFats": 0.005
      }
    ],
    "preparation": "1. Verter el yogur en un bol. 2. Añadir los cereales de avena y los frutos rojos por encima.",
    "originalBaseRecipeId": "des_yogur_proteico_con_cereales_de_avena"
  },
  "p4_m1": {
    "name": "Cuscús con Atún y Verduras",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b512c9bfc81fa0930b4288.png",
    "calories": 649,
    "protein": 55.2,
    "carbs": 85,
    "fats": 8,
    "ingredients": [
      {
        "name": "Cuscús",
        "quantity": "100",
        "unit": "g",
        "calories": 365,
        "protein": 12,
        "carbs": 75,
        "fats": 2,
        "baseCalories": 3.65,
        "baseProtein": 0.12,
        "baseCarbs": 0.75,
        "baseFats": 0.02
      },
      {
        "name": "Atún",
        "quantity": "140",
        "unit": "g",
        "calories": 224,
        "protein": 39.2,
        "carbs": 0,
        "fats": 5.6000000000000005,
        "baseCalories": 1.6,
        "baseProtein": 0.28,
        "baseCarbs": 0,
        "baseFats": 0.04
      },
      {
        "name": "Verduras Variadas",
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
      }
    ],
    "preparation": "1. Hidratar el cuscús. 2. Saltear las verduras y añadir el atún. 3. Mezclar con el cuscús.",
    "originalBaseRecipeId": "cc_cuscs_con_atn_y_verduras"
  },
  "p4_m2": {
    "name": "Patata con brócoli y pollo asado",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687de454838c601605b6e271.png",
    "calories": 634.2,
    "protein": 64,
    "carbs": 57.5,
    "fats": 13.55,
    "ingredients": [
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
        "baseCalories": 8.84,
        "baseProtein": 0,
        "baseCarbs": 0,
        "baseFats": 1,
        "calories": 44.2,
        "protein": 0,
        "carbs": 0,
        "fats": 5
      }
    ],
    "preparation": "1. Cocer la patata y el brócoli al vapor o en agua hirviendo hasta que estén tiernos. 2. Cocinar la pechuga de pollo a la plancha o asada al horno, sazonada al gusto. 3. Servir la patata y el brócoli como base y colocar el pollo troceado por encima. Aliñar con aceite de oliva y especias si se desea.",
    "originalBaseRecipeId": "cc_patata_con_brcoli_y_pollo_asado"
  },
  "p4_m3": {
    "name": "Sandwich Vegetal de Jamón York",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cd5829b0c67f95e9a8e7e.png",
    "calories": 399,
    "protein": 19.299999999999997,
    "carbs": 46.7,
    "fats": 14.499999999999998,
    "ingredients": [
      {
        "name": "Pan de Centeno",
        "quantity": "2",
        "unit": "rebanada",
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
        "name": "Jamón York",
        "quantity": "60",
        "unit": "g",
        "calories": 138,
        "protein": 9.6,
        "carbs": 1.2,
        "fats": 10.799999999999999,
        "baseCalories": 2.3,
        "baseProtein": 0.16,
        "baseCarbs": 0.02,
        "baseFats": 0.18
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
      }
    ],
    "preparation": "1. Prepara un bocadillo con un par de rebanadas de Pan de Centeno. 2. Añade el Pavo o Jamón York y opcionalmente tomate y lechuga.",
    "originalBaseRecipeId": "ext_sandwich_vegetal_de_jamn_york"
  },
  "p4_m4": {
    "name": "Onza de Chocolate 85%",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b51011eba487f7273f1096.png",
    "calories": 55,
    "protein": 0.6,
    "carbs": 3,
    "fats": 4,
    "ingredients": [
      {
        "name": "Chocolate 85%",
        "quantity": "10",
        "unit": "g",
        "calories": 55,
        "protein": 0.6,
        "carbs": 3,
        "fats": 4,
        "baseCalories": 5.5,
        "baseProtein": 0.06,
        "baseCarbs": 0.3,
        "baseFats": 0.4
      }
    ],
    "preparation": "Consumir directamente.",
    "originalBaseRecipeId": "ext_onza_de_chocolate_85"
  },
  "p4_m5": {
    "name": "Yogur Protéico (Sabores, Natural...)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afd789b8ed38b127cbc09.png",
    "calories": 125,
    "protein": 6.25,
    "carbs": 12.5,
    "fats": 5,
    "ingredients": [
      {
        "name": "Yogur Protéico",
        "quantity": "125",
        "unit": "g",
        "calories": 125,
        "protein": 6.25,
        "carbs": 12.5,
        "fats": 5,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
      }
    ],
    "preparation": "1. Seleccionar el yogur proteico de preferencia. 2. Abrir el envase. 3. Consumir directamente con una cuchara.",
    "originalBaseRecipeId": "ext_yogur_protico_sabores_natural"
  },
  "custom_1794209980869": {
    "name": "Fruta Cítrica (Mandarina, Kiwi, Naranja...)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afd3d0ed506305442ffe4.png",
    "calories": 90,
    "protein": 1,
    "carbs": 23,
    "fats": 0,
    "ingredients": [
      {
        "name": "Kiwi",
        "quantity": "1",
        "unit": "ud",
        "calories": 90,
        "protein": 0.8,
        "carbs": 22.5,
        "fats": 0.3,
        "baseCalories": 90,
        "baseProtein": 0.8,
        "baseCarbs": 22.5,
        "baseFats": 0.3,
        "category": "default_fruit"
      },
      {
        "name": "Mandarina",
        "quantity": "0",
        "unit": "ud",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "baseCalories": 90,
        "baseProtein": 0.8,
        "baseCarbs": 22.5,
        "baseFats": 0.3,
        "category": "default_fruit"
      },
      {
        "name": "Naranja",
        "quantity": "0",
        "unit": "ud",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "baseCalories": 90,
        "baseProtein": 0.8,
        "baseCarbs": 22.5,
        "baseFats": 0.3,
        "category": "default_fruit"
      }
    ],
    "preparation": "1. Seleccionar la fruta cítrica de preferencia. 2. Lavar bien la fruta bajo el grifo. 3. Para mandarinas y naranjas: pelar la piel con las manos. 4. Para kiwis: cortar por la mitad y comer la pulpa con una cucharita."
  },
  "custom_65594c7d-8961-4792-b5d3-b6de6c4bb051": {
    "name": "Fruta Densa (Plátano, Manzana, Pera)",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe4bb91eb325b93d4a82.png",
    "calories": 180,
    "protein": 2,
    "carbs": 45,
    "fats": 1,
    "ingredients": [
      {
        "name": "Plátano",
        "quantity": "1",
        "unit": "ud",
        "calories": 90,
        "protein": 0.8,
        "carbs": 22.5,
        "fats": 0.3,
        "baseCalories": 90,
        "baseProtein": 0.8,
        "baseCarbs": 22.5,
        "baseFats": 0.3,
        "category": "default_fruit"
      },
      {
        "name": "Manzana",
        "quantity": "0",
        "unit": "ud",
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fats": 0,
        "baseCalories": 90,
        "baseProtein": 0.8,
        "baseCarbs": 22.5,
        "baseFats": 0.3,
        "category": "default_fruit"
      },
      {
        "name": "Pera",
        "quantity": "1",
        "unit": "ud",
        "calories": 90,
        "protein": 0.8,
        "carbs": 22.5,
        "fats": 0.3,
        "baseCalories": 90,
        "baseProtein": 0.8,
        "baseCarbs": 22.5,
        "baseFats": 0.3,
        "category": "default_fruit"
      }
    ],
    "preparation": "1. Seleccionar la fruta densa de preferencia. 2. Para plátanos: pelar la piel y consumir directamente. 3. Para manzanas o peras: lavar bien la fruta. Se puede consumir con piel o pelada."
  }
};

const dailyMenus = [
  {
    "name": "Entreno 1",
    "targetMacros": {
      "calories": 2910,
      "protein": 218,
      "carbs": 332,
      "fats": 81
    },
    "baselineTotals": {
      "calories": 2909.8500000000004,
      "protein": 218.13666666666666,
      "carbs": 332.0233333333333,
      "fats": 80.66666666666666
    },
    "desayuno": [
      "p0_m0"
    ],
    "comida": [
      "p0_m1",
      "p0_m2"
    ],
    "cena": [
      "p0_m3"
    ],
    "extra": [
      "p0_m4",
      "p0_m5",
      "p0_m6"
    ]
  },
  {
    "name": "Entreno 2",
    "targetMacros": {
      "calories": 2984,
      "protein": 188,
      "carbs": 410,
      "fats": 62
    },
    "baselineTotals": {
      "calories": 2983.5499999999997,
      "protein": 187.73999999999998,
      "carbs": 410.22499999999997,
      "fats": 62.425666666666665
    },
    "desayuno": [
      "p1_m0",
      "custom_65594c7d-8961-4792-b5d3-b6de6c4bb051"
    ],
    "comida": [
      "p1_m2"
    ],
    "cena": [
      "p1_m3"
    ],
    "extra": [
      "p1_m4",
      "p1_m5",
      "p1_m6"
    ]
  },
  {
    "name": "Libre 1",
    "targetMacros": {
      "calories": 2064,
      "protein": 145,
      "carbs": 187,
      "fats": 86
    },
    "baselineTotals": {
      "calories": 2063.7353333333335,
      "protein": 144.85411333333334,
      "carbs": 187.21123333333333,
      "fats": 85.50652
    },
    "desayuno": [
      "p2_m0"
    ],
    "comida": [
      "p2_m1"
    ],
    "cena": [
      "p2_m2",
      "p2_m3"
    ],
    "extra": [
      "p2_m4",
      "p2_m5"
    ]
  },
  {
    "name": "Libre 2",
    "targetMacros": {
      "calories": 2133,
      "protein": 172,
      "carbs": 211,
      "fats": 70
    },
    "baselineTotals": {
      "calories": 2133.2000000000003,
      "protein": 172.23999999999998,
      "carbs": 211.30333333333334,
      "fats": 69.72
    },
    "desayuno": [
      "p3_m0"
    ],
    "comida": [
      "p3_m1"
    ],
    "cena": [
      "p3_m2",
      "p3_m3"
    ],
    "extra": [
      "p3_m5",
      "p3_m6"
    ]
  },
  {
    "name": "EXTRAS",
    "targetMacros": {
      "calories": 2600,
      "protein": 150,
      "carbs": 200
    },
    "baselineTotals": {
      "calories": 2267.7,
      "protein": 160.50000000000003,
      "carbs": 275.7,
      "fats": 51.7
    },
    "desayuno": [
      "p4_m0"
    ],
    "comida": [
      "p4_m1"
    ],
    "cena": [
      "p4_m2"
    ],
    "extra": [
      "p4_m3",
      "p4_m4",
      "p4_m5"
    ]
  }
];
