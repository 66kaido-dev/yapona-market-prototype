const fallbackProducts = [
  {
    "name": "Золотой Гребешок (8 шт.)",
    "category": "Съешь Владивосток",
    "price": 868,
    "description": "Гребешок, авокадо, масаго, томаго, сливочный сыр, унаги. Он как золотой мост — изящный, мощный и незабываемый на вкус. Идеален для тех, кто ценит эсте",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Ffb89f89559f6d17e30e9d782394205f1.JPEG&folder=yapona"
  },
  {
    "name": "Дары моря (8 шт.)",
    "category": "Съешь Владивосток",
    "price": 903,
    "description": "Гребешок, креветка, сливочный сыр, лист салата, тобико, спайси соус. Ролл с балансом: нежные морепродукты и лёгкая острота — как луч маяка в тумане. Т",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fa5e11c8347c9dd55cac7f454d7f4e608.JPEG&folder=yapona"
  },
  {
    "name": "Морская нежность (8 шт.)",
    "category": "Съешь Владивосток",
    "price": 937,
    "description": "Гребешок, креметте, огурец, масаго. На вкус как прогулка по набережной Владивостока в тёплый вечер. Спортивная гавань — сердце набережной Владивостока",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fb3832204fccd8a3df6a0391235ed1172.JPEG&folder=yapona"
  },
  {
    "name": "Остров Русский (2 шт.)",
    "category": "Съешь Владивосток",
    "price": 472,
    "description": "Суши с гребешком — гастрономическое утро на берегу острова. Вкус — свежий, как дыхание моря. Русский остров — один из самых живописных уголков Приморь",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F4d1952266c7fdf54de4a2bc7088bd4c7.JPEG&folder=yapona"
  },
  {
    "name": "Ролл Фуникулёр (8 шт.)",
    "category": "Съешь Владивосток",
    "price": 943,
    "description": "Тёплый ролл во фритюре: гребешок в понзу, сливочный сыр, тобико, тамаго. Каждый слой — как плавный подъём по склону, незабываемый и яркий. Владивосток",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F5eb0c99796d1f6e7ea75c1ac2cd1244f.JPEG&folder=yapona"
  },
  {
    "name": "НаГребне (3 шт.)",
    "category": "Съешь Владивосток",
    "price": 598,
    "description": "Гункан с гребешком и соусом на пряной основе. Как мыс Тобизина — дикий, яркий, запоминающийся. Морская свежесть здесь звучит глубже. Мыс Тобизина на Р",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F067fbdfb59bb09069b950c390d80a0fe.JPEG&folder=yapona"
  },
  {
    "name": "Микс морской зелени",
    "category": "Съешь Владивосток",
    "price": 351,
    "description": "Салат из вакаме. Чистый, морской, хрустящий — как берег острова без людей. 📍 Остров Рикорда — незаселённый остров в заливе Петра Великого. Назван в ч",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fc6a6dabb574f347f68f73e8039c37c1b.JPEG&folder=yapona"
  },
  {
    "name": "Золотой Гребешок (8 шт.)",
    "category": "Роллы",
    "price": 868,
    "description": "Гребешок, авокадо, масаго, томаго, сливочный сыр, унаги. Он как золотой мост — изящный, мощный и незабываемый на вкус. Идеален для тех, кто ценит эсте",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F2c5de284f1dc222fbf220ba6dbc47c97.JPEG&folder=yapona"
  },
  {
    "name": "Дары моря (8 шт.)",
    "category": "Роллы",
    "price": 903,
    "description": "Гребешок, креветка, сливочный сыр, лист салата, тобико, спайси соус. Ролл с балансом: нежные морепродукты и лёгкая острота — как луч маяка в тумане. Т",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fcf67f741a219e8e96f97afda3b921154.JPEG&folder=yapona"
  },
  {
    "name": "Калифорния с Лососем (8 шт.)",
    "category": "Роллы",
    "price": 799,
    "description": "Фирменный рис, атлантический лосось, огурец, майонез, масаго оранжевая (8 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fe0840ec239943ac278315c496430a9c3.JPEG&folder=yapona"
  },
  {
    "name": "Морская нежность (8 шт.)",
    "category": "Роллы",
    "price": 937,
    "description": "Гребешок, креметте, огурец, масаго. На вкус как прогулка по набережной Владивостока в тёплый вечер. Спортивная гавань — сердце набережной Владивостока",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F548d57e82013f678e2a6113f5a7cf61f.JPEG&folder=yapona"
  },
  {
    "name": "Калифорния с крабом (8 шт.)",
    "category": "Роллы",
    "price": 615,
    "description": "Фирменный рис, снежный краб (имитация), огурец, масаго оранжевая, майонез.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F752a3c47b532cb08cc27e6cf1d93908a.JPEG&folder=yapona"
  },
  {
    "name": "Сливочный Угорь (8 шт.)",
    "category": "Роллы",
    "price": 868,
    "description": "Фирменный рис, сыр креметте, копчёный угорь, масаго оранжевая, огурец, соус \"Унаги\", кунжут (8 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F7e9a01d30e897752b2b3569ad34b86d9.JPEG&folder=yapona"
  },
  {
    "name": "Тайский Ролл (8 шт.)",
    "category": "Роллы",
    "price": 661,
    "description": "Фирменный рис, лосось, сыр творожный, такуан, кунжут (8 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F81d4998bd8ac7e080d5165c647a6e668.JPEG&folder=yapona"
  },
  {
    "name": "Калифорния с Тунцом (8 шт.)",
    "category": "Роллы",
    "price": 719,
    "description": "Фирменный рис, тунец, огурец, тобико оранжевая, майонез.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F950df2fcf072c724c132e124731e9466.JPEG&folder=yapona"
  },
  {
    "name": "Цезарь Маки ( 8 шт.)",
    "category": "Роллы",
    "price": 587,
    "description": "Фирменный рис, хрустящая курочка, японский омлет \"Тамаго\", сливочный сыр, масаго, соус унаги.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F7828b0f2036524a2902ecec26ac22064.JPEG&folder=yapona"
  },
  {
    "name": "Филадельфия Классическая (8 шт.)",
    "category": "Роллы",
    "price": 845,
    "description": "Фирменный рис, атлантический лосось, сливочный сыр.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F9d5f78e19a0577781074fc1d9e69939a.JPEG&folder=yapona"
  },
  {
    "name": "ЛяФорель (6 шт)",
    "category": "Роллы",
    "price": 719,
    "description": "Фирменный рис,тамаго, лосось, огурец, сливочный сыр, тобико.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fc51d67e24a6f691904152d30c9cd87ab.JPEG&folder=yapona"
  },
  {
    "name": "Сердце Дракона (8шт.)",
    "category": "Роллы",
    "price": 788,
    "description": "Фирменный рис, сыр креметте, атлантический лосось, огурец,масаго оранжевая, мосаго зелёная.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fc9f3da30be560ced804535dbb6fc8a5d.JPEG&folder=yapona"
  },
  {
    "name": "Филадельфия с огурцом (8 шт.)",
    "category": "Роллы",
    "price": 863,
    "description": "Фирменный рис, атлантический лосоь, сливочный сыр, свежий огурец.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F07af13ea10bee1cb09b1b8dcab6c17f0.JPEG&folder=yapona"
  },
  {
    "name": "Калифорния с Креветкой (8 шт)",
    "category": "Роллы",
    "price": 776,
    "description": "Фирменный рис, креветка в кляре, икра масаго, свежий огурец, спайси соус.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F4238f4d07e3d3fdbc23c060e080222fb.JPEG&folder=yapona"
  },
  {
    "name": "Сливочный лосось (8 шт.)",
    "category": "Роллы",
    "price": 857,
    "description": "Фирменный рис, лосось, сыр креметте, масаго, огурец (8 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F8e5d0988e52ff5c0bbd5df55c48b5feb.JPEG&folder=yapona"
  },
  {
    "name": "Гавайский Маки (8 шт).",
    "category": "Роллы",
    "price": 788,
    "description": "Фирменный рис, копченый угрь, сыр креметте, спелое манго, соус унаги, кунжут.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F531aee4f8965f7252b62d815e750e3e5.JPEG&folder=yapona"
  },
  {
    "name": "Салмон Скин (8 шт)",
    "category": "Роллы",
    "price": 627,
    "description": "Фирменный рис, лосось,масаго,огурец, соус унаги, спайси соус.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fcdd568335681cc3096d55d29677c6c32.JPEG&folder=yapona"
  },
  {
    "name": "Сёгун (8шт.)",
    "category": "Роллы",
    "price": 604,
    "description": "Фирменный рис, лосось в остром соусе, японский омлет тамаго и свежий хрустящий огурец.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F05260ccc8a18e950112cc9e3191b97b4.JPEG&folder=yapona"
  },
  {
    "name": "Флорида Спайси (8 шт.)",
    "category": "Роллы",
    "price": 788,
    "description": "Фирменный рис, атлантический лосось, соус спайс, огурец и зелёная масаго.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F398599cfe934186567eee8f1c94c4ffe.JPEG&folder=yapona"
  },
  {
    "name": "Фиш-Н-Шримс (8 шт.)",
    "category": "Роллы",
    "price": 886,
    "description": "Фирменный рис, сыр креметте, атлантический лосось, копчёный угорь, креветка, огурец, соус унаги и масаго.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F71acef9518b46c3134a1bed822a25ec8.JPEG&folder=yapona"
  },
  {
    "name": "Лосось с Манго (8 шт.)",
    "category": "Роллы",
    "price": 799,
    "description": "Фирменный рис, спайси-лосось, свежий манго, сливочный сыр, масаго и японский омлет тамаго.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F4446270653e138f516f3e21023238afa.JPEG&folder=yapona"
  },
  {
    "name": "Калифорния Пиканте (8шт.)",
    "category": "Роллы",
    "price": 753,
    "description": "Фирменный рис, снежный краб (имитация краба), тобико оранжевая, японский омлет (тамаго), огурец и сыр Чеддер. Количество: 8 шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F3f942474a62565f1dbf861b405389eb3.JPEG&folder=yapona"
  },
  {
    "name": "Домино (8шт.)",
    "category": "Роллы",
    "price": 811,
    "description": "Фирменный рис, лосось, копченый угорь,тобико оранжевая, фирменный рис, соус унаги, кунжут.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F5bd942ab0820f612188eec1aafc6b85a.JPEG&folder=yapona"
  },
  {
    "name": "Гейша Ролл (8шт.)",
    "category": "Роллы",
    "price": 604,
    "description": "Фирменный рис, хрустящая креветка, фирменный рис, сливочный сыр, огурец, нори.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F47424e753c6adcd9dcda051973ba6f16.JPEG&folder=yapona"
  },
  {
    "name": "Тамаго Сяке (8 шт.)",
    "category": "Роллы",
    "price": 598,
    "description": "Фирменный рис, атлантический лосось, сыр креметте и тамаго.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fe08cd46591c7b198fdff7a2c78edd9ad.JPEG&folder=yapona"
  },
  {
    "name": "Тамаго Чиз (8 шт.)",
    "category": "Роллы",
    "price": 776,
    "description": "Фирменный рис, сыр креметте, копчёный угорь, тамаго, огурец, соус унаги (8 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F278ed90da30b390c31c243e3b68883e6.JPEG&folder=yapona"
  },
  {
    "name": "Кумитё (8 шт.)",
    "category": "Роллы",
    "price": 730,
    "description": "Фирменный рис, огурец, масаго, тунец, снежный краб (имитация).",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F4fe91647b0945ebe0cfc7a83c4471624.JPEG&folder=yapona"
  },
  {
    "name": "Туна Пиканте (8 шт.)",
    "category": "Роллы",
    "price": 592,
    "description": "Фирменный рис, тунец, хияши вакаме, сыр креметте и кунжут.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fcd7e3467f0f1409c276bddfc5f26fedc.JPEG&folder=yapona"
  },
  {
    "name": "Креветка ролл (6шт.)",
    "category": "Роллы",
    "price": 403,
    "description": "Фирменный рис, нори, вареная креветка и огурец.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fdf0e35f94cceb080bafeb3678d3c1bf6.JPEG&folder=yapona"
  },
  {
    "name": "Лосось ролл (6 шт.)",
    "category": "Роллы",
    "price": 472,
    "description": "Фирменный рис, нори и атлантический лосось.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F74db81dc525b14809f8f21cdb9533c49.JPEG&folder=yapona"
  },
  {
    "name": "Огурец Ролл (6 шт.)",
    "category": "Роллы",
    "price": 288,
    "description": "Фирменный рис, нори, огурец и кунжут.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fe8bb83464b573faf95c326765fcdbe4e.JPEG&folder=yapona"
  },
  {
    "name": "Тобико огурец ролл (6 шт.)",
    "category": "Роллы",
    "price": 305,
    "description": "Фирменный рис, нори, тобико и огурец.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Ff3b7780863e8b0eb8896f208d2460718.JPEG&folder=yapona"
  },
  {
    "name": "Тунец ролл (6 шт.)",
    "category": "Роллы",
    "price": 385,
    "description": "Фирменный рис, атлантический тунец и нори.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fa6730a616c70abc8d7a5bc7ef795824f.JPEG&folder=yapona"
  },
  {
    "name": "Угорь ролл (6 шт.)",
    "category": "Роллы",
    "price": 495,
    "description": "Фирменный рис, копчёный угорь, кунжут и нори.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F50b36f5c676b8079dbc2b6fdc4a40436.JPEG&folder=yapona"
  },
  {
    "name": "Ролл Фуникулёр (8 шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 943,
    "description": "Тёплый ролл во фритюре: гребешок в понзу, сливочный сыр, тобико, тамаго. Каждый слой — как плавный подъём по склону, незабываемый и яркий. Владивосток",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fe60f8c1a49ee52018b2b8e3cd9d5dd65.JPEG&folder=yapona"
  },
  {
    "name": "Горячий по Японски (8 шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 776,
    "description": "Фирменный рис, лосось, огурец, кляр, сыр Креметте, масаго чёрная, соус терияки и соус васаби. Количество: 8 шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fddd05bb39da9000921900ed86970c40e.JPEG&folder=yapona"
  },
  {
    "name": "Запечённый с Лососем (8 шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 719,
    "description": "фирменный рис, лосось, свежий огурец, сыр Чеддер, соус тонкацу, кунжут белый.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fa233fba9be00ba8e09f70a76f9d925ff.JPEG&folder=yapona"
  },
  {
    "name": "Калифорния Пиканте (8шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 753,
    "description": "Фирменный рис, снежный краб (имитация краба), тобико оранжевая, японский омлет (тамаго), огурец и сыр Чеддер. Количество: 8 шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F3f942474a62565f1dbf861b405389eb3.JPEG&folder=yapona"
  },
  {
    "name": "Кани Хот рору (8шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 627,
    "description": "Фирменный рис, сыр Креметте, огурец, имитация снежного краба, сыр Чеддер, тобико, кунжут и соус спайси. Количество: 8 шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F9aa65bd3b3a61c9d7d1308435a8dd32e.JPEG&folder=yapona"
  },
  {
    "name": "Чикен Хот Рору (8 шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 615,
    "description": "Фирменный рис, хрустящая курочка, масаго, сливочный сыр для запекания и японская редька \"Такуан\". Количество: 8 шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F201c2a5703bd1bc422c7e620581cbae6.JPEG&folder=yapona"
  },
  {
    "name": "Тацу Рору (8 шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 713,
    "description": "фирменный рис, сыр креметте, креветка в темпура, огурец, соус унаги, тобико зеленая.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fd6cdea83a1193308619664a6b990a260.JPEG&folder=yapona"
  },
  {
    "name": "Криспи Чикен (8 шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 558,
    "description": "фирменный рис, японский омлет \"тамаго\", огруец, куринное филе, соус унаги.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F645536c8570c00dd4b09c67653dfab67.JPEG&folder=yapona"
  },
  {
    "name": "Сакура Ролл (8 шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 707,
    "description": "Фирменный рис, снежный краб (имитация краба), масаго красная, огурец, соус ореховый, соус терияки.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F2883c1f703f71d4d0bb2b1cbe5573e39.JPEG&folder=yapona"
  },
  {
    "name": "Хитоши (8 шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 569,
    "description": "фирменный рис, снежный краб (имитация краба), сливочный сыр, огурец, тобико оранжевая.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F3fd7e6f088e635a4e365134caed411c4.JPEG&folder=yapona"
  },
  {
    "name": "Марина Бэй (6 шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 742,
    "description": "Фирменный рис, лосось, сыр Креметте, огурец, масаго черная, соус терияки и соус васаби. Количество: 6 шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F1792c05be00a1df7bd4e5524181f4b57.JPEG&folder=yapona"
  },
  {
    "name": "Унадзю Маки (8 шт.)",
    "category": "Темпура и запечённые роллы",
    "price": 627,
    "description": "Фирменный рис, угорь копченый, сыр Креметте, масаго красная, унаги соус, омлет тамаго.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F3b8636fb51b59d7d2267619bd298f472.JPEG&folder=yapona"
  },
  {
    "name": "Суши угорь (2шт.)",
    "category": "Гунканы и суши",
    "price": 360,
    "description": "Угорь, фирменный рис, васаби, кунжутный соус и нори. Количество: 2 шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F8e55f6f0cef87d2159e12e7007d457fe.JPEG&folder=yapona"
  },
  {
    "name": "Суши Тунец (2шт.)",
    "category": "Гунканы и суши",
    "price": 315,
    "description": "Тунец, фирменный рис, васаби и водоросли чука. Количество: 2 шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fcb69e2106351d1f1cc9c9e17a702048e.JPEG&folder=yapona"
  },
  {
    "name": "Суши Лосось (2шт.)",
    "category": "Гунканы и суши",
    "price": 315,
    "description": "Лосось, фирменный рис, васаби, тобико черная. Количество: 2 шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F476d3f441dadc0d3f4c19bdcdef05629.JPEG&folder=yapona"
  },
  {
    "name": "Суши Креветка (2шт.)",
    "category": "Гунканы и суши",
    "price": 315,
    "description": "Тигровая креветка, фирменный рис, васаби. Количество: 2 шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fa23709a405af8d44e88d2ee93338e38d.JPEG&folder=yapona"
  },
  {
    "name": "Остров Русский (2 шт.)",
    "category": "Гунканы и суши",
    "price": 472,
    "description": "Суши с гребешком — гастрономическое утро на берегу острова. Вкус — свежий, как дыхание моря. Русский остров — один из самых живописных уголков Приморь",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F4a0f04e5435dcd25cda23d771f6c3a6b.JPEG&folder=yapona"
  },
  {
    "name": "Суши Тамаго (2шт.)",
    "category": "Гунканы и суши",
    "price": 315,
    "description": "Японский омлет, фирменный рис, васаби, тобико оранжевая и нори. Количество: 2 шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F551421e94385c0734add6e3e12a39be8.JPEG&folder=yapona"
  },
  {
    "name": "Гункан Лосось Спайси (3 шт.)",
    "category": "Гунканы и суши",
    "price": 380,
    "description": "Лосось, соус спайси, фирменный рис и нори.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F31f9c330469a7d7f4830a28efdcd896f.JPEG&folder=yapona"
  },
  {
    "name": "НаГребне (3 шт.)",
    "category": "Гунканы и суши",
    "price": 598,
    "description": "Гункан с гребешком и соусом на пряной основе. Как мыс Тобизина — дикий, яркий, запоминающийся. Морская свежесть здесь звучит глубже. Мыс Тобизина на Р",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fc14b4824eb7b359aad79091e3c4cc4b0.JPEG&folder=yapona"
  },
  {
    "name": "Гункан Тунец Спайси (3 шт.)",
    "category": "Гунканы и суши",
    "price": 380,
    "description": "Тунец, фирменный рис, соус спайс и нори.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F9770bac6e2b4bd4ebf789ded92f767ea.JPEG&folder=yapona"
  },
  {
    "name": "Гункан Угорь Спайси (3 шт.)",
    "category": "Гунканы и суши",
    "price": 380,
    "description": "Фирменный рис, копчёный угорь, соус спайс и нори.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F1461cdc1d58905fb7a819fb29bb4f7e7.JPEG&folder=yapona"
  },
  {
    "name": "Гункан Икра Тобико (3 шт.)",
    "category": "Гунканы и суши",
    "price": 340,
    "description": "Фирменный рис, тобико оранжевая и нори.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Ffdbf0a090a508afcb62f9c22ec45b7a2.JPEG&folder=yapona"
  },
  {
    "name": "Гункан Вакамэ (3 шт.)",
    "category": "Гунканы и суши",
    "price": 340,
    "description": "Фирменный рис, водоросли чука, кунжутный соус и кунжут.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F4e0ecf3895ec5acc82247189108e881b.JPEG&folder=yapona"
  },
  {
    "name": "Темпура сет (38 шт.)",
    "category": "Сеты",
    "price": 3499,
    "description": "Тацу рору (8 шт.), Марина бей (6 шт.), Сакура ролл (8 шт.), Хитоши (8 шт.), Горячий по японски (8 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F2809960840441c6560e18d9f46532bb6.JPEG&folder=yapona"
  },
  {
    "name": "Большой горячий сет",
    "category": "Сеты",
    "price": 4990,
    "description": "Креветка в сухарях (6 шт.), Тацу рору (8 шт.),Фуникулер (8 шт.), Горячий по японски (8 шт.), Запечный с лососем (8 шт.), Марина бей (6 шт.), Сырные па",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fe87f2adeadd62dfdded88f0b3833e478.JPEG&folder=yapona"
  },
  {
    "name": "Горячий сет (40 шт.)",
    "category": "Сеты",
    "price": 2990,
    "description": "Хитоши (8 шт.), Криспи чикен (8 шт.), Тацу рору (8 шт.), Кани хот рору (8 шт.), Запеченый с лососем (8 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F832d0d82632f00d187937ec15de9b335.JPEG&folder=yapona"
  },
  {
    "name": "Ягурман (42шт.)",
    "category": "Сеты",
    "price": 3611,
    "description": "Роллы: тунец (6 шт.), лосось (6 шт.), креветка (6 шт.), тобико с огурцом (6 шт.), салмон скин (6 шт.), унаги скин (6 шт.). Суши: лосось (4 шт.), тунец",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F0e25a273f786e144622065a97af12cdf.JPEG&folder=yapona"
  },
  {
    "name": "Гриль Сет №2 (24шт.)",
    "category": "Сеты",
    "price": 2179,
    "description": "Сет 24шт. Калифония пиканте (8 шт.), теплый ролл сакура (8 шт.), запеченный с лососем (8 шт.) 24шт.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F97d12cc6a8d22ccb16ce99019ba5ea20.JPEG&folder=yapona"
  },
  {
    "name": "Дуэт (56шт.)",
    "category": "Сеты",
    "price": 5233,
    "description": "Сет- 56 шт. Роллы: филаделфия классическая (8 шт.), калифориня с лососем (8 шт.), флорида спайс (8 шт.), тайский ролл (8 шт.), огурец ролл (6 шт.), ту",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fb92e3509620986a86c7c1719f4af6c39.JPEG&folder=yapona"
  },
  {
    "name": "Салмон Сет (30 шт.)",
    "category": "Сеты",
    "price": 2789,
    "description": "Сет - 30шт. Калифорния с лососем (8 шт.), сливочный лосось (8 шт.),тайский ролл (8 шт.), острый лосось ролл (6 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F31cd311d6ae7311a10c75b24ce68e9fc.JPEG&folder=yapona"
  },
  {
    "name": "Калифорния Style (12 шт.)",
    "category": "Сеты",
    "price": 1898,
    "description": "Сет-12шт. Суши: лосось (2 шт.), тунец (2 шт.), угорь (2 шт.), креветка (4шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F43ba2829dcc53db4fd40c616d2ef4f98.JPEG&folder=yapona"
  },
  {
    "name": "Страсти по Тунцу (30шт.)",
    "category": "Сеты",
    "price": 2427,
    "description": "Сет - 30шт. Калифорния с тунцом (8 шт.), кумитё (8 шт.), туна пиканте (8 шт.), тунец ролл (6 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fcb7600ec635f5ae9a736cb37e5ca303b.JPEG&folder=yapona"
  },
  {
    "name": "Все звёзды (28 шт)",
    "category": "Сеты",
    "price": 3134,
    "description": "Сет - 28шт. калифорния с креветкой (8 шт.), сегун ( 8 шт.), Суши; лосось (2 шт.), тунец (2 шт.), угорь (2 шт.) гунканы: лосось (2 шт.), тунец (2 шт.),",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fa082ddfce74d660c86ba8252e49f58f1.JPEG&folder=yapona"
  },
  {
    "name": "Запечённые Хиты (32 шт)",
    "category": "Сеты",
    "price": 2622,
    "description": "Сет - 32шт. Теплые роллы: хитоши (8 шт.), сакура ролл (8 шт.) Запеченные роллы: кани хот рору (8 шт.), запеченный с лососем (8 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fe17c450775ac9b504c9b3c2adca49cfa.JPEG&folder=yapona"
  },
  {
    "name": "Гриль Сет (20 шт.)",
    "category": "Сеты",
    "price": 1852,
    "description": "Сет - 20шт. калифония пиканте (8 шт.), запеченный с лососем (8 шт.) запеченные гунканы: салмон (2 шт.), краб (2 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fdb1371ecf7774af819e5a3c0dfa42288.JPEG&folder=yapona"
  },
  {
    "name": "Сет №2 (42шт.)",
    "category": "Сеты",
    "price": 3191,
    "description": "Сет - 42шт. филадельфия классическая (8 шт.), тамаго сяке (8 шт.), тайский ролл (8 шт.), угорь ролл (6 шт.), огурец ролл (6 шт.), тобико огурец ролл (",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F79d48e95cd2df88467c6a3e675e58c8c.JPEG&folder=yapona"
  },
  {
    "name": "Вечно зелёный",
    "category": "Салаты",
    "price": 526,
    "description": "Вакаме, чука, эдаме бобы, свежий огурец, ореховая заправка.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F653c9a0b1dd8b5e2235044dd7ffe57d5.JPEG&folder=yapona"
  },
  {
    "name": "Салат с баклажанами",
    "category": "Салаты",
    "price": 569,
    "description": "Баклажан, помидоры свежие, кинза, чеснок, кунжут — соус сладкий чили.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fbdf69404738073cfb338d8425830a447.JPEG&folder=yapona"
  },
  {
    "name": "Микс морской зелени",
    "category": "Салаты",
    "price": 351,
    "description": "Салат из вакаме. Чистый, морской, хрустящий — как берег острова без людей. 📍 Остров Рикорда — незаселённый остров в заливе Петра Великого. Назван в ч",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F67a928ce8a1618f26002f92d552b1c19.JPEG&folder=yapona"
  },
  {
    "name": "Поке с Лососем",
    "category": "Поке",
    "price": 750,
    "description": "Описание: филе лосося, фирменный рис, эдамамэ, свежий огурец, водоросли чука, соус спайс.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F0646d3cf98d74b31b6ca058b8171747a.JPEG&folder=yapona"
  },
  {
    "name": "Поке с Креветкой",
    "category": "Поке",
    "price": 730,
    "description": "Описание: креветка в сухарях, фирменный рис, эдамамэ, свежий огурец, водоросли чука, соус спайси.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fb661514bc4be354e662b993587345b77.JPEG&folder=yapona"
  },
  {
    "name": "Поке с Курицей",
    "category": "Поке",
    "price": 710,
    "description": "Описание: нежная курица фри, фирменный рис, эдамамэ, свежий огурец, водоросли чука, соус спайси.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F0f88122645ed8db67ecd62601604247a.JPEG&folder=yapona"
  },
  {
    "name": "Мисо Классик",
    "category": "Супы",
    "price": 368,
    "description": "традиционный японский суп из соевых бобов, водоросли вакамэ, тофу, грибы опята, кунжут.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F981ab4a3bcafac6af4c515ea7530fc41.JPEG&folder=yapona"
  },
  {
    "name": "Мисо с Лососем",
    "category": "Супы",
    "price": 564,
    "description": "Мисо-паста, лосось, тофу, водоросли вакаме, грибы опята, кунжут.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fbda5879014a726e0683a269eacb0031e.JPEG&folder=yapona"
  },
  {
    "name": "Том Ям",
    "category": "Супы",
    "price": 610,
    "description": "бульон том-ям, кокосовое молоко, креветки, кальмар, грибы шиитаке, кунжут, кинза.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F62c47616b0abca302b6ef78b6c29c8d4.JPEG&folder=yapona"
  },
  {
    "name": "Эби Гратен",
    "category": "Горячее",
    "price": 750,
    "description": "Описание: Фирменный рис, тамаго омлет, тигровые креветки, сыр чеддер, майонез, масаго, соус унаги.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fc56f8760b79a4ec7a9fff498a2a29e95.JPEG&folder=yapona"
  },
  {
    "name": "Салмон Гратен",
    "category": "Горячее",
    "price": 750,
    "description": "Описание: Фирменный рис, тамаго омлет, лосось, сыр чеддер, майонез, масаго, соус унаги.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F1654a7df9f52a556455b4169a545d0a4.JPEG&folder=yapona"
  },
  {
    "name": "Наггетсы куриные (5шт.)",
    "category": "Горячее",
    "price": 420,
    "description": "Куриные нагетсы в панировке 5 (шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F64244d60d96d3f850faecc9a0f4a6ab4.JPEG&folder=yapona"
  },
  {
    "name": "Креветка в сухарях (6 шт.)",
    "category": "Горячее",
    "price": 650,
    "description": "Тигровая креветка, кляр, сухари панированные, соус сладкий васаби.",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Ffbb313a69ad789b2875c4c43116c87c1.JPEG&folder=yapona"
  },
  {
    "name": "Чебу Сан с сыром 3 шт.",
    "category": "Горячее",
    "price": 420,
    "description": "Блюдо из каталога",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fb6cd6b5d932a5fb8c34faf85cd6ab1da.JPEG&folder=yapona"
  },
  {
    "name": "Стрипсы Куриные",
    "category": "Горячее",
    "price": 420,
    "description": "Блюдо из каталога",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Ff0e69217dc879d5dae3b9a57f7a899f9.JPEG&folder=yapona"
  },
  {
    "name": "Coca-Cola Original 0,33 л",
    "category": "Напитки",
    "price": 180,
    "description": "Блюдо из каталога",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fc5498a796cf6e95f01961f9c90cd5bf7.JPEG&folder=yapona"
  },
  {
    "name": "Большой горячий сет",
    "category": "Новинки",
    "price": 4990,
    "description": "Креветка в сухарях (6 шт.), Тацу рору (8 шт.),Фуникулер (8 шт.), Горячий по японски (8 шт.), Запечный с лососем (8 шт.), Марина бей (6 шт.), Сырные па",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fe87f2adeadd62dfdded88f0b3833e478.JPEG&folder=yapona"
  },
  {
    "name": "Горячий сет (40 шт.)",
    "category": "Новинки",
    "price": 2990,
    "description": "Хитоши (8 шт.), Криспи чикен (8 шт.), Тацу рору (8 шт.), Кани хот рору (8 шт.), Запеченый с лососем (8 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2F832d0d82632f00d187937ec15de9b335.JPEG&folder=yapona"
  },
  {
    "name": "Темпура сет (38 шт.)",
    "category": "Новинки",
    "price": 3499,
    "description": "Тацу рору (8 шт.), Марина бей (6 шт.), Сакура ролл (8 шт.), Хитоши (8 шт.), Горячий по японски (8 шт.)",
    "image": "https://storage.s2.sellkit.ru/getImageCDN.php?compressionQuality=90&crop=0&background=1&format=webp&domain=yapona-panel.s2.sellkit.ru&time=8&url=%2Fcontent%2Fyapona_%2Fplates%2Fcb240366c9386f41e17d7e27bfb836a4.JPEG&folder=yapona"
  }
];

const productGrid = document.querySelector("[data-products]");
const cartItems = document.querySelector("[data-cart-items]");
const cartCount = document.querySelector("[data-cart-count]");
const cartTotal = document.querySelector("[data-cart-total]");
const cartProgress = document.querySelector("[data-cart-progress]");
const categoryTabs = document.querySelector("[data-category-tabs]");
const cityButtons = document.querySelectorAll("[data-city]");
const cityPhone = document.querySelector("[data-city-phone]");
const secondaryPhone = document.querySelector("[data-secondary-phone]");
const locationTitle = document.querySelector("[data-location-title]");
const locationSubtitle = document.querySelector("[data-location-subtitle]");
const placeTitle = document.querySelector("[data-place-title]");
const placeTime = document.querySelector("[data-place-time]");
const deliveryTitle = document.querySelector("[data-delivery-title]");
const deliverySubtitle = document.querySelector("[data-delivery-subtitle]");
const searchInput = document.querySelector("[data-search]");
const sliderShell = document.querySelector(".slider-shell");
const sliderDots = document.querySelector(".slider-dots");
let slides = document.querySelectorAll("[data-slide]");
let dots = document.querySelectorAll("[data-slide-dot]");
const cart = new Map();
let activeSlide = 0;
let slideTimer;
let activeProductId = null;

const fallbackCategoryOrder = [
  "Съешь Владивосток",
  "Роллы",
  "Темпура и запечённые роллы",
  "Гунканы и суши",
  "Сеты",
  "Салаты",
  "Поке",
  "Супы",
  "Горячее",
  "Напитки",
  "Доп. товары",
  "Промокоды",
];

const formatter = new Intl.NumberFormat("ru-RU");
const cityCatalogs = window.YAPONA_CITY_CATALOGS || {
  moscow: {
    label: "Москва",
    phone: "+7 (499) 117-00-12",
    phoneHref: "tel:+74991170012",
    locationTitle: "Япона Мичуринский",
    locationSubtitle: "Мичуринский просп., 21 к6 · ожидание 15 минут",
    categories: fallbackCategoryOrder,
    products: fallbackProducts,
    promos: [],
  },
};
let activeCity = "moscow";
let products = [];
let categoryOrder = [];

function shortCategoryName(category) {
  const labels = {
    "Темпура и запечённые роллы": "Темпура",
    "Гунканы и суши": "Суши",
    "Суши и Гунканы": "Суши",
    "Доп. товары": "Доп. товары",
  };
  return labels[category] || category;
}

function normalizeProducts(items, city) {
  return items.map((product, index) => ({
    ...product,
    id: city + "-" + index,
    price: Number(product.price || 0),
    description: product.description || "Описание позиции можно уточнить при заказе.",
  }));
}

function renderCategoryTabs() {
  if (!categoryTabs) return;
  categoryTabs.innerHTML = categoryOrder
    .map((category, index) => "<button class=\"" + (index === 0 ? "is-active" : "") + "\" type=\"button\" data-category=\"" + category + "\">" + shortCategoryName(category) + "</button>")
    .join("");
}

function renderPromos() {
  const data = cityCatalogs[activeCity] || cityCatalogs.moscow;
  const promos = (data.promos && data.promos.length ? data.promos : products.slice(0, 5).map((product) => ({
    eyebrow: "Выгодно",
    title: product.name,
    text: product.description,
    image: product.image,
    target: product.category,
  }))).slice(0, 5);

  if (!sliderShell || !sliderDots || !promos.length) return;

  sliderShell.innerHTML =
    "<button class=\"slider-arrow\" type=\"button\" data-slide-direction=\"-1\" aria-label=\"Предыдущая акция\">‹</button>" +
    promos.map((promo, index) => "<div class=\"slide " + (index === 0 ? "is-active" : "") + "\" data-slide>" +
      "<div class=\"slide-copy\"><span>" + promo.eyebrow + "</span><h1>" + promo.title + "</h1><p>" + promo.text + "</p>" +
      "<a class=\"button button-primary\" href=\"#" + sectionId(promo.target || categoryOrder[0]) + "\">Перейти в меню</a></div>" +
      "<figure class=\"slide-media\"><img src=\"" + promo.image + "\" alt=\"" + promo.title + "\" /></figure></div>").join("") +
    "<button class=\"slider-arrow\" type=\"button\" data-slide-direction=\"1\" aria-label=\"Следующая акция\">›</button>";

  sliderDots.innerHTML = promos
    .map((_, index) => "<button class=\"" + (index === 0 ? "is-active" : "") + "\" type=\"button\" data-slide-dot=\"" + index + "\"></button>")
    .join("");
  slides = document.querySelectorAll("[data-slide]");
  dots = document.querySelectorAll("[data-slide-dot]");
  showSlide(0);
}

function updateCityMeta(data) {
  cityButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.city === activeCity));
  if (cityPhone) {
    cityPhone.textContent = data.phone;
    cityPhone.href = data.phoneHref;
  }
  if (secondaryPhone) secondaryPhone.hidden = activeCity !== "moscow";
  if (locationTitle) locationTitle.textContent = data.locationTitle;
  if (locationSubtitle) locationSubtitle.textContent = data.locationSubtitle;
  if (placeTitle) placeTitle.textContent = data.label === "Уссурийск" ? "Япона Уссурийск" : data.locationTitle;
  if (placeTime) placeTime.textContent = data.label === "Уссурийск" ? "ожидание 40 минут" : "ожидание 15 минут";
  if (deliveryTitle) deliveryTitle.textContent = data.locationTitle;
  if (deliverySubtitle) deliverySubtitle.textContent = data.locationSubtitle;
}

function setCity(city) {
  activeCity = cityCatalogs[city] ? city : "moscow";
  const data = cityCatalogs[activeCity];
  products = normalizeProducts(data.products || fallbackProducts, activeCity);
  categoryOrder = data.categories || fallbackCategoryOrder;
  cart.clear();
  updateCityMeta(data);
  renderCategoryTabs();
  renderPromos();
  renderProducts();
  updateCart();
  scheduleAutoSlide();
}

function productWeight(product) {
  if (product.weight) return product.weight;

  const pieces = product.name.match(/(\d+)\s*шт/i);
  if (pieces) {
    const count = Number(pieces[1]);
    const gramByCategory = product.category.includes("Суши") || product.category.includes("Гунканы") ? 42 : 36;
    return count * gramByCategory + "." + count + " г";
  }

  if (product.category === "Сеты") return "820 г";
  if (product.category === "Супы") return "350 г";
  if (product.category === "Поке" || product.category === "Горячее") return "300 г";
  if (product.category === "Салаты") return "180 г";
  if (product.category === "Напитки") return "500 мл";
  return "250 г";
}

function productNutrition(product) {
  if (product.nutrition) {
    return {
      calories: product.nutrition.calories || "190.00",
      protein: product.nutrition.protein || "5.50",
      carbs: product.nutrition.carbs || "27.80",
      fat: product.nutrition.fat || "6.50",
    };
  }

  const base = product.category === "Сеты" ? 218 : product.category === "Супы" ? 96 : product.category === "Салаты" ? 132 : product.category === "Напитки" ? 48 : 190;
  const seed = [...product.name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return {
    calories: (base + (seed % 46)).toFixed(2),
    protein: (4.2 + (seed % 34) / 10).toFixed(2),
    carbs: (18 + (seed % 18)).toFixed(2),
    fat: (3.8 + (seed % 28) / 10).toFixed(2),
  };
}

function sectionId(category) {
  return "cat-" + category.replace(/\s+/g, "-").replace(/[^а-яА-ЯёЁa-zA-Z0-9-]/g, "").toLowerCase();
}

function productCard(product, index) {
  return "<article class=\"product-card\" data-product=\"" + product.id + "\" tabindex=\"0\" role=\"button\" aria-label=\"Открыть " + product.name + "\">" +
    "<div class=\"product-image\"><img src=\"" + product.image + "\" alt=\"" + product.name + "\" loading=\"" + (index < 8 ? "eager" : "lazy") + "\" /></div>" +
    "<div class=\"product-body\"><span class=\"product-category\">" + product.category + "</span>" +
    "<h3>" + product.name + "</h3><small class=\"product-weight\">" + productWeight(product) + "</small><p>" + product.description + "</p>" +
    "<div class=\"product-footer\"><strong class=\"price\">" + formatter.format(product.price) + " ₽</strong>" +
    "<button class=\"add-button\" type=\"button\" data-add=\"" + product.id + "\" aria-label=\"Добавить " + product.name + "\">+</button></div></div></article>";
}

function renderProducts() {
  const query = searchInput?.value.trim().toLowerCase() || "";
  const filtered = products.filter((product) => {
    const haystack = (product.name + " " + product.category + " " + product.description).toLowerCase();
    return haystack.includes(query);
  });

  productGrid.innerHTML = categoryOrder
    .map((category) => {
      const categoryProducts = filtered.filter((product) => product.category === category);
      if (!categoryProducts.length) return "";
      return "<section class=\"catalog-section\" id=\"" + sectionId(category) + "\">" +
        "<div class=\"catalog-section-head\"><h3>" + category + "</h3></div>" +
        "<div class=\"product-grid-inner\">" + categoryProducts.map(productCard).join("") + "</div></section>";
    })
    .join("") || '<p class="cart-empty">Ничего не найдено. Попробуйте другой запрос.</p>';
}

function updateCart() {
  const lines = [...cart.values()];
  const totalCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const total = lines.reduce((sum, line) => sum + line.quantity * line.price, 0);

  cartCount.textContent = totalCount;
  cartTotal.textContent = formatter.format(total) + " ₽";
  const left = Math.max(0, 1500 - total);
  cartProgress.innerHTML = left
    ? "До минимальной суммы заказа осталось <strong>" + formatter.format(left) + " ₽</strong>"
    : "<strong>Минимальная сумма заказа набрана</strong>";

  if (!lines.length) {
    cartItems.innerHTML = '<p class="cart-empty">Добавьте блюда из меню — здесь появится состав заказа.</p>';
    return;
  }

  cartItems.innerHTML = lines
    .map((line) => "<div class=\"cart-line\"><div><strong>" + line.name + "</strong><span>" + line.quantity + " × " + formatter.format(line.price) + " ₽</span></div><small>" + formatter.format(line.quantity * line.price) + " ₽</small></div>")
    .join("");
}

function showSlide(index) {
  if (!slides.length) return;
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => slide.classList.toggle("is-active", slideIndex === activeSlide));
  dots.forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === activeSlide));
}

function scheduleAutoSlide() {
  window.clearTimeout(slideTimer);
  slideTimer = window.setTimeout(() => {
    showSlide(activeSlide + 1);
    scheduleAutoSlide();
  }, 9000);
}

function openProductModal(product) {
  activeProductId = product.id;
  const nutrition = productNutrition(product);
  document.querySelector("[data-product-modal-image]").src = product.image;
  document.querySelector("[data-product-modal-image]").alt = product.name;
  document.querySelector("[data-product-modal-name]").textContent = product.name;
  document.querySelector("[data-product-modal-weight]").textContent = productWeight(product);
  document.querySelector("[data-product-modal-description]").textContent = product.description;
  document.querySelector("[data-nutrition-calories]").textContent = nutrition.calories;
  document.querySelector("[data-nutrition-protein]").textContent = nutrition.protein;
  document.querySelector("[data-nutrition-carbs]").textContent = nutrition.carbs;
  document.querySelector("[data-nutrition-fat]").textContent = nutrition.fat;
  document.querySelector("[data-product-modal-add]").textContent = "+ Добавить за " + formatter.format(product.price) + " ₽";
  openModal("product");
}

function openModal(name) {
  document.body.classList.add("modal-open");
  document.querySelectorAll("[data-modal]").forEach((modal) => {
    modal.classList.toggle("is-active", modal.dataset.modal === name);
  });
}

function closeModal() {
  document.body.classList.remove("modal-open");
  document.querySelectorAll("[data-modal]").forEach((modal) => modal.classList.remove("is-active"));
}

document.addEventListener("click", (event) => {
  const cityButton = event.target.closest("[data-city]");
  if (cityButton) {
    setCity(cityButton.dataset.city);
    return;
  }

  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    document.querySelectorAll("[data-category]").forEach((button) => button.classList.remove("is-active"));
    categoryButton.classList.add("is-active");
    document.getElementById(sectionId(categoryButton.dataset.category))?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const modeButton = event.target.closest("[data-mode]");
  if (modeButton) {
    document.querySelectorAll("[data-mode]").forEach((button) => button.classList.remove("is-active"));
    modeButton.classList.add("is-active");
  }

  const modalOpen = event.target.closest("[data-modal-open]");
  if (modalOpen) openModal(modalOpen.dataset.modalOpen);

  if (event.target.closest("[data-modal-close]") || event.target.matches("[data-modal-layer]")) closeModal();

  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const product = products.find((item) => item.id === addButton.dataset.add);
    if (!product) return;
    const current = cart.get(product.id) || { ...product, quantity: 0 };
    current.quantity += 1;
    cart.set(product.id, current);
    updateCart();
    document.body.classList.add("cart-open");
    return;
  }

  const productCardButton = event.target.closest("[data-product]");
  if (productCardButton) {
    const product = products.find((item) => item.id === productCardButton.dataset.product);
    if (product) openProductModal(product);
  }

  if (event.target.closest("[data-cart-open]")) document.body.classList.add("cart-open");
  if (event.target.closest("[data-cart-close]")) document.body.classList.remove("cart-open");

  const slideButton = event.target.closest("[data-slide-direction]");
  if (slideButton) {
    showSlide(activeSlide + Number(slideButton.dataset.slideDirection));
    scheduleAutoSlide();
  }

  const slideDot = event.target.closest("[data-slide-dot]");
  if (slideDot) {
    showSlide(Number(slideDot.dataset.slideDot));
    scheduleAutoSlide();
  }

  const productModalAdd = event.target.closest("[data-product-modal-add]");
  if (productModalAdd && activeProductId) {
    const product = products.find((item) => item.id === activeProductId);
    if (!product) return;
    const current = cart.get(product.id) || { ...product, quantity: 0 };
    current.quantity += 1;
    cart.set(product.id, current);
    updateCart();
    closeModal();
    document.body.classList.add("cart-open");
  }
});

searchInput?.addEventListener("input", renderProducts);

setCity("moscow");
