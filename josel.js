// Titulo: Plan de Alimentación
// Ajuste 14/12/2026: dos comidas principales nuevas en Entreno 1 y Día 5; energía casi igual y proteína >120g en ambos. Resto de menús conservados.
const foodDatabase = {
  "p0_m0": {
    "name": "Tostada de Centeno con Queso Cottage y Cherries",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68792fea2035ba213493e87e.png",
    "calories": 291,
    "protein": 15,
    "carbs": 45,
    "fats": 5,
    "ingredients": [
      {
        "name": "Tostada de Pan de Centeno",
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
        "quantity": "60",
        "unit": "g",
        "calories": 60,
        "protein": 7.199999999999999,
        "carbs": 2.4,
        "fats": 2.4,
        "baseCalories": 1,
        "baseProtein": 0.12,
        "baseCarbs": 0.04,
        "baseFats": 0.04
      }
    ],
    "preparation": "1. Tostar el pan de centeno. 2. Untar el queso cottage sobre las tostadas y añadir los cherries por encima con especias.",
    "originalBaseRecipeId": "des_tostada_de_centeno_con_queso_cottage_y_cherries"
  },
  "p0_m1": {
    "name": "Cuscús integral con pavo y calabaza",
    "image": "https://raw.githubusercontent.com/hombresenforma/ivan-diet/main/assets/ivandt/dias-4-7/cuscus-pavo-calabaza.jpg",
    "preparation": "1. Cortar la calabaza en dados pequeños y ablandarla 4–5 minutos en microondas. 2. Hidratar el cuscús según el envase. 3. Saltear el pavo y el pimiento con el aceite; incorporar la calabaza y el cuscús.",
    "ingredients": [
      {
        "name": "Cuscús integral",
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
        "name": "Pechuga de pavo",
        "quantity": "200",
        "unit": "g",
        "baseCalories": 1.05,
        "baseProtein": 0.244,
        "baseCarbs": 0,
        "baseFats": 0.008,
        "nutrientSource": "CoFID 2021 18-349 · Turkey, light meat, raw",
        "weighing": "crudo, parte comestible",
        "calories": 210,
        "protein": 48.8,
        "carbs": 0,
        "fats": 1.6
      },
      {
        "name": "Calabaza",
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
        "name": "Pimiento rojo",
        "quantity": "50",
        "unit": "g",
        "baseCalories": 0.31,
        "baseProtein": 0.01,
        "baseCarbs": 0.042,
        "baseFats": 0.003,
        "nutrientSource": "GitHub marc-juadel.js · consulta 07/12/2026",
        "weighing": "crudo/seco; lácteos y conservas listos para consumir",
        "calories": 15.5,
        "protein": 0.5,
        "carbs": 2.1,
        "fats": 0.15
      },
      {
        "name": "Aceite de oliva virgen extra",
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
      "row": 16
    },
    "calories": 650.45,
    "protein": 62.3,
    "carbs": 79.6,
    "fats": 8.845
  },
  "p0_m2": {
    "name": "Wok de Verduras con Salmón",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afda0b91eb330dd3d49b2.png",
    "calories": 553,
    "protein": 42,
    "carbs": 23,
    "fats": 32,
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
    "preparation": "1. Cortar el salmón en dados de tamaño mediano. Picar el tomate, pimiento rojo, pimiento verde y cebolla en trozos adecuados para wok (ej. juliana gruesa o dados). 2. Calentar un wok o sartén grande con un poco de aceite a fuego alto. Saltear el salmón unos 2-3 minutos hasta que esté dorado por fuera pero ligeramente crudo por dentro. Retirar y reservar. 3. Añadir las verduras más duras (cebolla, pimientos) al wok y saltear durante 3-4 minutos. Luego añadir el tomate y saltear 1-2 minutos más. 4. Incorporar el salmón de nuevo al wok. Añadir salsa de soja (baja en sodio preferiblemente) y un toque de jengibre rallado o ajo picado (opcional). Mezclar bien y cocinar por 1-2 minutos más hasta que el salmón esté cocido y todo bien caliente. Servir inmediatamente, opcionalmente sobre una base de arroz o noodles.",
    "originalBaseRecipeId": "cc_wok_de_verduras_con_salmn"
  },
  "p0_m3": {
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
    "name": "Fajita/Wrap de Jamón y Queso",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/68a36fb52e34b733ba5c5630.png",
    "calories": 328,
    "protein": 19,
    "carbs": 22,
    "fats": 18,
    "ingredients": [
      {
        "name": "Pan de Fajita",
        "quantity": "1",
        "unit": "rebanada",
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
        "name": "Queso Havarti Light",
        "quantity": "30",
        "unit": "g",
        "calories": 105,
        "protein": 7.5,
        "carbs": 0.6,
        "fats": 7.5,
        "baseCalories": 3.5,
        "baseProtein": 0.25,
        "baseCarbs": 0.02,
        "baseFats": 0.25
      }
    ],
    "preparation": "1. Calentar la tortilla de fajita. 2. Añadir el jamón cocido y el queso. 3. Doblar y servir. 4. Opcional: añadir un chorrito de aceite de oliva.",
    "originalBaseRecipeId": "des_fajitawrap_de_jamn_y_queso"
  },
  "p1_m1": {
    "name": "Fajitas de Pollo y Verduras",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afcef0ed50608b742ff33.png",
    "calories": 664,
    "protein": 57,
    "carbs": 60,
    "fats": 19,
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
    "preparation": "1. Cortar la pechuga de pollo en tiras finas. Cortar el pimiento rojo, pimiento Verde y cebolla en juliana. Picar el tomate en dados pequeños. 2. Calentar un poco de aceite en una sartén grande. Saltear el pollo hasta que esté dorado y cocido. Retirar y reservar. 3. En la misma sartén, añadir un poco más de aceite si es necesario y saltear las verduras (pimientos y cebolla) hasta que estén tiernas pero crujientes. 4. Volver a añadir el pollo a la sartén con las verduras. Sazonar con especias para fajitas (opcional) o sal y pimienta. Mezclar bien. 5. Calentar las tortillas de fajita según las instrucciones del paquete. 6. Rellenar las tortillas con la mezcla de pollo y verduras, y añadir el tomate fresco picado por encima. Opcional: servir con guacamole, crema agria o salsa.",
    "originalBaseRecipeId": "cc_fajitas_de_pollo_y_verduras"
  },
  "p1_m2": {
    "name": "Patata con brócoli y pollo asado",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687de454838c601605b6e271.png",
    "calories": 508,
    "protein": 48,
    "carbs": 38,
    "fats": 16,
    "ingredients": [
      {
        "name": "Patata",
        "quantity": "150",
        "unit": "g",
        "calories": 135,
        "protein": 3,
        "carbs": 30,
        "fats": 0.15,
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
  "p1_m3": {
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
  "p1_m4": {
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
  "p2_m0": {
    "name": "Tostada de Centeno con Aguacate y Atún",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682aff33e819fcc7a1a8d946.png",
    "calories": 408,
    "protein": 39,
    "carbs": 20,
    "fats": 18,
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
        "name": "Atún en Conserva",
        "quantity": "120",
        "unit": "g",
        "calories": 192,
        "protein": 33.6,
        "carbs": 0,
        "fats": 4.8,
        "baseCalories": 1.6,
        "baseProtein": 0.28,
        "baseCarbs": 0,
        "baseFats": 0.04
      }
    ],
    "preparation": "1. Tostar el pan de centeno hasta que esté dorado y crujiente. 2. Mientras tanto, machacar o laminar el aguacate. 3. Extender el aguacate sobre la tostada. 4. Escurrir bien el atún y desmenuzarlo sobre el aguacate. Opcional: añadir un chorrito de zumo de limón sobre el aguacate para evitar que se oxide y un poco de pimienta negra.",
    "originalBaseRecipeId": "des_tostada_de_centeno_con_aguacate_y_atn"
  },
  "p2_m1": {
    "name": "Ensalada con Pollo y Queso de Burgos",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afdceb91eb360843d4a0b.png",
    "calories": 528,
    "protein": 62,
    "carbs": 18,
    "fats": 22,
    "ingredients": [
      {
        "name": "Canónigos",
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
      },
      {
        "name": "Queso de Burgos 0%",
        "quantity": "125",
        "unit": "g",
        "calories": 125,
        "protein": 15,
        "carbs": 5,
        "fats": 5,
        "baseCalories": 1,
        "baseProtein": 0.12,
        "baseCarbs": 0.04,
        "baseFats": 0.04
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
    "preparation": "1. Cocinar la pechuga de pollo (a la plancha, hervida o asada) y cortarla en tiras o dados. 2. Lavar los canónigos y escurrirlos bien. Cortar los tomates (cherry por la mitad, o normales en gajos) y la cebolla en rodajas finas o juliana. Cortar el queso de Burgos 0% en dados o láminas. 3. En un bol o plato grande, disponer una base de canónigos. Añadir encima el tomate, la cebolla, el pollo y el queso de Burgos. 4. Aliñar con aceite de oliva virgen extra, vinagre (de manzana o Módena) y sal al gusto.",
    "originalBaseRecipeId": "cc_ensalada_con_pollo_y_queso_de_burgos"
  },
  "p2_m2": {
    "name": "Calabacín con Cebolla a la Plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afc8e9b8ed35d8e7cbb0e.png",
    "calories": 163,
    "protein": 5,
    "carbs": 13,
    "fats": 11,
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
    "preparation": "1. Lavar el calabacín y cortarlo en rodajas de aproximadamente 0.5 a 1 cm de grosor. Pelar y cortar la cebolla en juliana o rodajas. 2. Calentar una plancha o sartén grande con un chorrito de aceite de oliva a fuego medio-alto. 3. Colocar las rodajas de calabacín y la cebolla sobre la plancha caliente. Cocinar durante 3-5 minutos por cada lado, o hasta que estén tiernos y presenten marcas doradas de la plancha. 4. Sazonar con sal, pimienta y opcionalmente un poco de ajo en polvo u orégano durante la cocción o al final.",
    "originalBaseRecipeId": "pp_calabacn_con_cebolla_a_la_plancha"
  },
  "p2_m3": {
    "name": "Revuelto de Huevos con Espárragos Trigueros",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/684f019a532eaa9f6977a78c.png",
    "calories": 293,
    "protein": 16,
    "carbs": 6,
    "fats": 23,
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
    "preparation": "1. Lavar los espárragos trigueros y cortar la parte inferior más dura del tallo. Trocear los espárragos en trozos de unos 2-3 cm. 2. Batir los huevos en un bol con una pizca de sal y pimienta. 3. Calentar un poco de aceite de oliva en una sartén a fuego medio. Añadir los espárragos troceados y saltear durante 3-5 minutos, o hasta que estén tiernos pero aún crujientes. 4. Verter los huevos batidos sobre los espárragos en la sartén. 5. Remover suavemente con una espátula, mezclando los huevos con los espárragos, hasta que los huevos estén cuajados al gusto. Servir caliente.",
    "originalBaseRecipeId": "ac_revuelto_de_huevos_con_esprragos_trigueros"
  },
  "p2_m4": {
    "name": "Yogurt Protéico con Frutos Rojos y Secos",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afea2b91eb35e413d4ab6.png",
    "preparation": "1. En un bol, verter el yogur proteico. 2. Añadir los frutos rojos frescos o descongelados. 3. Espolvorear con los frutos secos troceados por encima. Servir inmediatamente.",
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
        "quantity": "40",
        "unit": "g",
        "calories": 24,
        "protein": 0.2,
        "carbs": 6,
        "fats": 0.08,
        "baseCalories": 0.6,
        "baseProtein": 0.005,
        "baseCarbs": 0.15,
        "baseFats": 0.002
      },
      {
        "name": "Frutos Secos",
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
      }
    ],
    "canonicalRecipe": {
      "spreadsheetId": "1mOofR4T4__X4yXdUmVPPtI5lFyrOyB1UkbkBC8GUUv8",
      "sheet": "NUTR_DATA",
      "row": 45
    },
    "calories": 284,
    "protein": 9.45,
    "carbs": 23,
    "fats": 17.08
  },
  "p3_m0": {
    "name": "Ensala de Patata, Atún y Huevo",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afc08b91eb31afe3d4796.png",
    "calories": 744,
    "protein": 66,
    "carbs": 71,
    "fats": 19,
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
        "name": "Maíz",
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
        "name": "Atún en Conserva",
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
      }
    ],
    "preparation": "1. Cocer las patatas con piel en agua con sal hasta que estén tiernas (unos 20-25 minutos). Dejar enfriar, pelar y cortar en dados. 2. Cocer los huevos en agua hirviendo durante 10 minutos. Dejar enfriar, pelar y cortar en rodajas o trozos. 3. Picar finamente el pimiento verde, pimiento rojo, cebolla y tomate. 4. En un bol grande, mezclar las patatas, los huevos, las verduras picadas, el maíz dulce (escurrido) y el atún (escurrido y desmenuzado). 5. Aliñar con aceite de oliva virgen extra, vinagre y sal al gusto. Mezclar con cuidado.",
    "originalBaseRecipeId": "cc_ensala_de_patata_atn_y_huevo"
  },
  "p3_m1": {
    "name": "Pimientos Salteados con Cebolla y Tomate Cherry.",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cd7144d6fb7451eb7bbf9.png",
    "calories": 156,
    "protein": 5,
    "carbs": 11,
    "fats": 10,
    "ingredients": [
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
        "name": "Tomate Cherry",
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
    "preparation": "1. Lavar las verduras y cortarlas a láminas finas a lo largo. 2. Poner un poco de aceite en una sartén y saltear las verduras.",
    "originalBaseRecipeId": "pp_pimientos_salteados_con_cebolla_y_tomate_cherry"
  },
  "p3_m2": {
    "name": "Solomillo/Filete de Ternera a la Plancha",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/682afe6c0ed5060d3743015a.png",
    "calories": 418,
    "protein": 33,
    "carbs": 0,
    "fats": 31,
    "ingredients": [
      {
        "name": "Solomillo de Ternera",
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
      }
    ],
    "preparation": "1. Sacar el filete o solomillo de ternera del refrigerador unos 15-20 minutos antes de cocinar para que se temple. 2. Sazonar la carne con sal (preferiblemente en escamas después de cocinarla) y pimienta negra recién molida justo antes de ponerla en la plancha. 3. Calentar una plancha o sartén de fondo grueso a fuego alto hasta que esté bien caliente. Añadir una gota de aceite de oliva y extenderlo. 4. Cocinar el filete al gusto: Para poco hecho, 1-2 minutos por lado. Al punto, 2-3 minutos por lado. Bien hecho, 3-4 minutos o más por lado, dependiendo del grosor. Es importante no mover la carne mientras se sella la primera cara para obtener un buen dorado. 5. Dejar reposar la carne un par de minutos antes de servir para que los jugos se redistribuyan.",
    "originalBaseRecipeId": "ac_solomillofilete_de_ternera_a_la_plancha"
  },
  "p3_m3": {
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
  "p3_m4": {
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
  "p4_m0": {
    "name": "Sandwich Vegetal de Jamón York",
    "image": "https://storage.googleapis.com/msgsndr/dikOTQ4DE3OClw85d5oB/media/687cd5829b0c67f95e9a8e7e.png",
    "calories": 468,
    "protein": 27,
    "carbs": 37,
    "fats": 23,
    "ingredients": [
      {
        "name": "Pan de Centeno",
        "quantity": "1",
        "unit": "rebanada",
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
        "name": "Jamón York",
        "quantity": "100",
        "unit": "g",
        "calories": 229.99999999999997,
        "protein": 16,
        "carbs": 2,
        "fats": 18,
        "baseCalories": 2.3,
        "baseProtein": 0.16,
        "baseCarbs": 0.02,
        "baseFats": 0.18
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
        "name": "Lechuga",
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
      }
    ],
    "preparation": "1. Prepara un bocadillo con un par de rebanadas de Pan de Centeno. 2. Añade el Pavo o Jamón York y opcionalmente tomate y lechuga.",
    "originalBaseRecipeId": "des_sandwich_vegetal_de_jamn_york"
  },
  "p4_m1": {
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
        "weighing": "cocidos de conserva, escurridos",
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
    "calories": 560.1400000000001,
    "protein": 62.33700000000001,
    "carbs": 28.114000000000004,
    "fats": 20.913
  },
  "p4_m2": {
    "name": "Pizza Casera",
    "image": "https://assets.cdn.filesafe.space/dikOTQ4DE3OClw85d5oB/media/69b51257bfc81f59120b3a5a.png",
    "calories": 673,
    "protein": 40,
    "carbs": 97,
    "fats": 13,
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
        "quantity": "25",
        "unit": "g",
        "calories": 25,
        "protein": 1.25,
        "carbs": 2.5,
        "fats": 1,
        "baseCalories": 1,
        "baseProtein": 0.05,
        "baseCarbs": 0.1,
        "baseFats": 0.04
      },
      {
        "name": "Pechuga de Pollo",
        "quantity": "80",
        "unit": "g",
        "calories": 128,
        "protein": 22.400000000000002,
        "carbs": 0,
        "fats": 3.2,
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
  }
};
const dailyMenus = [
  {
    "name": "Entreno 1",
    "targetMacros": {
      "calories": 1713,
      "protein": 127,
      "carbs": 183,
      "fats": 51
    },
    "baselineTotals": {
      "calories": 1712.85,
      "protein": 126.725,
      "carbs": 182.75,
      "fats": 50.955000000000005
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
      "p0_m3",
      "p0_m4"
    ]
  },
  {
    "name": "Entreno 2",
    "targetMacros": {
      "calories": 2000,
      "protein": 150,
      "carbs": 150
    },
    "baselineTotals": {
      "calories": 1779,
      "protein": 121,
      "carbs": 146,
      "fats": 75
    },
    "desayuno": [
      "p1_m0"
    ],
    "comida": [
      "p1_m1"
    ],
    "cena": [
      "p1_m2"
    ],
    "extra": [
      "p1_m3",
      "p1_m4"
    ]
  },
  {
    "name": "Libre 1",
    "targetMacros": {
      "calories": 2000,
      "protein": 150,
      "carbs": 150
    },
    "baselineTotals": {
      "calories": 1676,
      "protein": 131,
      "carbs": 80,
      "fats": 91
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
      "p2_m4"
    ]
  },
  {
    "name": "Libre 2 (AYUNO)",
    "targetMacros": {
      "calories": 2000,
      "protein": 150,
      "carbs": 150
    },
    "baselineTotals": {
      "calories": 1578,
      "protein": 113,
      "carbs": 100,
      "fats": 77
    },
    "desayuno": [],
    "comida": [
      "p3_m0"
    ],
    "cena": [
      "p3_m1",
      "p3_m2"
    ],
    "extra": [
      "p3_m3",
      "p3_m4"
    ]
  },
  {
    "name": "Día 5",
    "targetMacros": {
      "calories": 1701,
      "protein": 129,
      "carbs": 162,
      "fats": 57
    },
    "baselineTotals": {
      "calories": 1700.8400000000001,
      "protein": 128.98700000000002,
      "carbs": 161.864,
      "fats": 57.163000000000004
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
    "extra": []
  }
];
