/* Carta de Pachanka — transcrita de la carta del restaurante (PDF de comidas y bebidas
   y hojas de piqueos y cócteles, diciembre de 2026).
   Un solo archivo de datos para la landing y la carta digital: si cambia un precio,
   se cambia aquí y las dos webs quedan iguales.

   Categoría: { id, es, en, fr, groups:[{ es?, en?, fr?, nota?, items:[] }] }
   nota (opcional): una línea bajo el título del grupo, { es, en, fr }.
   Plato:     { id, es, en, fr, p (precio en soles), des (descripción ES), den (EN), dfr (FR) }
   La foto de cada plato se busca en assets/platos/<id>.jpg (si no existe, se ve el marcador). */
window.PK_MENU = [
  {
    id: 'entradas', es: 'Pá empezar', en: 'To start', fr: 'Pour commencer',
    groups: [{ items: [
      { id: 'ceviche-pachanka', es: 'Ceviche Pachanka', en: 'Ceviche Pachanka', fr: 'Ceviche Pachanka', p: 34,
        des: 'Dados de pescado, láminas de pulpo, coronados con daditos de palta.',
        den: 'Diced fish and thin octopus slices, crowned with avocado.', dfr: 'Dés de poisson et fines lamelles de poulpe, couronnés de petits dés d’avocat.' },
      { id: 'causa-acevichada', es: 'Causa acevichada', en: 'Causa acevichada', fr: 'Causa acevichada', p: 32,
        des: 'Masa de papa amarilla con su toque de limón, coronada con nuestro ceviche al estilo Pachanka.',
        den: 'Yellow potato cake with a touch of lime, crowned with our Pachanka-style ceviche.', dfr: 'Purée de pomme de terre jaune relevée de citron vert, couronnée de notre ceviche façon Pachanka.' },
      { id: 'causa-lomo-saltado', es: 'Causa con lomo saltado', en: 'Causa with lomo saltado', fr: 'Causa au lomo saltado', p: 34,
        des: 'Masa de papa amarilla con su toque de limón, coronada con dados de lomo fino con tomate y cebolla salteados y su salsa de lomo de la casa.',
        den: 'Yellow potato cake with a touch of lime, crowned with diced beef tenderloin sautéed with tomato and onion in the house sauce.', dfr: 'Purée de pomme de terre jaune relevée de citron vert, couronnée de dés de filet de bœuf sautés avec tomate et oignon, sauce maison.' },
      { id: 'leche-de-tigre', es: 'Leche de tigre', en: 'Leche de tigre', fr: 'Leche de tigre', p: 28,
        des: 'Dados frescos de pesca del día con nuestra deliciosa leche de tigre de la casa, con yuyo arrebozado y su infaltable canchita.',
        den: 'Fresh catch of the day in our house tiger’s milk, with battered seaweed and the essential toasted corn.', dfr: 'Dés de la pêche du jour dans notre leche de tigre maison, avec algues en beignet et l’incontournable maïs grillé.' },
      { id: 'langostinos-al-panko', es: 'Langostinos al panko', en: 'Panko prawns', fr: 'Crevettes panko', p: 34,
        des: 'Crujientes y jugosos langostinos acompañados de una deliciosa salsa de maracuyá de la casa. (8 unidades)',
        den: 'Crispy, juicy prawns with the house passion fruit sauce. (8 pieces)', dfr: 'Crevettes croustillantes et juteuses, avec la sauce maison au fruit de la passion. (8 pièces)' },
      { id: 'chicharron-de-pollo', es: 'Chicharrón de pollo', en: 'Chicken chicharrón', fr: 'Chicharrón de poulet', p: 38,
        des: 'Tiras de pollo aderezadas y empanizadas al panko, acompañadas de papas fritas, mix de ensaladas y salsa tártara.',
        den: 'Seasoned panko-breaded chicken strips with fries, mixed salad and tartar sauce.', dfr: 'Aiguillettes de poulet assaisonnées et panées au panko, avec frites, salade composée et sauce tartare.' }
    ] }]
  },
  {
    id: 'piqueos', es: 'Piqueos', en: 'Bites to share', fr: 'À partager',
    groups: [
      { es: 'Para compartir', en: 'To share', fr: 'À partager', items: [
        { id: 'piqueo-pachanka', es: 'Piqueo Pachanka', en: 'Pachanka platter', fr: 'Assiette Pachanka', p: 40,
          des: 'Alitas BBQ acompañadas de papitas crocantes, tequeños de lomo saltado y ají de gallina, con roll de causas coronadas con lomo saltado.',
          den: 'BBQ wings with crispy potatoes, lomo saltado and ají de gallina tequeños, and causa rolls topped with lomo saltado.', dfr: 'Ailes BBQ avec pommes de terre croustillantes, tequeños au lomo saltado et à l’ají de gallina, et rouleaux de causa au lomo saltado.' },
        { id: 'tequenos-criollos', es: 'Tequeños criollos', en: 'Criollo tequeños', fr: 'Tequeños criollos', p: 28,
          des: 'Crujientes masas wantán rellenas de lomo saltado y ají de gallina, acompañadas de salsa de la casa. (8 unidades)',
          den: 'Crispy wonton rolls filled with lomo saltado and ají de gallina, with the house sauce. (8 pieces)', dfr: 'Rouleaux wonton croustillants farcis au lomo saltado et à l’ají de gallina, avec la sauce maison. (8 pièces)' },
        { id: 'tequenos-de-queso', es: 'Tequeños de queso', en: 'Cheese tequeños', fr: 'Tequeños au fromage', p: 20,
          des: 'Crocante masa rellena de queso fresco, acompañada de guacamole.',
          den: 'Crispy rolls filled with fresh cheese, served with guacamole.', dfr: 'Rouleaux croustillants farcis de fromage frais, servis avec du guacamole.' },
        { id: 'salchipapa-pachanka', es: 'Salchipapa Pachanka', en: 'Salchipapa Pachanka', fr: 'Salchipapa Pachanka', p: 20,
          des: 'Papas crocantes acompañadas de chorizo finas hierbas, chorizo clásico y salchicha especial, coronadas con un huevo frito.',
          den: 'Crispy fries with herb chorizo, classic chorizo and a special sausage, topped with a fried egg.', dfr: 'Frites croustillantes avec chorizo aux herbes, chorizo classique et saucisse spéciale, couronnées d’un œuf au plat.' },
        { id: 'salchipapa-crispy', es: 'Salchipapa crispy', en: 'Crispy salchipapa', fr: 'Salchipapa crispy', p: 22,
          des: 'Papas crocantes acompañadas de chicharroncitos de pollo y salchicha especial.',
          den: 'Crispy fries with fried chicken bites and a special sausage.', dfr: 'Frites croustillantes avec bouchées de poulet frit et saucisse spéciale.' }
      ] },
      { es: 'Alitas', en: 'Wings', fr: 'Ailes de poulet', items: [
        { id: 'alitas-bbq', es: 'Alitas BBQ', en: 'BBQ wings', fr: 'Ailes BBQ', p: 30,
          des: 'Alitas bañadas en una deliciosa salsa BBQ, acompañadas de papas fritas.',
          den: 'Wings coated in a rich BBQ sauce, with fries.', dfr: 'Ailes nappées d’une délicieuse sauce BBQ, avec des frites.' },
        { id: 'alitas-bufalo', es: 'Alitas búfalo', en: 'Buffalo wings', fr: 'Ailes Buffalo', p: 28,
          des: 'Alitas crocantes bañadas en nuestra deliciosa salsa búfalo, acompañadas de papas fritas. (8 unidades)',
          den: 'Crispy wings in our buffalo sauce, with fries. (8 pieces)', dfr: 'Ailes croustillantes nappées de notre sauce Buffalo, avec des frites. (8 pièces)' },
        { id: 'alitas-broaster', es: 'Alitas broaster', en: 'Broaster wings', fr: 'Ailes broaster', p: 30,
          des: 'Alitas marinadas con nuestra salsa casera y fritas, acompañadas de papas fritas. (8 unidades)',
          den: 'Wings marinated in our house sauce and fried, with fries. (8 pieces)', dfr: 'Ailes marinées dans notre sauce maison puis frites, avec des frites. (8 pièces)' },
        { id: 'alitas-acevichadas', es: 'Alitas acevichadas', en: 'Ceviche-style wings', fr: 'Ailes façon ceviche', p: 30,
          des: 'Alitas crocantes bañadas en nuestra salsa acevichada, acompañadas de papas fritas. (8 unidades)',
          den: 'Crispy wings in our ceviche-style sauce, with fries. (8 pieces)', dfr: 'Ailes croustillantes nappées de notre sauce façon ceviche, avec des frites. (8 pièces)' }
      ] },
      { es: 'Hamburguesas', en: 'Burgers', fr: 'Burgers', items: [
        { id: 'hamburguesa-francesa', es: 'Hamburguesa francesa', en: 'French burger', fr: 'Burger à la française', p: 28,
          des: '150 g de carne, doble queso edam, champiñones en salsa strogonoff, cebolla blanca caramelizada, tocino y tomate, bañada en una salsa especial de la casa.',
          den: '150 g beef patty, double edam, mushrooms in stroganoff sauce, caramelised white onion, bacon and tomato, with a special house sauce.', dfr: 'Steak de 150 g, double edam, champignons sauce strogonoff, oignon blanc caramélisé, bacon et tomate, nappé d’une sauce maison.' },
        { id: 'cheese-burger', es: 'Cheese burger', en: 'Cheeseburger', fr: 'Cheeseburger', p: 24,
          des: '150 g de carne, queso cheddar, lechuga americana y tomates frescos con salsa de la casa.',
          den: '150 g beef patty, cheddar, iceberg lettuce and fresh tomato with the house sauce.', dfr: 'Steak de 150 g, cheddar, laitue iceberg et tomates fraîches, sauce maison.' },
        { id: 'hamburguesa-royal', es: 'Hamburguesa royal', en: 'Royal burger', fr: 'Burger royal', p: 26,
          des: '150 g de carne con queso cheddar derretido, huevo en su punto, lechuga americana y tomates frescos.',
          den: '150 g beef patty with melted cheddar, a perfectly cooked egg, iceberg lettuce and fresh tomato.', dfr: 'Steak de 150 g avec cheddar fondu, œuf à point, laitue iceberg et tomates fraîches.' }
      ] }
    ]
  },
  {
    id: 'clasicos', es: 'Nuestros clásicos', en: 'Our classics', fr: 'Nos classiques',
    groups: [{ items: [
      { id: 'lomo-saltado', es: 'Lomo saltado', en: 'Lomo saltado', fr: 'Lomo saltado', p: 42,
        des: 'Trozos de lomo fino y vegetales salteados al wok, con unas crujientes papitas amarillas y choclo en el arroz.',
        den: 'Wok-tossed beef tenderloin and vegetables, with crispy yellow potatoes and rice with corn.', dfr: 'Morceaux de filet de bœuf et légumes sautés au wok, avec des pommes de terre jaunes croustillantes et du riz au maïs.' },
      { id: 'pollo-saltado', es: 'Pollo saltado', en: 'Pollo saltado', fr: 'Pollo saltado', p: 30,
        des: 'Dados de pechuga salteados con cebolla, tomate y salsa de soya con el secreto de la casa, papas fritas y choclo en el arroz.',
        den: 'Diced chicken breast stir-fried with onion, tomato and soy sauce with the house secret, with fries and rice with corn.', dfr: 'Dés de blanc de poulet sautés avec oignon, tomate et sauce soja au secret de la maison, avec frites et riz au maïs.' },
      { id: 'tallarin-carretillero-pollo', es: 'Tallarín saltado carretillero', en: 'Carretillero noodles', fr: 'Nouilles sautées carretillero', p: 29,
        des: 'Spaghetti salteado con lomo fino y vegetales, con una peculiar salsa carretillera.',
        den: 'Spaghetti stir-fried with beef tenderloin and vegetables in a distinctive carretillera sauce.', dfr: 'Spaghetti sautés au filet de bœuf et aux légumes, dans une sauce carretillera bien à elle.' },
      { id: 'chaufa-de-carne', es: 'Chaufa de carne', en: 'Beef chaufa', fr: 'Chaufa au bœuf', p: 26,
        des: 'Tradicional arroz frito de carne con nuestra salsa chaufera, acompañado de verduras y un omelette montado.',
        den: 'Traditional beef fried rice in our chaufa sauce, with vegetables and an omelette on top.', dfr: 'Riz sauté traditionnel au bœuf, sauce chaufa maison, avec légumes et une omelette dessus.' },
      { id: 'chaufa-de-pollo', es: 'Chaufa de pollo', en: 'Chicken chaufa', fr: 'Chaufa au poulet', p: 24,
        des: 'Tradicional arroz frito de pollo con nuestra salsa chaufera, acompañado de verduras y un omelette montado.',
        den: 'Traditional chicken fried rice in our chaufa sauce, with vegetables and an omelette on top.', dfr: 'Riz sauté traditionnel au poulet, sauce chaufa maison, avec légumes et une omelette dessus.' },
      { id: 'spaghetti-al-pesto', es: 'Spaguetti al pesto con churrasco o milanesa', en: 'Pesto spaghetti with steak or breaded chicken', fr: 'Spaghetti au pesto, steak ou escalope panée', p: 32,
        des: 'Un tradicional spaguetti bañado en salsa pesto, acompañado de un suculento churrasco de res a la parrilla o de una milanesa de pollo.',
        den: 'Traditional spaghetti in pesto sauce with a juicy grilled beef steak or a breaded chicken cutlet.', dfr: 'Spaghetti traditionnels au pesto, avec un steak de bœuf grillé ou une escalope de poulet panée.' },
      { id: 'pechuga-a-la-plancha', es: 'Pechuga a la plancha', en: 'Grilled chicken breast', fr: 'Blanc de poulet grillé', p: 32,
        des: 'Filete de pechuga a la plancha, acompañado de papas fritas, arroz y una ensalada mixta.',
        den: 'Grilled chicken breast with fries, rice and a mixed salad.', dfr: 'Filet de poulet grillé, servi avec des frites, du riz et une salade composée.' },
      { id: 'bisteck-a-lo-pobre', es: 'Bisteck a lo pobre', en: 'Bistec a lo pobre', fr: 'Bistec a lo pobre', p: 32,
        des: 'Bisteck de res acompañado de papas crujientes, plátano frito y huevo al término deseado.',
        den: 'Beef steak with crispy potatoes, fried plantain and an egg cooked to your liking.', dfr: 'Steak de bœuf avec pommes de terre croustillantes, banane plantain frite et œuf cuit à votre goût.' },
      { id: 'tacu-tacu-a-lo-pobre', es: 'Tacu tacu a lo pobre', en: 'Tacu tacu a lo pobre', fr: 'Tacu tacu a lo pobre', p: 39,
        des: 'Masa crujiente de frejoles y arroz con lomo fino al wok, montado con huevo y plátano.',
        den: 'Crispy bean-and-rice cake with wok-tossed beef, topped with a fried egg and plantain.', dfr: 'Galette croustillante de haricots et de riz, filet de bœuf sauté au wok, œuf au plat et banane plantain.' }
    ] }]
  },
  {
    id: 'fusion', es: 'Criollo fusión', en: 'Criollo fusion', fr: 'Criollo fusion',
    groups: [{ items: [
      { id: 'arroz-cremoso-lomo', es: 'Arroz cremoso con lomo saltado', en: 'Creamy rice with lomo saltado', fr: 'Riz crémeux au lomo saltado', p: 40,
        des: 'Arroz en crema de ají amarillo con toques de parmesano, montado con lomo saltado al wok.',
        den: 'Creamy ají amarillo rice with a touch of parmesan, topped with wok-tossed beef.', dfr: 'Riz crémeux à l’ají amarillo avec une touche de parmesan, surmonté de lomo saltado au wok.' },
      { id: 'asado-de-tira', es: 'Asado de tira de la abuela', en: "Grandma's short ribs", fr: 'Travers de bœuf de grand-mère', p: 40,
        des: 'Nuestro asado de tira en cocción de 3 horas, acompañado de un puré rústico y vegetales salteados.',
        den: 'Our short ribs, slow-cooked for three hours, with rustic mashed potatoes and sautéed vegetables.', dfr: 'Notre travers de bœuf cuit pendant 3 heures, avec une purée rustique et des légumes sautés.' },
      { id: 'fetuccini-huancaina-strogonoff', es: 'Fetuccini huancaíno con lomo strogonoff', en: 'Huancaína fettuccine with beef stroganoff', fr: 'Fettuccine huancaína et bœuf strogonoff', p: 38,
        des: 'Fetuccini cremoso a la huancaína acompañado de trozos de lomo fino con champiñones en salsa strogonoff.',
        den: 'Creamy huancaína fettuccine with beef tenderloin and mushrooms in stroganoff sauce.', dfr: 'Fettuccine crémeuses à la huancaína, avec des morceaux de filet de bœuf aux champignons, sauce strogonoff.' },
      { id: 'chaufa-chancho-cilindro', es: 'Chaufa de chancho al cilindro', en: 'Barrel-roasted pork chaufa', fr: 'Chaufa au porc rôti au tonneau', p: 26,
        des: 'Mezclamos el chanchito con especias y verduras chinas, al wok con arroz.',
        den: 'Barrel-roasted pork tossed in the wok with rice, spices and Chinese vegetables.', dfr: 'Porc rôti au tonneau sauté au wok avec du riz, des épices et des légumes chinois.' },
      { id: 'fetuccini-crema-milanesa', es: 'Fetuccini a la crema con milanesa', en: 'Fettuccine Alfredo with breaded chicken', fr: 'Fettuccine à la crème et escalope panée', p: 34,
        des: 'Pasta en salsa bechamel con suprema de pollo con jamón y queso.',
        den: 'Pasta in béchamel sauce with a breaded chicken breast topped with ham and cheese.', dfr: 'Pâtes à la béchamel avec un suprême de poulet pané au jambon et au fromage.' },
      { id: 'chaufa-amazonico', es: 'Chaufa amazónico', en: 'Amazonian chaufa', fr: 'Chaufa amazonien', p: 30,
        des: 'De la selva su chaufa: arroz salteado con cecina y chorizo amazónico, acompañado de unas crujientes costras de pollo, plátano y su infaltable ajicito de cocona.',
        den: 'Jungle-style fried rice with cecina and Amazonian chorizo, crispy chicken, plantain and the essential cocona chili sauce.', dfr: 'Le chaufa de la jungle : riz sauté à la cecina et au chorizo amazonien, avec du poulet croustillant, de la banane plantain et l’incontournable piment de cocona.' },
      { id: 'milanesa-strogonoff', es: 'Milanesa strogonoff', en: 'Chicken milanesa stroganoff', fr: 'Escalope panée strogonoff', p: 34,
        des: 'Filete de pechuga al panko cubierto de champiñones en salsa strogonoff, con crujientes papas peruanitas. Puedes acompañarlo con arroz blanco o ensalada fresca.',
        den: 'Panko-breaded chicken breast topped with mushrooms in stroganoff sauce, with crispy Peruvian potatoes. Choose white rice or a fresh salad on the side.', dfr: 'Blanc de poulet pané au panko, nappé de champignons sauce strogonoff, avec des petites pommes de terre péruviennes croustillantes. Au choix : riz blanc ou salade fraîche.' }
    ] }]
  },
  {
    id: 'mar', es: 'Del mar a tu plato', en: 'From the sea', fr: 'De la mer à votre assiette',
    groups: [{ items: [
      { id: 'arroz-con-mariscos', es: 'Arroz con mariscos', en: 'Seafood rice', fr: 'Riz aux fruits de mer', p: 32,
        des: 'Arroz cremoso salteado con frutos del mar, con nuestro toque chalaco.',
        den: 'Creamy rice tossed with seafood, with our Callao-style touch.', dfr: 'Riz crémeux sauté aux fruits de mer, avec notre touche du Callao.' },
      { id: 'tacu-tacu-a-lo-macho', es: 'Tacu tacu a lo macho', en: 'Tacu tacu a lo macho', fr: 'Tacu tacu a lo macho', p: 36,
        des: 'Clásica combinación de frejoles y arroz en costra crocante con un filete de pescado en salsa de mariscos.',
        den: 'The classic crispy bean-and-rice cake with a fish fillet in seafood sauce.', dfr: 'La classique galette croustillante de haricots et de riz, avec un filet de poisson sauce fruits de mer.' },
      { id: 'tacu-tacu-mar-y-tierra', es: 'Tacu tacu mar y tierra', en: 'Surf and turf tacu tacu', fr: 'Tacu tacu terre et mer', p: 43,
        des: 'Masa crujiente de frejoles y arroz con lomo fino salteado al wok y una cremosa salsa de mariscos.',
        den: 'Crispy bean-and-rice cake with wok-tossed beef and a creamy seafood sauce.', dfr: 'Galette croustillante de haricots et de riz, filet de bœuf sauté au wok et sauce crémeuse aux fruits de mer.' },
      { id: 'trio-marino', es: 'Trío Pachankero', en: 'Pachanka trio', fr: 'Trio Pachanka', p: 39,
        des: 'El trío perfecto: arroz cremoso de mariscos montado con cevichito de la casa y crujientes aros de calamar.',
        den: 'The perfect trio: creamy seafood rice topped with the house ceviche and crispy calamari rings.', dfr: 'Le trio parfait : riz crémeux aux fruits de mer, petit ceviche maison et anneaux de calamar croustillants.' },
      { id: 'duo-marino', es: 'Dúo marino', en: 'Seafood duo', fr: 'Duo de la mer', p: 35,
        des: 'Nuestro cremoso arroz con mariscos acompañado de un delicioso ceviche al rocoto.',
        den: 'Our creamy seafood rice with a rocoto ceviche.', dfr: 'Notre riz crémeux aux fruits de mer, avec un délicieux ceviche au rocoto.' },
      { id: 'fetuccini-fruto-di-mari', es: 'Fettuccine frutti di mare', en: 'Fettuccine frutti di mare', fr: 'Fettuccine frutti di mare', p: 34,
        des: 'Mixtura de mariscos salteados con mantequilla y vino blanco, envueltos en una salsa especial de mariscos, acompañado con filete de pescado al grill.',
        den: 'Seafood sautéed in butter and white wine, wrapped in a special seafood sauce, with a grilled fish fillet.', dfr: 'Fruits de mer sautés au beurre et au vin blanc, dans une sauce spéciale aux fruits de mer, avec un filet de poisson grillé.' }
    ] }]
  },
  {
    id: 'casa', es: 'Especialidad de la casa', en: 'House specialties', fr: 'Spécialités de la maison',
    groups: [{ items: [
      { id: 'chanchito-caja-china', es: 'Chanchito crujiente a la caja china', en: 'Caja china crispy pork', fr: 'Porc croustillant à la caja china', p: 39,
        des: 'Chanchito crocante (220 g) acompañado de papa cocktail en finas hierbas y un mix de ensaladas frescas con palta, nabo y su ají de huacatay.',
        den: 'Crispy pork (220 g) with herbed baby potatoes and a fresh salad with avocado, turnip and huacatay chili sauce.', dfr: 'Porc croustillant (220 g) avec pommes grenaille aux fines herbes et salade fraîche à l’avocat, au navet et au piment huacatay.' },
      { id: 'carapulcra-sopa-seca', es: 'Carapulcra con sopa seca', en: 'Carapulcra with sopa seca', fr: 'Carapulcra et sopa seca', p: 37,
        des: 'Papa seca delicadamente cocida en un aromático aderezo de ajíes, especias y maní tostado, acompañada de una sopa seca de fideos y coronada con una porción de panceta de cerdo crocante (200 g).',
        den: 'Dried potato slowly cooked in an aromatic base of chilies, spices and toasted peanuts, with seasoned noodles and crispy pork belly (200 g).', dfr: 'Pomme de terre séchée mijotée dans un fond aromatique de piments, d’épices et de cacahuètes grillées, avec des nouilles assaisonnées et de la poitrine de porc croustillante (200 g).' },
      { id: 'frejoles-seco-cabrito', es: 'Frejoles con seco de cabrito', en: 'Goat stew with beans', fr: 'Ragoût de chevreau et haricots', p: 40,
        des: 'Un rico seco de cabrito al estilo norteño acompañado de unos suculentos frejoles canario con su rica sarza criolla.',
        den: 'Northern-style goat stew with hearty canary beans and criolla onion salsa.', dfr: 'Ragoût de chevreau à la mode du nord du Pérou, avec des haricots canario et une salsa criolla à l’oignon.' }
    ] }]
  },
  {
    id: 'ensaladas', es: 'Ensaladas', en: 'Salads', fr: 'Salades',
    groups: [{ items: [
      { id: 'ensalada-pachanka', es: 'Ensalada Pachanka', en: 'Pachanka salad', fr: 'Salade Pachanka', p: 22,
        des: 'Mix de lechugas, tomate cherry, jamón inglés, dados de palta y transparencias de rabanito, coronadas con hilo wantán crocante.',
        den: 'Mixed greens, cherry tomatoes, cooked ham, diced avocado and thin radish slices, topped with crispy wonton strips.', dfr: 'Mélange de laitues, tomates cerises, jambon blanc, dés d’avocat et fines lamelles de radis, couronnés de fils de wonton croustillants.' },
      { id: 'ensalada-parrillera', es: 'Ensalada parrillera', en: 'Grill salad', fr: 'Salade grillée', p: 24,
        des: 'Mix de lechugas, tomate cherry, aceitunas verdes y filete de pollo al grill, acompañado de una vinagreta de miel y mostaza.',
        den: 'Mixed greens, cherry tomatoes, green olives and grilled chicken, with a honey mustard vinaigrette.', dfr: 'Mélange de laitues, tomates cerises, olives vertes et filet de poulet grillé, avec une vinaigrette miel-moutarde.' },
      { id: 'ensalada-cesar', es: 'Ensalada César', en: 'Caesar salad', fr: 'Salade César', p: 24,
        des: 'Mix de lechuga, crutones crocantes, pechuga al grill, queso parmesano y salsa tradicional.',
        den: 'Lettuce, crunchy croutons, grilled chicken, parmesan and the classic dressing.', dfr: 'Laitue, croûtons croustillants, poulet grillé, parmesan et sauce traditionnelle.' }
    ] }]
  },
  {
    id: 'peques', es: 'Para los peques', en: 'For kids', fr: 'Pour les petits',
    groups: [{ es: 'Incluye bebida', en: 'Drink included', fr: 'Boisson incluse', items: [
      { id: 'milanesa-kids', es: 'Milanesa con papas y bebida', en: 'Breaded chicken with fries and a drink', fr: 'Escalope panée, frites et boisson', p: 25,
        des: 'Filete de pollo empanizado al panko acompañado de papitas crujientes y su bebida de cortesía.',
        den: 'Panko-breaded chicken fillet with crispy fries and a complimentary drink.', dfr: 'Filet de poulet pané au panko avec des frites croustillantes et une boisson offerte.' },
      { id: 'spaguetti-alfredo', es: 'Spaguetti al alfredo y bebida', en: 'Spaghetti Alfredo and a drink', fr: 'Spaghetti Alfredo et boisson', p: 25,
        des: 'Clásica receta con jamón pizzero fresco acompañado de su bebida.',
        den: 'The classic recipe with fresh ham, served with a drink.', dfr: 'La recette classique au jambon frais, servie avec une boisson.' }
    ] }]
  },
  {
    id: 'postres', es: 'Postres', en: 'Desserts', fr: 'Desserts',
    groups: [{ items: [
      { id: 'picarones-helado', es: 'Picarones Pachanka', en: 'Pachanka picarones', fr: 'Picarones Pachanka', p: 20,
        des: 'Clásicos y crujientes picarones bañados en una deliciosa miel, acompañados de una bola de helado.',
        den: 'Classic crispy Peruvian doughnuts in syrup, with a scoop of ice cream.', dfr: 'Beignets péruviens croustillants nappés de sirop, avec une boule de glace.' },
      { id: 'brownie-helado', es: 'Brownie con helado', en: 'Brownie with ice cream', fr: 'Brownie et glace', p: 19,
        des: 'Delicioso bizcocho de chocolate acompañado de una bola de helado con el sabor de la temporada y fudge.',
        den: 'Chocolate brownie with a scoop of seasonal ice cream and fudge.', dfr: 'Gâteau au chocolat avec une boule de glace de saison et du fudge.' },
      { id: 'cheesecake-fresa', es: 'Cheesecake de fresa', en: 'Strawberry cheesecake', fr: 'Cheesecake à la fraise', p: 18,
        des: 'Crocante masa de galleta con queso crema, coronado con su reducción de fresas dulces.',
        den: 'Crunchy biscuit base with cream cheese, topped with a sweet strawberry reduction.', dfr: 'Base croquante de biscuit et fromage frais, nappée d’une réduction de fraises.' }
    ] }]
  },
  {
    id: 'guarniciones', es: 'Guarniciones', en: 'Sides', fr: 'Accompagnements',
    groups: [{ items: [
      { id: 'porcion-de-arroz', es: 'Porción de arroz', en: 'Rice', fr: 'Riz', p: 8, des: '', den: '', dfr: '' },
      { id: 'papas-fritas', es: 'Porción de papas fritas', en: 'Fries', fr: 'Frites', p: 10, des: '', den: '', dfr: '' },
      { id: 'platano-frito', es: 'Plátano frito', en: 'Fried plantain', fr: 'Banane plantain frite', p: 6, des: '', den: '', dfr: '' },
      { id: 'huevo-frito', es: 'Huevo frito', en: 'Fried egg', fr: 'Œuf au plat', p: 3.5, des: '', den: '', dfr: '' },
      { id: 'ensalada-mixta', es: 'Ensalada mixta', en: 'Mixed salad', fr: 'Salade composée', p: 7, des: '', den: '', dfr: '' },
      { id: 'pure-de-papas', es: 'Puré de papas', en: 'Mashed potatoes', fr: 'Purée de pommes de terre', p: 12, des: '', den: '', dfr: '' },
      { id: 'pechuga-de-pollo-80g', es: 'Pechuga de pollo 80 g', en: 'Chicken breast 80 g', fr: 'Blanc de poulet 80 g', p: 12, des: '', den: '', dfr: '' }
    ] }]
  },
  {
    id: 'bebidas', es: 'Bebidas', en: 'Drinks', fr: 'Boissons',
    groups: [
      { es: 'Mocktails', en: 'Mocktails', fr: 'Mocktails', items: [
        { id: 'rojo-atardecer', es: 'Rojo atardecer', en: 'Rojo atardecer', fr: 'Rojo atardecer', p: 15, des: '', den: '', dfr: '' },
        { id: 'efervescencia', es: 'Efervescencia andina', en: 'Efervescencia andina', fr: 'Efervescencia andina', p: 15, des: '', den: '', dfr: '' },
        { id: 'sparkling-lemonade', es: 'Sparkling lemonade', en: 'Sparkling lemonade', fr: 'Limonade pétillante', p: 15, des: '', den: '', dfr: '' },
        { id: 'limonada-frutos-rojos', es: 'Limonada de frutos rojos', en: 'Red berry lemonade', fr: 'Limonade aux fruits rouges', p: 15, des: '', den: '', dfr: '' },
        { id: 'pachanka-fresh', es: 'Pachanka Fresh', en: 'Pachanka Fresh', fr: 'Pachanka Fresh', p: 15, des: '', den: '', dfr: '' },
        { id: 'limonada-clasica-vaso', es: 'Limonada clásica · vaso', en: 'Classic lemonade · glass', fr: 'Limonade classique · verre', p: 9, des: '', den: '', dfr: '' },
        { id: 'maracuya-vaso', es: 'Maracuyá · vaso', en: 'Passion fruit · glass', fr: 'Fruit de la passion · verre', p: 9, des: '', den: '', dfr: '' }
      ] },
      { es: 'Jarra', en: 'Jugs', fr: 'Carafes', items: [
        { id: 'limonada-de-hierbas', es: 'Limonada de hierbas · 1 L', en: 'Herb lemonade · 1 L', fr: 'Limonade aux herbes · 1 L', p: 24, des: '', den: '', dfr: '' },
        { id: 'maracuya-litro', es: 'Maracuyá · 1 L', en: 'Passion fruit · 1 L', fr: 'Fruit de la passion · 1 L', p: 24, des: '', den: '', dfr: '' },
        { id: 'limonada-clasica-litro', es: 'Limonada clásica · 1 L', en: 'Classic lemonade · 1 L', fr: 'Limonade classique · 1 L', p: 22, des: '', den: '', dfr: '' }
      ] },
      { es: 'Infusiones · tetera 300 ml', en: 'Herbal teas · 300 ml pot', fr: 'Infusions · théière 300 ml', items: [
        { id: 'te-anis-manzanilla', es: 'Té, anís o manzanilla', en: 'Tea, anise or chamomile', fr: 'Thé, anis ou camomille', p: 8, des: '', den: '', dfr: '' },
        { id: 'hierba-luisa', es: 'Hierba luisa', en: 'Lemongrass', fr: 'Verveine citronnée', p: 8, des: '', den: '', dfr: '' }
      ] },
      { es: 'Gaseosas y agua', en: 'Soft drinks and water', fr: 'Sodas et eau', items: [
        { id: 'coca-cola', es: 'Coca-Cola', en: 'Coca-Cola', fr: 'Coca-Cola', p: 7, des: '', den: '', dfr: '' },
        { id: 'coca-cola-zero', es: 'Coca-Cola Zero', en: 'Coca-Cola Zero', fr: 'Coca-Cola Zero', p: 7, des: '', den: '', dfr: '' },
        { id: 'inca-kola', es: 'Inca Kola', en: 'Inca Kola', fr: 'Inca Kola', p: 7, des: '', den: '', dfr: '' },
        { id: 'inca-kola-zero', es: 'Inca Kola Zero', en: 'Inca Kola Zero', fr: 'Inca Kola Zero', p: 7, des: '', den: '', dfr: '' },
        { id: 'fanta', es: 'Fanta', en: 'Fanta', fr: 'Fanta', p: 6, des: '', den: '', dfr: '' },
        { id: 'sprite', es: 'Sprite', en: 'Sprite', fr: 'Sprite', p: 6, des: '', den: '', dfr: '' },
        { id: 'agua-san-mateo', es: 'Agua San Mateo con o sin gas', en: 'San Mateo water, still or sparkling', fr: 'Eau San Mateo plate ou gazeuse', p: 5, des: '', den: '', dfr: '' }
      ] }
    ]
  },
  {
    id: 'cocteles', es: 'Cócteles y bar', en: 'Cocktails and bar', fr: 'Cocktails et bar',
    groups: [
      { es: 'Lo nuestro', en: 'House cocktails', fr: 'Nos cocktails maison', items: [
        { id: 'pachanka-citrius', es: 'Pachanka Citrius', en: 'Pachanka Citrius', fr: 'Pachanka Citrius', p: 22,
          des: 'La bebida cítrica de la casa: pisco macerado en flor de jamaica con fresa y frutos cítricos.',
          den: 'The house citrus drink: pisco infused with hibiscus, with strawberry and citrus fruits.', dfr: 'La boisson acidulée de la maison : pisco macéré à l’hibiscus, avec fraise et agrumes.' },
        { id: 'pachanka-punch', es: 'Pachanka Punch', en: 'Pachanka Punch', fr: 'Pachanka Punch', p: 22,
          des: 'Nuestro pisco de la casa macerado en canela, con zumo de piña; ligeramente cítrico y dulce.',
          den: 'Our house pisco infused with cinnamon, with pineapple juice; lightly citrusy and sweet.', dfr: 'Notre pisco maison macéré à la cannelle, avec du jus d’ananas ; légèrement acidulé et doux.' },
        { id: 'pachanka-pasion', es: 'Pachanka Pasión', en: 'Pachanka Pasión', fr: 'Pachanka Pasión', p: 22,
          des: 'Cóctel a base de ron rubio con un mix de naranja y maracuyá con aromas de huacatay, terminado con un dash de cerveza de trigo.',
          den: 'Golden rum with orange and passion fruit, a hint of huacatay and a dash of wheat beer to finish.', dfr: 'Rhum ambré, orange et fruit de la passion aux arômes de huacatay, avec une touche de bière blanche.' },
        { id: 'love-sour', es: 'Love Sour', en: 'Love Sour', fr: 'Love Sour', p: 22,
          des: 'Cóctel a base de vodka saborizado a manzana, shot de mandarina y jarabe de cereza.',
          den: 'Apple-flavoured vodka with a shot of tangerine and cherry syrup.', dfr: 'Vodka à la pomme, avec un trait de mandarine et du sirop de cerise.' },
        { id: 'jack-tropical', es: 'Jack Tropical', en: 'Jack Tropical', fr: 'Jack Tropical', p: 22,
          des: 'Bebida a base de whiskey y ron dorado con mix de piña, maracuyá y jarabe de tomillo.',
          den: 'Whiskey and golden rum with pineapple, passion fruit and thyme syrup.', dfr: 'Whiskey et rhum ambré avec ananas, fruit de la passion et sirop de thym.' },
        { id: 'nectar-amazonico', es: 'Néctar Amazónico', en: 'Néctar Amazónico', fr: 'Néctar Amazónico', p: 22,
          des: 'Bebida amazónica cítrica a base de tequila, ron dorado, maracuyá y shot de aguaymanto.',
          den: 'A citrusy Amazonian drink with tequila, golden rum, passion fruit and a shot of golden berry.', dfr: 'Boisson amazonienne acidulée à la tequila, au rhum ambré, au fruit de la passion et à l’alkékenge.' },
        { id: 'luna-andina', es: 'Luna Andina', en: 'Luna Andina', fr: 'Luna Andina', p: 22,
          des: 'Bebida de gin, arándanos, maracuyá y almíbar de frutas.',
          den: 'Gin with blueberries, passion fruit and fruit syrup.', dfr: 'Gin, myrtilles, fruit de la passion et sirop de fruits.' }
      ] },
      { es: 'Piscos', en: 'Pisco', fr: 'Pisco',
        nota: { es: 'Sabores: clásico, maracuyá, hoja de coca, flor de jamaica, eucalipto, maíz morado y canela',
          en: 'Flavours: classic, passion fruit, coca leaf, hibiscus, eucalyptus, purple corn and cinnamon',
          fr: 'Parfums : classique, fruit de la passion, feuille de coca, hibiscus, eucalyptus, maïs violet et cannelle' }, items: [
        { id: 'pisco-sour', es: 'Pisco sour', en: 'Pisco sour', fr: 'Pisco sour', p: 24, des: '', den: '', dfr: '' },
        { id: 'chilcano', es: 'Chilcano', en: 'Chilcano', fr: 'Chilcano', p: 22, des: '', den: '', dfr: '' }
      ] },
      { es: 'Cervezas', en: 'Beers', fr: 'Bières', items: [
        { id: 'pilsen', es: 'Pilsen', en: 'Pilsen', fr: 'Pilsen', p: 12, des: '', den: '', dfr: '' },
        { id: 'cusquena', es: 'Cusqueña dorada, trigo o negra', en: 'Cusqueña golden, wheat or dark', fr: 'Cusqueña blonde, blanche ou brune', p: 12, des: '', den: '', dfr: '' },
        { id: 'corona', es: 'Corona', en: 'Corona', fr: 'Corona', p: 13, des: '', den: '', dfr: '' }
      ] },
      { es: 'Tequila, vodka y gin', en: 'Tequila, vodka and gin', fr: 'Tequila, vodka et gin', items: [
        { id: 'jose-cuervo-shot', es: 'José Cuervo · shot', en: 'José Cuervo · shot', fr: 'José Cuervo · shot', p: 18, des: '', den: '', dfr: '' },
        { id: 'smirnoff-naranja', es: 'Smirnoff con jugo de naranja', en: 'Smirnoff with orange juice', fr: 'Smirnoff et jus d’orange', p: 22, des: '', den: '', dfr: '' },
        { id: 'absolut-naranja', es: 'Absolut con jugo de naranja', en: 'Absolut with orange juice', fr: 'Absolut et jus d’orange', p: 22, des: '', den: '', dfr: '' },
        { id: 'beefeater-tonic', es: 'Beefeater tonic', en: 'Beefeater and tonic', fr: 'Beefeater tonic', p: 25, des: '', den: '', dfr: '' }
      ] },
      { es: 'Ron y whisky', en: 'Rum and whisky', fr: 'Rhum et whisky', items: [
        { id: 'cuba-libre', es: 'Cuba libre', en: 'Cuba libre', fr: 'Cuba libre', p: 22, des: '', den: '', dfr: '' },
        { id: 'flor-de-cana-12', es: 'Flor de Caña 12 años', en: 'Flor de Caña 12 years', fr: 'Flor de Caña 12 ans', p: 28, des: '', den: '', dfr: '' },
        { id: 'mojito', es: 'Mojito', en: 'Mojito', fr: 'Mojito', p: 24, des: '', den: '', dfr: '' },
        { id: 'jack-daniels', es: 'Jack Daniel’s', en: 'Jack Daniel’s', fr: 'Jack Daniel’s', p: 25, des: '', den: '', dfr: '' },
        { id: 'jack-daniels-honey', es: 'Jack Daniel’s Honey', en: 'Jack Daniel’s Honey', fr: 'Jack Daniel’s Honey', p: 25, des: '', den: '', dfr: '' }
      ] },
      { es: 'Vinos', en: 'Wine', fr: 'Vins', items: [
        { id: 'sangria-copa', es: 'Sangría · copa', en: 'Sangria · glass', fr: 'Sangria · verre', p: 20, des: '', den: '', dfr: '' },
        { id: 'tinto-de-verano', es: 'Tinto de verano', en: 'Tinto de verano', fr: 'Tinto de verano', p: 24, des: '', den: '', dfr: '' }
      ] }
    ]
  }
];
