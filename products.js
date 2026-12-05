// Catálogo compartido de Max Wine House.
// Lo usan las tres versiones del sitio: index.html (ES), en/index.html (EN) y pt/index.html (PT).
// Para cambiar precios, agregar o quitar vinos, editá SOLO este archivo.
// Los marcadores (OFERTA), (AGOTADO) y (PRÓXIMAMENTE) se escriben siempre en español: cada versión los traduce sola.
let products = [
    { bodega: "4 GATOS LOCOS", nombre: "Miau Malbec (OFERTA)", precio: 19000, precioMinorista: 21000, foto: "4-gatos-locos-miau-malbec" },
    { bodega: "ACHAVAL FERRER", nombre: "Malbec Appellation (Lujan de Cuyo / Valle de Uco)", precio: 32000, precioMinorista: 35000, foto: ["achaval-ferrer-appellation-lujan-de-cuyo-malbec", "achaval-ferrer-appellation-valle-de-uco-malbec"] },
    { bodega: "ACHAVAL FERRER", nombre: "Quimera Diamante Blend", precio: 59000, precioMinorista: 62000, foto: "achaval-ferrer-quimera" },
    { bodega: "ALFA CRUX", nombre: "Beta Crux Malbec (AGOTADO)", precio: 23500, precioMinorista: 25900, foto: "alfa-crux-beta-crux-malbec" },
    { bodega: "ALFA CRUX", nombre: "Alfa Crux Corte Uco (AGOTADO)", precio: 42000, precioMinorista: 45000, foto: "alfa-crux-crux-corte" },
    { bodega: "ALMA NEGRA (Ernesto Catena)", nombre: "Tinto Blend (OFERTA)", precio: 22000, precioMinorista: 23000, foto: "alma-negra-blend" },
    { bodega: "ALMA NEGRA (Ernesto Catena)", nombre: "Brut Nature Rose", precio: 27000, precioMinorista: 29000, foto: "alma-negra-rose" },
    { bodega: "ALTOS LAS HORMIGAS", nombre: "Terroir Malbec (Luján de Cuyo / Valle de Uco)", precio: 15000, precioMinorista: 17000, foto: ["altos-las-hormigas-terroir-malbec-lujan-de-cuyo", "altos-las-hormigas-terroir-malbec-valle-de-uco"] },
    { bodega: "ALTOS LAS HORMIGAS", nombre: "Jardín de Hormigas Meteora Malbec (OFERTA)", precio: 46000, precioMinorista: 49000, foto: "altos-las-hormigas-meteora" },
    { bodega: "ALTOS LAS HORMIGAS", nombre: "Appellation Malbec (Paraje Altamira / Paraje Gualtallary)", precio: 58000, precioMinorista: 59900, foto: ["altos-las-hormigas-appellation-altamira", "altos-las-hormigas-appellation-gualtallary"] },
    { bodega: "ATAMISQUE", nombre: "Catalpa Assemblage", precio: 18000, precioMinorista: 19900, foto: "catalpa-catalpa" },
    { bodega: "ATAMISQUE", nombre: "Finca Andrea Malbec (Vistalba / Consulta)", precio: 39000, precioMinorista: 42000, foto: ["finca-andrea-malbec-vistalba", "finca-andrea-malbec-la-consulta"] },
    { bodega: "BRESSIA", nombre: "Lagrima Canela (Blend de blancos)", precio: 29000, precioMinorista: 32000, foto: "bressia-lagrima-canela" },
    { bodega: "BRESSIA", nombre: "Piel Negra Pinot Noir (OFERTA)", precio: 37500, precioMinorista: 39000, foto: "bressia-piel-negra" },
    { bodega: "BRESSIA", nombre: "Conjuro", precio: 57000, precioMinorista: 59000, foto: "bressia-conjuro" },
    { bodega: "BRESSIA", nombre: "Ultima Hoja (OFERTA)", precio: 99000, precioMinorista: 104000, foto: "bressia-ultima-hoja" },
    { bodega: "CATENA ZAPATA", nombre: "DV Cabernet-Malbec", precio: 12500, precioMinorista: 13500, foto: "catena-zapata-dv-catena-cabernet-malbec" },
    { bodega: "CATENA ZAPATA", nombre: "Saint Felicien Bonarda", precio: 17000, uCaja: 4, precioMinorista: 18000, foto: "catena-zapata-saint-felicien-bonarda" },
    { bodega: "CATENA ZAPATA", nombre: "DV Malbec-Malbec", precio: 16000, precioMinorista: 17500, foto: "catena-zapata-dv-catena-malbec-malbec" },
    { bodega: "CATENA ZAPATA", nombre: "Angelica Zapata (Malbec Alta / Chardonnay / Merlot / Cab. Sauv.)", precio: 23500, uCaja: 4, precioMinorista: 24900, foto: ["catena-zapata-angelica-zapata-malbec-alta", "catena-zapata-angelica-zapata-chardonnay", "catena-zapata-angelica-zapata-merlot", "catena-zapata-angelica-zapata-cab-sauvignon"] },
    { bodega: "CATENA ZAPATA", nombre: "Angelica Zapata Malbec Alta 2018", precio: 45000, uCaja: 4, precioMinorista: 48900, foto: "catena-zapata-angelica-zapata-malbec-alta" },
    { bodega: "CATENA ZAPATA", nombre: "DV Designated Vineyard Nicasia Paraje Altamira - Cab. Sauvignon (OFERTA)", precio: 26000, uCaja: 4, precioMinorista: 27500, foto: "catena-zapata-dv-nicasia-vineyard" },
    { bodega: "CATENA ZAPATA", nombre: "Nicola Catena Bonarda", precio: 49000, uCaja: 4, precioMinorista: 52000, foto: "catena-zapata-nicola-catena-bonarda" },
    { bodega: "CATENA ZAPATA", nombre: "Malbec Argentino", precio: 63000, precioMinorista: 67000, foto: "catena-zapata-malbec-argentino" },
    { bodega: "CATENA ZAPATA", nombre: "Nicolas Catena 2022", precio: 64000, precioMinorista: 66000, foto: "catena-zapata-nicolas-catena-zapata" },
    { bodega: "CATENA ZAPATA", nombre: "Birth of Cabernet", precio: 62000, precioMinorista: 65000, foto: "catena-zapata-birth-of-cabernet" },
    { bodega: "CATENA ZAPATA", nombre: "As Bravas Malbec 2018 - 100 PTS", precio: 122000, precioMinorista: 127000, foto: "catena-zapata-as-bravas" },
    { bodega: "CHACRA", nombre: "Barda / Roka / Nacha (Barda Pinot Noir / Roka Malbec / Nacha Rosé)", precio: 49000, precioMinorista: 52000, foto: ["chacra-barda-pinot-noir", "chacra-roka-malbec", "chacra-nacha-rose"] },
    { bodega: "CHACRA", nombre: "Chacra 55 Pinot Noir (OFERTA)", precio: 82000, precioMinorista: 89000, foto: "chacra-cincuenta-y-cinco" },
    { bodega: "COINCIDIR", nombre: "Coincidir Malbec (PRÓXIMAMENTE)", precio: 19900, uCaja: 4, precioMinorista: 21900, foto: "coincidir-malbec" },
    { bodega: "CASARENA", nombre: "Casarena Single Vineyard Naoki Malbec 2022 (PRÓXIMAMENTE)", precio: 38000, uCaja: 3, precioMinorista: 43000, foto: "casarena-naoki-s-vineyard-malbec" },
    { bodega: "DOMAINE NICO", nombre: "Pinot Noir (Grand Mère / Grand Père)", precio: 36000, precioMinorista: 38000, foto: ["domaine-nico-grand-mere", "domaine-nico-grand-pere"] },
    { bodega: "DOMAINE NICO", nombre: "Pinot Noir (Histoire / La Savante) (OFERTA)", precio: 56000, precioMinorista: 58000, foto: ["domaine-nico-histoire-d-a", "domaine-nico-la-savante"] },
    { bodega: "DURIGUTTI", nombre: "HD Reserva Malbec (AGOTADO)", precio: 22000, precioMinorista: 25000, foto: "durigutti-hd-reserva" },
    { bodega: "DURIGUTTI", nombre: "Pie de Monte Inmigrantes - Tintas de Pie Franco (AGOTADO)", precio: 18000, precioMinorista: 21000, foto: "durigutti-pie-de-monte" },
    { bodega: "EL BAYEH", nombre: "Tinto de Purmamarca Criolla (PRÓXIMAMENTE)", precio: 22000, precioMinorista: 25000, foto: "el-bayeh-tinto-de-purmamarca" },
    { bodega: "EL BAYEH", nombre: "Finca Ollantay Malbec (PRÓXIMAMENTE)", precio: 28000, precioMinorista: 32000, foto: "el-bayeh-finca-ollantay" },
    { bodega: "EL BAYEH", nombre: "Doña Carmen Criolla Chica (PRÓXIMAMENTE)", precio: 42000, precioMinorista: 45000, foto: "el-bayeh-dona-carmen" },
    { bodega: "EL ENEMIGO (Bodega Aleanna)", nombre: "El Enemigo (Cabernet Franc / Malbec / Chardonnay)", precio: 18000, precioMinorista: 19900, foto: ["el-enemigo-cabernet-franc", "el-enemigo-malbec", "el-enemigo-chardonnay"] },
    { bodega: "EL ENEMIGO (Bodega Aleanna)", nombre: "Gran Enemigo (Cepillo / Agrelo / Chacayes / Corte)", precio: 42000, precioMinorista: 45000, foto: ["el-enemigo-gran-enemigo-el-cepillo", "el-enemigo-gran-enemigo-agrelo", "el-enemigo-gran-enemigo-chacayes", "el-enemigo-gran-enemigo-corte"] },
    { bodega: "EL ENEMIGO (Bodega Aleanna)", nombre: "Gran Enemigo Gualtallary 2023 - 100 PTS", precio: 55000, precioMinorista: 56500, foto: "el-enemigo-gran-enemigo-gualtallary" },
    { bodega: "EL ENEMIGO (Bodega Aleanna)", nombre: "Bonarda (El Mirador / El Barranco / El Paraíso)", precio: 26000, precioMinorista: 28000, foto: "el-enemigo-bonarda-el-mirador-el-barranco-el-paraiso" },
    { bodega: "EL ESTECO", nombre: "Blend de Extremos Malbec-Malbec (AGOTADO)", precio: 17000, precioMinorista: 18000, foto: "el-esteco-blend-de-extremos-malbec-malbec" },
    { bodega: "EL ESTECO", nombre: "Old Vines Malbec (AGOTADO)", precio: 25000, precioMinorista: 27000, foto: "el-esteco-old-vines-malbec" },
    { bodega: "ERNESTO CATENA", nombre: "Animal Colors Blend de Tintas Orgánico (OFERTA)", precio: 13000, precioMinorista: 15000, foto: "ernesto-catena-animal-colors" },
    { bodega: "ERNESTO CATENA", nombre: "Tikal Amorio Malbec", precio: 28500, precioMinorista: 31000, foto: "ernesto-catena-tikal-amorio" },
    { bodega: "ERNESTO CATENA", nombre: "Siesta Malbec 2017 (Caja de madera x3)", precio: 37000, uCaja: 3, precioMinorista: 42000, foto: "ernesto-catena-siesta-malbec-2017" },
    { bodega: "ERNESTO CATENA", nombre: "Lost by Siesta Malbec 2018 (OFERTA)", precio: 95000, uCaja: 3, precioMinorista: 99000, foto: "ernesto-catena-lost-by-siesta" },
    { bodega: "FLECHAS DE LOS ANDES", nombre: "Gran Malbec 2022", precio: 46000, precioMinorista: 49500, foto: "flechas-de-los-andes-gran-malbec" },
    { bodega: "KAIKEN", nombre: "Ultra Malbec", precio: 19000, precioMinorista: 22000, foto: "kaiken-ultra-malbec" },
    { bodega: "KAIKEN", nombre: "Disobedience Blend By Francis Mallmann", precio: 21000, precioMinorista: 23000, foto: "kaiken-disobedience" },
    { bodega: "KARIM MUSSI", nombre: "Alandes Paradoux Blend de Blancs", precio: 36500, precioMinorista: 38900, foto: "kaiken-alandes-paradoux-blanc" },
    { bodega: "KARIM MUSSI", nombre: "Alandes Gran Cabernet Franc", precio: 49500, precioMinorista: 52000, foto: "kaiken-alandes-cabernet-franc" },
    { bodega: "KRONTIRAS", nombre: "Explore Malbec (OFERTA)", precio: 26500, precioMinorista: 29500, foto: "krontiras-explore" },
    { bodega: "LUCA", nombre: "Luca (Pinot Noir / Syrah / Chardonnay) (OFERTA)", precio: 27000, precioMinorista: 29000, foto: ["luca-pinot-noir", "luca-syrah", "luca-chardonnay"] },
    { bodega: "LUCA", nombre: "Luca Malbec", precio: 29900, precioMinorista: 32000, foto: "luca-malbec" },
    { bodega: "LUCA", nombre: "Beso de Dante", precio: 42000, precioMinorista: 43000, foto: "luca-beso-de-dante" },
    { bodega: "LUCA", nombre: "Nico by Luca Malbec (OFERTA)", precio: 92000, uCaja: 3, precioMinorista: 95000, foto: "luca-nico-by-luca" },
    { bodega: "LUIGI BOSCA", nombre: "Luigi Bosca de Sangre (Red Blend / White Blend)", precio: 19900, precioMinorista: 23000, foto: ["luigi-bosca-de-sangre-red-blend", "luigi-bosca-de-sangre-white-blend"] },
    { bodega: "LUIGI BOSCA", nombre: "Los Nobles (Malbec Doc / Cabernet Bouchet - field blend) (OFERTA)", precio: 59000, uCaja: 4, precioMinorista: 62000, foto: ["luigi-bosca-finca-los-nobles-malbec", "luigi-bosca-finca-los-nobles-cabernet-bouchet"] },
    { bodega: "LUIGI BOSCA", nombre: "Filos Chardonnay", precio: 112000, uCaja: 4, precioMinorista: 115000, foto: "luigi-bosca-filos-chardonnay" },
    { bodega: "MICHELINI I MUFATTO", nombre: "La Cautiva Malbec (OFERTA)", precio: 46000, uCaja: 3, precioMinorista: 49900, foto: "michelini-i-mufatto-la-cautiva" },
    { bodega: "MICHELINI I MUFATTO", nombre: "GY Blend", precio: 23500, precioMinorista: 26000, foto: "michelini-i-mufatto-gy" },
    { bodega: "MIL SUELOS", nombre: "Manos Negras Artesano Malbec (OFERTA)", precio: 25000, precioMinorista: 26000, foto: "manos-negras-artesano-malbec" },
    { bodega: "MIL SUELOS", nombre: "Estancia Los Cardones Tigerstone Garnacha (AGOTADO)", precio: 26000, uCaja: 3, precioMinorista: 29000, foto: "tigerstone-garnacha" },
    { bodega: "MIL SUELOS", nombre: "Teho El Corte (AGOTADO)", precio: 35000, precioMinorista: 38000, foto: "teho-el-corte" },
    { bodega: "MUNDO REVÉS", nombre: "Asa Nisi Masa Malbec", precio: 17500, precioMinorista: 19500, foto: "asa-nisi-masa" },
    { bodega: "OTRONIA", nombre: "45° Rugientes Pinot Noir (OFERTA)", precio: 38900, precioMinorista: 42900, foto: "otronia-45-rugientes-pinot-noir" },
    { bodega: "PULENTA", nombre: "Pulenta Estate Chardonnay", precio: 15000, precioMinorista: 17000, foto: "pulenta-estate-chardonnay" },
    { bodega: "PULENTA", nombre: "Pulenta Estate (Red Blend / Pinot Noir / Cabernet Franc / Malbec / Malbec orgánico / Cab. Sauvignon) (OFERTA)", precio: 23000, precioMinorista: 25000, foto: ["pulenta-estate-red-blend", "pulenta-estate-pinot-noir", "pulenta-estate-cabernet-franc", "pulenta-estate-malbec", "pulenta-estate-malbec-organico", "pulenta-estate-cabernet-sauvignon"] },
    { bodega: "PULENTA", nombre: "Pulenta Gran (Pinot Noir / Cabernet Franc / Cab. Sauv. / Merlot / Malbec) (OFERTA)", precio: 65000, precioMinorista: 68000, foto: ["pulenta-estate-gran-pinot-noir", "pulenta-estate-gran-cabernet-franc", "pulenta-estate-gran-cabernet-sauvignon", "pulenta-estate-gran-merlot", "pulenta-estate-gran-malbec"] },
    { bodega: "RAQUIS", nombre: "Las Bases Malbec (OFERTA)", precio: 47500, precioMinorista: 49900, foto: "raquis-las-bases" },
    { bodega: "RIBERA DEL CUARZO", nombre: "Araucana Rio de los Ciervos Pinot Noir", precio: 39500, precioMinorista: 42000, foto: "araucana-rio-de-los-ciervos-pinot-noir" },
    { bodega: "RIBERA DEL CUARZO", nombre: "Especial Blend (OFERTA)", precio: 72000, precioMinorista: 75000, foto: "ribera-del-cuarzo-especial-blend" },
    { bodega: "RICCITELLI", nombre: "The Apple Malbec (PRÓXIMAMENTE)", precio: 25000, precioMinorista: 26900, foto: "riccitelli-the-apple-doesn-t-fall-far" },
    { bodega: "RICCITELLI", nombre: "Invader Semillón (PRÓXIMAMENTE)", precio: 32500, precioMinorista: 34500, foto: "riccitelli-invader-semillon" },
    { bodega: "ROLLAND", nombre: "Mariflor Merlot", precio: 23000, precioMinorista: 25000, foto: "rolland-mariflor-merlot" },
    { bodega: "ROLLAND", nombre: "Val de Flores Malbec (OFERTA)", precio: 79900, precioMinorista: 83000, foto: "rolland-val-de-flores" },
    { bodega: "ROLLAND", nombre: "Château Fontenil 2018", precio: 89900, precioMinorista: 94000, foto: "rolland-chateau-fontenil" },
    { bodega: "ROSELL BOHER", nombre: "Boher Gran (Chardonnay / Viognier) (OFERTA)", precio: 35000, uCaja: 4, precioMinorista: 37000, foto: ["casa-boher-gran-chardonnay", "casa-boher-gran-viognier"] },
    { bodega: "RUTINI", nombre: "Dominio Chardonnay", precio: 22000, precioMinorista: 25000, foto: "rutini-dominio-chardonnay" },
    { bodega: "RUTINI", nombre: "Espumoso Extra Brut (OFERTA)", precio: 24000, uCaja: 4, precioMinorista: 27000, foto: "rutini-extra-brut" },
    { bodega: "RUTINI", nombre: "Rutini Malbec", precio: 28000, precioMinorista: 29900, foto: "rutini-malbec" },
    { bodega: "RUTINI", nombre: "Espumoso Brut Nature (OFERTA)", precio: 42000, uCaja: 4, precioMinorista: 46000, foto: "rutini-brut-nature" },
    { bodega: "RUTINI", nombre: "Gualtallary Single Vineyard (Malbec / Cab. Sauv.) (OFERTA)", precio: 56000, precioMinorista: 58000, foto: ["rutini-sv-gualtallary-malbec", "rutini-sv-gualtallary-cab-sauvignon"] },
    { bodega: "RUTINI", nombre: "Dominio Grand Blend (OFERTA)", precio: 58000, precioMinorista: 61000, foto: "rutini-dominio-gran-blend" },
    { bodega: "RUTINI", nombre: "Antologia XXXVIII (38)", precio: 52500, uCaja: 4, precioMinorista: 55000, foto: "rutini-antologia" },
    { bodega: "RUTINI", nombre: "Apartado Gran (Blend / Malbec)", precio: 108000, uCaja: 4, precioMinorista: 112000, foto: ["rutini-apartado-gran-blend", "rutini-apartado-gran-malbec"] },
    { bodega: "SALENTEIN", nombre: "Alyda Brut Nature", precio: 21000, precioMinorista: 23000, foto: "salentein-alyda-brut-nature" },
    { bodega: "SALENTEIN", nombre: "Primus Chardonnay (OFERTA)", precio: 36000, precioMinorista: 38000, foto: "salentein-primus-chardonnay" },
    { bodega: "SALENTEIN", nombre: "Primus Malbec", precio: 51000, precioMinorista: 53000, foto: "salentein-primus-malbec" },
    { bodega: "SALENTEIN", nombre: "Gran VU Blend", precio: 102000, uCaja: 3, precioMinorista: 106000, foto: "salentein-gran-vu-blend" },
    { bodega: "SOLOCONTIGO", nombre: "Casa de las Musas Blend (OFERTA)", precio: 29500, precioMinorista: 32000, foto: "solo-contigo-casa-de-las-musas" },
    { bodega: "SUSANA BALBO", nombre: "Signature Malbec", precio: 22500, precioMinorista: 24000, foto: "susana-balbo-signature-malbec" },
    { bodega: "SUSANA BALBO", nombre: "Signature Brioso Blend (OFERTA)", precio: 37500, precioMinorista: 39900, foto: "susana-balbo-brioso" },
    { bodega: "SUSANA BALBO", nombre: "Nosotros Blend", precio: 115000, precioMinorista: 120000, foto: "susana-balbo-nosotros" },
    { bodega: "TAPIZ", nombre: "Black Tears Malbec (OFERTA)", precio: 55000, precioMinorista: 59000, foto: "black-tears-malbec" },
    { bodega: "TAPIZ", nombre: "Las Notas de Jean Claude", precio: 71000, precioMinorista: 72500, foto: "susana-balbo-las-notas-de-jean-claude" },
    { bodega: "TUTU WINES", nombre: "Tutu Malbec", precio: 24500, precioMinorista: 26500, foto: "tutu-malbec" },
    { bodega: "VIÑA COBOS", nombre: "Felino Malbec", precio: 21500, precioMinorista: 23000, foto: "vina-cobos-felino-malbec" },
    { bodega: "VIÑA COBOS", nombre: "Bramare (Malbec Luján de Cuyo / Malbec Valle de Uco)", precio: 51000, precioMinorista: 53000, foto: ["vina-cobos-bramare-lujan-de-cuyo", "vina-cobos-bramare-valle-de-uco"] },
    { bodega: "VIÑA COBOS", nombre: "Vinculum Malbec (OFERTA)", precio: 69000, precioMinorista: 71000, foto: "vina-cobos-vinculum" },
    { bodega: "YACOCHUYA", nombre: "San Pedro de Yacochuya Torrontés", precio: 13500, precioMinorista: 15000, foto: "yacochuya-san-pedro-de-yacochuya-torrontes" },
    { bodega: "YACOCHUYA", nombre: "San Pedro de Yacochuya Tinto Blend", precio: 23500, precioMinorista: 25000, foto: "yacochuya-san-pedro-de-yacochuya-tinto" },
    { bodega: "YACOCHUYA", nombre: "Yacochuya Malbec", precio: 61000, precioMinorista: 62000, foto: "yacochuya-yacochuya-malbec" },
    { bodega: "YANAY", nombre: "Tinto de Jujuy Blend (OFERTA)", precio: 29900, precioMinorista: 33000, foto: "yanay-tinto-de-jujuy" },
    { bodega: "ZORZAL", nombre: "Malbec Terroir Único (OFERTA)", precio: 13500, precioMinorista: 15000, foto: "zorzal-terroir-unico-malbec" },
    { bodega: "ZORZAL", nombre: "Zorzal Eggo (Tinto de Tiza Malbec / Filoso Pinot Noir) (OFERTA)", precio: 22000, precioMinorista: 24000, foto: ["zorzal-eggo-tinto-de-tiza", "zorzal-eggo-filoso"] },
    { bodega: "ZORZAL", nombre: "Piantao Blend (OFERTA)", precio: 54000, precioMinorista: 57000, foto: "zorzal-piantao" },
    { bodega: "ZUCCARDI", nombre: "Zuccardi Q Tempranillo 2012", precio: 35000, precioMinorista: 38000, foto: "zuccardi-q-tempranillo" },
    { bodega: "ZUCCARDI", nombre: "Polígonos Gualtallary Cabernet Franc (OFERTA)", precio: 24900, precioMinorista: 26900, foto: "zuccardi-poligonos-gualtallary-cabernet-franc" },
    { bodega: "ZUCCARDI", nombre: "Concreto Malbec 2015", precio: 49900, precioMinorista: 52000, foto: "zuccardi-concreto" },
    { bodega: "ZUCCARDI", nombre: "Ema Bonarda", precio: 34000, precioMinorista: 35000, foto: "zuccardi-emma-bonarda" },
    { bodega: "ZUCCARDI", nombre: "Tito Altamira Blend Tinto (OFERTA)", precio: 32000, precioMinorista: 33000, foto: "zuccardi-tito-zuccardi" },
    { bodega: "ZUCCARDI", nombre: "Finca Piedra Infinita 2019", precio: 172000, uCaja: 3, precioMinorista: 177000, foto: "zuccardi-finca-piedra-infinita" }
];

// Ordenar productos agrupándolos por bodega y de menor a mayor precio (según regla solicitada)
products.sort((a, b) => a.bodega.localeCompare(b.bodega) || a.precio - b.precio);

// --- NUEVO BLOQUE DE LÓGICA DE PRECIOS ---
products.forEach(p => {
    // 3. Recálculo del precio por caja exacto (Precio * Unidades)
    // Se usa la cantidad de unidades definida en el producto (uCaja) o 6 por defecto
    const unidades = p.uCaja || 6;
    p.caja = p.precio * unidades;
});
// --- FIN BLOQUE DE LÓGICA ---

// ===== ACEITES DE OLIVA =====
// Precio único por unidad (no hay precio por caja). Cada aceite cuenta como 1 unidad dentro de la caja mixta de 6.
// "foto" es el archivo dentro de la carpeta aceites/. Para opciones (botella / lata) se usa el paréntesis con "/", igual que en los vinos.
// Para marcar (AGOTADO) o (PRÓXIMAMENTE), agregarlo al nombre igual que en los vinos.
const aceites = [
    { marca: "LAUR", nombre: "Gran Laur Ultra Premium 750 ml con estuche", precio: 154000, foto: "gran-laur.webp" },
    { marca: "LAUR", nombre: "Gran Mendoza Premium 500 ml", precio: 18000, foto: "laur-gran-mendoza-500.webp" },
    { marca: "LAUR", nombre: "Virgen Extra 500 ml", precio: 14000, foto: "laur-virgen-extra-500.webp" },
    { marca: "LAUR", nombre: "Cruz de Piedra Orgánico 500 ml (Botella / Lata)", precio: 17000, foto: "laur-cruz-de-piedra.webp" },
    { marca: "FAMILIA ZUCCARDI", nombre: "Arauco 500 ml", precio: 28000, foto: "zuccardi-arauco.webp" },
    { marca: "FAMILIA ZUCCARDI", nombre: "Genovesa 500 ml", precio: 22000, foto: "zuccardi-genovesa.webp" },
    { marca: "FAMILIA ZUCCARDI", nombre: "Picual 500 ml", precio: 22000, foto: "zuccardi-picual.webp" },
    { marca: "FAMILIA ZUCCARDI", nombre: "Coratina 500 ml", precio: 22000, foto: "zuccardi-coratina.webp" }
];

// ===== FICHAS DE LOS VINOS (lupita 🔍) =====
// Se muestran al tocar la lupita de cada vino, solo en la versión en español.
// La clave es el nombre de la foto (el mismo que va en "foto" arriba). Para agregar una ficha, copiá un bloque y cambiá los textos.
const fichas = {
    "luigi-bosca-finca-los-nobles-malbec": { frase: "Una finca de más de 90 años en Las Compuertas, cuidada por la familia Arizu desde 1901.", origen: "Las Compuertas, Luján de Cuyo · 1.050 m", copa: "Fruta negra, cereza y notas florales, con un toque ahumado; final largo y especiado. Malbec con 6% de Petit Verdot, criado en roble francés.", maridaje: "Carnes rojas, guisos, cordero.", servir: "16–18 °C" },
    "ernesto-catena-siesta-malbec-2017": { frase: "Un Malbec de viñedo único en Vista Flores, firmado por Ernesto Catena y con años de guarda en botella.", origen: "Vista Flores, Valle de Uco", copa: "Violetas, arándanos, ciruela y cassis; taninos sedosos y final con notas de café.", maridaje: "Carnes a la parrilla, hamburguesas de autor.", servir: "16–18 °C" },
    "rutini-extra-brut": { frase: "Chardonnay y Pinot Noir de los viñedos de altura de Rutini en el Valle de Uco, con 24 meses sobre sus levaduras.", origen: "Valle de Uco · 1.100–1.250 m", copa: "Burbuja pequeña y persistente; fruta blanca fresca, frutos secos y pan brioche; cremoso, de final ligero y fresco.", maridaje: "Aperitivo, quesos con frutos secos, sushi, ostras y mariscos.", servir: "6–8 °C" },
    "flechas-de-los-andes-gran-malbec": { frase: "Nacido de la unión de dos familias francesas, Rothschild y Dassault, al pie de los Andes.", origen: "Vista Flores, Valle de Uco", copa: "Cereza negra y mora, hierbas asadas y un toque de azahar; taninos finos y pulidos.", maridaje: "Carnes a la parrilla, carnes con salsa, quesos.", servir: "16 °C, decantar 1 hora" },
    "raquis-las-bases": { frase: "Cinco viñedos de altura, cada uno vinificado por separado y criado sin clarificar ni filtrar.", origen: "Chacayes, Gualtallary, Altamira, San Pablo y Las Compuertas · 1.100–1.450 m", copa: "86% Malbec, 11% Cabernet Franc, 2% Merlot y 1% Cabernet Sauvignon. 20 meses entre barricas francesas, cerámica italiana y foudres austríacos.", maridaje: "Carnes asadas, empanadas.", servir: "16–18 °C" },
    "yanay-tinto-de-jujuy": { frase: "Un corte bordelés nacido a 2.360 metros, en la Quebrada de Humahuaca.", origen: "Quebrada de Humahuaca, Jujuy · 2.360 m", copa: "50% Malbec, 25% Cabernet Sauvignon y 25% Cabernet Franc. Levaduras nativas; crianza en huevos de hormigón y barricas francesas, sin clarificar ni filtrar.", maridaje: "Cordero, carnes de caza, locro.", servir: "16–18 °C" },
    "otronia-45-rugientes-pinot-noir": { frase: "Desde uno de los viñedos más australes del mundo, a orillas del lago Musters, donde soplan los vientos del paralelo 45.", origen: "Sarmiento, Chubut", copa: "Frutillas silvestres, frambuesa y cereza, violetas y pimienta; taninos sedosos.", maridaje: "Cordero patagónico, magret de pato, risotto de hongos.", servir: "14–16 °C" },
    "casa-boher-gran-viognier": { frase: "Un blanco poco común en Argentina, de viñedo propio en Alto Agrelo.", origen: "Alto Agrelo, Luján de Cuyo", copa: "Pomelo, flores blancas, miel y vainilla; untuoso y de final largo.", maridaje: "Ensaladas, frutas frescas, carnes con salsas suaves.", servir: "7–9 °C" },
    "luca-pinot-noir": { frase: "Plantado en 1994, fue uno de los primeros Pinot Noir de altura extrema de Mendoza.", origen: "Gualtallary, Valle de Uco · ~1.500 m", copa: "Frutillas silvestres, cereza y frambuesa, cuero y especias.", maridaje: "Cordero, salmón grillado, pato o pollo asado.", servir: "14–16 °C" },
    "solo-contigo-casa-de-las-musas": { frase: "Inspirado en las musas del vino y del arte, desde los suelos pedregosos de Los Chacayes.", origen: "Los Chacayes, Valle de Uco · 1.200 m", copa: "Merlot, Cabernet Franc, Malbec y Cabernet Sauvignon; frutos rojos y negros, vainilla y tabaco, final especiado.", maridaje: "Pastas con salsa, carnes asadas, quesos estacionados.", servir: "16–18 °C" },
    "krontiras-explore": { frase: "Una familia greco-argentina que trabaja su viñedo en forma biodinámica desde 2012.", origen: "Maipú, Mendoza · 900 m", copa: "Frutos negros, ciruela, toques de café y especias; taninos finos y elegantes.", maridaje: "Carnes asadas, guisos, pastas con ragú.", servir: "16–18 °C" },
    "4-gatos-locos-miau-malbec": { frase: "Cuatro amigos, un viñedo en lo más alto del Valle de Uco y un Malbec que no se toma en serio… pero se toma muy bien.", origen: "Alto Gualtallary, Valle de Uco · ~1.360 m", copa: "Fruta roja, violetas y un toque especiado; jugoso, taninos redondos, final mineral casi salino.", maridaje: "Carnes a la parrilla, empanadas, pastas con ragú.", servir: "16–18 °C" },
    "el-esteco-old-vines-malbec": { frase: "De parras de Malbec plantadas en 1946 en los Valles Calchaquíes, criado sin madera.", origen: "Cafayate, Salta", copa: "Frutos rojos, arándanos, ciruela y hierbas; fresco, especiado y mineral.", maridaje: "Bife a la parrilla, bondiola, pizza.", servir: "16–18 °C" },
    "rutini-dominio-chardonnay": { frase: "Chardonnay de altura, entre 1.100 y 1.250 m, con 10 meses en roble francés.", origen: "Mendoza · 1.100–1.250 m", copa: "Azahar, jazmín, ananá y durazno, con vainilla y almendra tostada; vibrante y frutado.", maridaje: "Quesos suaves, pescados de mar, langostinos, risotto.", servir: "8–10 °C" },
    "bressia-lagrima-canela": { frase: "El blanco de autor de Walter Bressia: Chardonnay de Gualtallary y Semillón de Tunuyán.", origen: "Valle de Uco", copa: "Pera, melón, cera y tostado; cremoso y de cuerpo medio.", maridaje: "Pescados grasos, pollo al horno, pastas con crema.", servir: "10–12 °C" },
    "zorzal-piantao": { frase: "Su nombre viene de 'Balada para un loco': un vino que se tomó su tiempo para mostrar todo lo que tenía.", origen: "Gualtallary, Valle de Uco", copa: "Cabernet Franc con Malbec y Merlot; mora, kirsch, ciruela y cuero, con café, anís y especias.", maridaje: "Cordero, carnes de caza, quesos duros.", servir: "16–18 °C" },
    "michelini-i-mufatto-gy": { frase: "Tres pequeñas parcelas en Gualtallary, donde Malbec y Cabernet Franc fermentan juntos.", origen: "Gualtallary, Valle de Uco", copa: "Ciruela, cassis, cacao y hojas secas; perfil pedregoso y taninos firmes.", maridaje: "Carnes a la parrilla, hongos, quesos curados.", servir: "16–18 °C" }
};
