/* eslint-disable */
/**
 * GENERATED FILE — DO NOT EDIT.
 *
 * Single source of truth: collections/home_remedies.json
 * Regenerate after editing the JSON: `npm run gen:curated-data` (from admin/).
 * curated_data_sync.standalone.ts fails CI if this file drifts from the JSON.
 *
 * Non-herbal home-care / self-care measures from US-government public-domain pages (CDC, NIH/NLM MedlinePlus, FDA); each entry carries its own sourceUrl.
 */
import type { NaturalRemediesFile } from '../../types/conditions.js'

export const HOME_REMEDIES_FILE: NaturalRemediesFile = {
  "version": "2026-06-10",
  "source": {
    "name": "Recommandations de santé du gouvernement américain (CDC, NIH/NHLBI, MedlinePlus/NLM, FDA)",
    "url": "https://www.cdc.gov",
    "license": "Domaine public (œuvres du gouvernement américain)"
  },
  "remedies": [
    {
      "slug": "honey-for-cough",
      "name": "Miel (contre la toux)",
      "commonNames": [],
      "conditions": [
        "cough",
        "sore-throat",
        "common-cold"
      ],
      "uses": "Le miel peut être utilisé pour soulager la toux chez l'adulte et chez l'enfant d'au moins 1 an. Une à deux cuillères à café peuvent être prises telles quelles ou mélangées à une boisson tiède (pas chaude).",
      "how": "Donnez une à deux cuillères à café de miel directement par la bouche, ou mélangez-le à une boisson tiède (pas chaude). Les CDC le recommandent comme mesure à domicile contre la toux liée au rhume.",
      "evidence": "Les CDC citent le miel parmi les mesures à domicile recommandées pour apaiser la toux et le mal de gorge liés au rhume ; c'est l'une des approches sans médicament mentionnées avec le repos, l'hydratation et l'usage d'un humidificateur.",
      "cautions": "Ne donnez jamais de miel à un nourrisson de moins de 1 an : il peut contenir des spores de Clostridium botulinum, responsables du botulisme infantile, une maladie rare mais grave. Cette mise en garde vaut quels que soient le type et la marque du miel.",
      "sourceUrl": "https://www.cdc.gov/common-cold/treatment/index.html"
    },
    {
      "slug": "fluids-and-rest",
      "name": "Hydratation et repos",
      "commonNames": [],
      "conditions": [
        "common-cold",
        "fever",
        "diarrhea",
        "nausea-vomiting"
      ],
      "uses": "Beaucoup de repos et une hydratation suffisante (eau, bouillons clairs, jus ou boissons pour sportifs) favorisent la guérison en cas de rhume, de fièvre, de diarrhée et de nausées. Les adultes atteints de diarrhée devraient boire de l'eau, des jus de fruits, des boissons pour sportifs, des sodas sans caféine et des bouillons salés.",
      "how": "Reposez-vous beaucoup et buvez abondamment. Si vous avez du mal à garder les liquides, prenez souvent de petites gorgées d'eau ou sucez des glaçons, plutôt que d'essayer de boire de grandes quantités d'un coup.",
      "evidence": "Les CDC recommandent le repos et l'hydratation comme premières mesures à domicile contre le rhume. MedlinePlus (NIH/NIDDK) en fait de même la base de la prise en charge personnelle de la diarrhée, et conseille aux personnes nauséeuses de prendre souvent de petites quantités de liquides clairs pour rester hydratées.",
      "cautions": "Les personnes gravement malades, celles qui présentent des signes de déshydratation (absence d'urines, yeux enfoncés, soif extrême) ou celles qui ne gardent aucun liquide doivent consulter rapidement. La caféine et l'alcool ne sont pas de bons choix pour se réhydrater.",
      "sourceUrl": "https://www.cdc.gov/common-cold/treatment/index.html"
    },
    {
      "slug": "oral-rehydration",
      "name": "Soluté de réhydratation orale (SRO)",
      "commonNames": [
        "SRO",
        "sels de réhydratation"
      ],
      "conditions": [
        "dehydration",
        "diarrhea"
      ],
      "uses": "Les solutés de réhydratation orale remplacent l'eau et les électrolytes perdus lors d'une diarrhée ou d'une autre cause de déshydratation. En cas de déshydratation légère à modérée, boire de l'eau est la première étape ; les boissons pour sportifs ou les solutés de réhydratation orale (comme Pedialyte) sont recommandés quand les électrolytes sont eux aussi épuisés, en particulier chez l'enfant.",
      "how": "Utilisez un soluté de réhydratation orale du commerce (disponible sans ordonnance) et suivez les indications de l'emballage. Chez l'adulte ayant perdu des électrolytes, les boissons pour sportifs peuvent aider ; si les liquides passent mal, prenez souvent de petites gorgées ou sucez des glaçons, plutôt que de boire de grandes quantités d'un coup.",
      "evidence": "MedlinePlus (NIH/NIDDK) indique que le traitement de la déshydratation consiste à remplacer l'eau et les électrolytes perdus, et que des solutés de réhydratation orale pour enfants sont disponibles sans ordonnance. La même source recommande les boissons pour sportifs chez l'adulte quand des électrolytes ont été perdus en plus de l'eau.",
      "cautions": "Consultez immédiatement en cas de signes de déshydratation sévère : absence d'urines depuis 8 heures ou plus, rythme cardiaque rapide, confusion ou impossibilité de garder les liquides. Les nourrissons et les jeunes enfants atteints de diarrhée doivent recevoir un SRO adapté (et non de l'eau seule) pour remplacer les électrolytes en toute sécurité.",
      "sourceUrl": "https://medlineplus.gov/dehydration.html"
    },
    {
      "slug": "cool-compress-fever",
      "name": "Compresse fraîche (fièvre et piqûres d'insectes)",
      "commonNames": [],
      "conditions": [
        "fever",
        "insect-bites-stings",
        "eye-allergy",
        "eye-irritation"
      ],
      "uses": "Un linge propre trempé dans de l'eau fraîche (pas glacée) et posé sur le front ou sur la zone piquée peut atténuer la gêne due à la fièvre, aux piqûres d'insectes et aux symptômes d'allergie oculaire. Pour les piqûres, de la glace enveloppée dans un gant de toilette doit être appliquée 10 minutes, puis retirée 10 minutes.",
      "how": "Trempez un linge propre dans de l'eau fraîche, essorez-le et posez-le sur le front ou la zone concernée. Pour les piqûres d'insectes, enveloppez de la glace dans un linge et appliquez-la 10 minutes, puis retirez-la 10 minutes — ne posez jamais la glace directement sur la peau nue.",
      "evidence": "MedlinePlus (NIH/NIAID) note que l'application de compresses fraîches est recommandée en cas de conjonctivite allergique et de brûlure ou d'irritation des yeux. Pour les piqûres et morsures d'insectes, une compresse fraîche ou glacée est un geste d'automédication de première intention, décrit dans les recommandations de MedlinePlus en cohérence avec les ressources des NIH.",
      "cautions": "N'appliquez pas de glace ni de compresse glacée directement sur la peau nue de façon prolongée : enveloppez la glace dans un linge et limitez chaque application à 10–15 minutes pour éviter engelures et lésions des tissus. En cas de fièvre, les compresses fraîches complètent (sans le remplacer) un médicament contre la fièvre quand il est indiqué ; consultez un professionnel de santé si la fièvre est élevée, prolongée ou accompagnée de symptômes sévères.",
      "sourceUrl": "https://medlineplus.gov/insectbitesandstings.html"
    },
    {
      "slug": "ice-and-elevation",
      "name": "Glace et surélévation (méthode RICE)",
      "commonNames": [
        "RICE",
        "Repos-Glace-Compression-Élévation"
      ],
      "conditions": [
        "muscle-joint-pain",
        "insect-bites-stings"
      ],
      "uses": "Appliquer de la glace enveloppée dans un linge sur un muscle froissé, une entorse ou une piqûre — en y associant repos, compression et surélévation de la zone blessée — réduit le gonflement et la douleur. La glace s'applique 10 à 15 minutes toutes les 1 à 3 heures pendant les premiers jours suivant la blessure.",
      "how": "Enveloppez de la glace dans un linge ou une serviette et appliquez-la sur la zone blessée 10 à 15 minutes à la fois. Mettez la zone au repos, serrez-la sans excès avec une bande pour limiter le gonflement, et surélevez-la au-dessus du niveau du cœur quand c'est possible.",
      "evidence": "MedlinePlus (NIH/NIAMS) décrit la méthode RICE comme le traitement de première intention des entorses et des élongations : mettre la zone au repos, la glacer, la comprimer avec une bande et la surélever au-dessus du niveau du cœur quand c'est possible. L'usage de la glace pendant les 3 premiers jours est expressément mentionné.",
      "cautions": "N'appliquez jamais la glace directement sur la peau : enveloppez-la toujours dans un linge ou une serviette. Si le gonflement s'aggrave nettement, si un engourdissement apparaît ou si vous soupçonnez une fracture, consultez. N'utilisez pas la chaleur pendant les 48 à 72 premières heures d'une blessure aiguë des tissus mous.",
      "sourceUrl": "https://medlineplus.gov/sprainsandstrains.html"
    },
    {
      "slug": "heating-pad",
      "name": "Coussin chauffant ou compresse chaude",
      "commonNames": [],
      "conditions": [
        "menstrual-cramps",
        "muscle-joint-pain",
        "earache"
      ],
      "uses": "Appliquer un coussin chauffant ou une bouillotte sur le bas-ventre soulage les règles douloureuses. Une compresse chaude appliquée sur l'oreille peut atténuer un mal d'oreille. La chaleur peut aussi être utilisée sur un muscle froissé, passé les 48 à 72 premières heures d'une blessure aiguë.",
      "how": "Placez un coussin chauffant ou une bouillotte sur le bas-ventre en cas de règles douloureuses, ou tenez un linge chaud contre l'oreille atteinte en cas de mal d'oreille. Utilisez un réglage de chaleur faible ou moyen et intercalez un linge entre le coussin et la peau pour éviter les brûlures.",
      "evidence": "MedlinePlus (NIH/NLM) cite l'usage d'un coussin chauffant ou d'une bouillotte sur le bas-ventre, ainsi qu'un bain chaud, parmi les mesures à domicile contre les douleurs de règles. Pour le mal d'oreille, poser un linge chaud sur l'oreille atteinte figure parmi les mesures de confort des ressources NIH/NLM sur la prise en charge personnelle de l'otite aiguë.",
      "cautions": "Ne vous endormez jamais avec un coussin chauffant allumé : il peut provoquer des brûlures. Utilisez un réglage faible ou moyen et intercalez un linge entre le coussin et la peau. En cas de mal d'oreille, n'introduisez rien dans le conduit auditif ; si la douleur est intense ou accompagnée d'un écoulement, d'une baisse d'audition ou de fièvre, consultez un professionnel de santé pour écarter une infection nécessitant des antibiotiques.",
      "sourceUrl": "https://medlineplus.gov/periodpain.html"
    },
    {
      "slug": "humidifier-and-steam",
      "name": "Humidificateur ou inhalation de vapeur",
      "commonNames": [
        "vaporisateur à brume froide",
        "inhalation de vapeur"
      ],
      "conditions": [
        "nasal-congestion",
        "cough",
        "common-cold"
      ],
      "uses": "Un humidificateur propre ou un vaporisateur à brume froide ajoute de l'humidité à l'air et peut aider à soulager le nez bouché et la toux. Respirer la vapeur d'un bol d'eau chaude ou d'une douche qui coule, 2 à 4 fois par jour, fluidifie aussi les sécrétions nasales.",
      "how": "Remplissez d'eau un humidificateur ou un vaporisateur à brume froide propre et faites-le fonctionner dans la pièce. Nettoyez l'appareil chaque jour selon les instructions du fabricant pour éviter moisissures et bactéries.",
      "evidence": "Les CDC recommandent l'usage d'un humidificateur propre ou d'un vaporisateur à brume froide comme mesure à domicile contre les symptômes du rhume, dont le nez bouché et la toux. MedlinePlus note de même qu'un humidificateur peut fluidifier le mucus, et que l'inhalation de la vapeur d'une douche est un moyen reconnu de dégager le nez.",
      "cautions": "Nettoyez l'humidificateur chaque jour selon les instructions du fabricant pour éviter le développement de moisissures et de bactéries. Pour les enfants, préférez les humidificateurs à brume froide aux modèles à vapeur chaude, afin d'éviter le risque de brûlure. Lors d'une inhalation de vapeur d'eau chaude, prenez garde à ne pas vous ébouillanter : gardez une distance de sécurité et ne vous couvrez pas la tête au-dessus d'une casserole d'eau bouillante.",
      "sourceUrl": "https://www.cdc.gov/common-cold/treatment/index.html"
    },
    {
      "slug": "saline-nasal-rinse",
      "name": "Lavage de nez au sérum physiologique",
      "commonNames": [
        "pot neti",
        "irrigation nasale",
        "lavage nasal salin"
      ],
      "conditions": [
        "nasal-congestion",
        "common-cold"
      ],
      "uses": "Les lavages de nez à l'eau salée évacuent pollens, poussières et excès de mucus des fosses nasales et les humidifient. Ils se pratiquent avec un pot neti, un flacon souple ou une poire, à l'aide d'une solution saline préparée.",
      "how": "N'utilisez que de l'eau distillée, stérile, ou préalablement bouillie puis refroidie — jamais l'eau du robinet. Après chaque utilisation, rincez l'accessoire avec cette même eau sûre, puis laissez-le sécher complètement à l'air ou essuyez-le avant de le ranger.",
      "evidence": "Les CDC recommandent le spray ou les gouttes de sérum physiologique comme mesure à domicile contre le rhume. La FDA confirme que les dispositifs d'irrigation nasale sont « généralement sûrs et efficaces lorsqu'ils sont utilisés et nettoyés correctement », l'exigence de sécurité essentielle portant sur le type d'eau utilisé.",
      "cautions": "N'utilisez que de l'eau distillée, stérile, ou préalablement bouillie (puis refroidie) — jamais l'eau du robinet. La FDA avertit que l'eau du robinet peut contenir des organismes, dont des amibes, sans danger si on les avale mais capables de provoquer dans les fosses nasales des infections graves, voire mortelles. L'eau bouillie doit être refroidie jusqu'à être tiède et conservée dans un récipient propre et fermé, pas plus de 24 heures. Nettoyez et séchez toujours l'accessoire après chaque utilisation.",
      "sourceUrl": "https://www.fda.gov/consumers/consumer-updates/rinsing-your-sinuses-neti-pots-safe"
    },
    {
      "slug": "oatmeal-bath",
      "name": "Bain à l'avoine ou bain frais",
      "commonNames": [
        "bain à l'avoine colloïdale"
      ],
      "conditions": [
        "skin-rash-itch",
        "poison-ivy",
        "dry-skin"
      ],
      "uses": "Un bain tiède à l'avoine ou un bain frais peut soulager les démangeaisons et l'irritation de la peau dues aux éruptions, au sumac vénéneux, à l'eczéma et à la peau sèche. Des produits de bain à l'avoine colloïdale sont vendus en pharmacie.",
      "how": "Remplissez une baignoire d'eau tiède (pas chaude) et ajoutez un produit de bain à l'avoine colloïdale selon les indications de l'emballage, ou utilisez simplement de l'eau fraîche. Après le bain, séchez la peau en tamponnant doucement et appliquez aussitôt une crème hydratante sans parfum pour retenir l'hydratation.",
      "evidence": "MedlinePlus (NLM) recommande les « bains tièdes ou à l'avoine » comme mesure d'automédication contre les démangeaisons, avec les compresses fraîches et la lotion hydratante. Il est précisé que les produits de bain à l'avoine soulagent les symptômes de l'eczéma et du psoriasis ; des bains courts et plus frais sont décrits comme préférables aux bains longs et chauds en cas d'affection cutanée.",
      "cautions": "Utilisez de l'eau tiède, pas chaude : l'eau chaude peut aggraver la sécheresse et l'irritation de la peau. Après le bain, séchez la peau en tamponnant doucement (sans frotter) et appliquez aussitôt une crème hydratante sans parfum pour retenir l'hydratation. Si une éruption s'étend rapidement, s'accompagne de fièvre ou touche le visage ou les parties génitales, consultez un professionnel de santé.",
      "sourceUrl": "https://medlineplus.gov/itching.html"
    },
    {
      "slug": "cool-running-water-on-burns",
      "name": "Eau fraîche courante sur les brûlures",
      "commonNames": [],
      "conditions": [
        "burns"
      ],
      "uses": "En cas de brûlure légère, faites immédiatement couler lentement de l'eau fraîche (pas froide) sur la zone brûlée pendant 10 à 15 minutes, pour arrêter la brûlure et réduire la douleur. Après refroidissement, couvrez la brûlure d'un linge propre et sec ou d'un pansement stérile.",
      "how": "Faites couler lentement de l'eau fraîche sur la zone brûlée pendant plusieurs minutes, puis couvrez d'un linge ou d'un pansement propre et sec. N'appliquez ni glace, ni beurre, ni crème : cela peut aggraver les lésions des tissus.",
      "evidence": "Les documents de premiers secours des CDC sur les brûlures indiquent : faire couler lentement de l'eau fraîche sur la zone brûlée pendant plusieurs minutes, puis couvrir d'un linge ou d'un pansement propre et sec. MedlinePlus (NIH/NIGMS) précise de même que l'eau fraîche courante pendant 10 à 15 minutes, suivie d'un pansement stérile sec, est le geste de premiers secours adapté aux brûlures légères.",
      "cautions": "N'appliquez ni glace, ni eau glacée, ni beurre, ni crème de premiers soins, ni spray, ni remède maison : cela peut aggraver les lésions des tissus ou provoquer une infection. Ne percez pas les cloques, sauf indication d'un professionnel de santé. N'essayez pas de retirer un vêtement ou des débris collés à la brûlure. Consultez immédiatement pour une brûlure étendue, une brûlure du visage, des yeux, des mains ou des pieds, une brûlure chimique ou électrique, ou toute brûlure avec douleur extrême, engourdissement ou atteinte des tissus profonds.",
      "sourceUrl": "https://medlineplus.gov/burns.html"
    },
    {
      "slug": "clean-and-cover-wounds",
      "name": "Nettoyer et couvrir les plaies et coupures",
      "commonNames": [],
      "conditions": [
        "wounds-cuts"
      ],
      "uses": "Pour les coupures et écorchures légères, rincez abondamment la plaie à l'eau fraîche et propre pour ôter les saletés, exercez une pression douce avec une compresse pour arrêter le saignement, puis couvrez d'un pansement propre. Lavez à l'eau et au savon pour réduire le risque d'infection.",
      "how": "Exercez une pression ferme mais douce avec une compresse pour arrêter le saignement ; si le sang la traverse, ajoutez des compresses par-dessus sans retirer la première couche. Rincez la plaie à l'eau fraîche et propre, puis couvrez-la d'un pansement propre et sec.",
      "evidence": "Les recommandations des CDC sur le soin des plaies indiquent : comprimer une coupure qui saigne jusqu'à l'arrêt du saignement, verser doucement de l'eau propre sur la plaie pour la nettoyer, puis poser un pansement propre et sec. MedlinePlus (NLM) conseille de même de rincer les coupures à l'eau fraîche et d'exercer une pression ferme mais douce pour arrêter le saignement.",
      "cautions": "Surveillez les signes d'infection dans les jours qui suivent : une rougeur, un gonflement ou une chaleur qui augmentent, du pus ou des traînées rouges partant de la plaie imposent une consultation rapide. Consultez immédiatement pour une plaie profonde ou béante, due à une morsure animale ou humaine, ou causée par un objet pointu potentiellement contaminé (risque de tétanos).",
      "sourceUrl": "https://medlineplus.gov/firstaid.html"
    },
    {
      "slug": "salt-water-gargle",
      "name": "Gargarisme à l'eau salée",
      "commonNames": [],
      "conditions": [
        "sore-throat",
        "common-cold",
        "canker-sores"
      ],
      "uses": "Des gargarismes à l'eau salée tiède, plusieurs fois par jour, peuvent apaiser le mal de gorge et aider à soulager la gêne due aux aphtes. La préparation habituelle est de ½ cuillère à café (3 grammes) de sel dissoute dans 1 tasse (240 mL) d'eau tiède.",
      "how": "Dissolvez le sel dans une tasse d'eau tiède, prenez une gorgée, penchez la tête en arrière et gargarisez-vous plusieurs secondes avant de recracher. Répétez au besoin dans la journée pour apaiser le mal de gorge.",
      "evidence": "MedlinePlus (NLM) indique que les gargarismes peuvent apaiser le mal de gorge, et les cite avec les pastilles et l'hydratation. La même ressource note que les bains de bouche à l'eau salée peuvent soulager la gêne due aux aphtes, mais que les bains de bouche contenant de l'alcool sont à éviter car ils irritent les tissus.",
      "cautions": "Le gargarisme à l'eau salée ne soulage que les symptômes et ne traite pas la cause du mal de gorge. Un mal de gorge accompagné d'une forte fièvre, d'une difficulté à avaler ou à respirer, d'une salivation excessive, d'une raideur de la nuque, ou qui dure plus d'une semaine, doit être examiné par un professionnel de santé : l'angine à streptocoque et d'autres affections demandent un traitement différent.",
      "sourceUrl": "https://medlineplus.gov/sorethroat.html"
    },
    {
      "slug": "fiber-and-water-constipation",
      "name": "Fibres alimentaires et eau (constipation et hémorroïdes)",
      "commonNames": [],
      "conditions": [
        "constipation",
        "hemorrhoids"
      ],
      "uses": "Manger davantage de fruits, de légumes et de céréales complètes (riches en fibres) et boire beaucoup d'eau chaque jour sont les mesures de base pour prévenir et soulager la constipation et réduire la gêne due aux hémorroïdes.",
      "how": "Mangez chaque jour davantage de fruits, de légumes et de céréales complètes, et buvez abondamment. Augmentez les fibres progressivement pour éviter gaz et ballonnements.",
      "evidence": "MedlinePlus (NIH/NIDDK) cite l'augmentation des fibres alimentaires et une hydratation suffisante comme premières mesures personnelles contre la constipation comme contre les hémorroïdes. La page consacrée aux hémorroïdes recommande précisément de manger des aliments riches en fibres et de boire suffisamment chaque jour comme traitement à domicile de première intention.",
      "cautions": "Augmentez les fibres alimentaires progressivement pour éviter gaz et ballonnements. Si la constipation est récente, sévère, accompagnée de sang dans les selles ou associée à une perte de poids importante, consultez un professionnel de santé pour écarter une maladie sous-jacente. Des symptômes d'hémorroïdes qui persistent après une semaine de traitement à domicile, ou tout saignement rectal, justifient un avis médical.",
      "sourceUrl": "https://medlineplus.gov/constipation.html"
    },
    {
      "slug": "sitz-bath",
      "name": "Bain de siège (hémorroïdes)",
      "commonNames": [],
      "conditions": [
        "hemorrhoids"
      ],
      "uses": "Un bain de siège — s'asseoir dans quelques centimètres d'eau chaude pendant 10 à 15 minutes, plusieurs fois par jour — soulage la douleur et les démangeaisons des hémorroïdes. Une cuvette spéciale qui s'adapte sur les toilettes est vendue en pharmacie.",
      "how": "Remplissez une baignoire ou une cuvette pour bain de siège de quelques centimètres d'eau agréablement chaude et asseyez-vous-y 10 à 15 minutes. Répétez plusieurs fois par jour, en gardant la zone propre et sèche entre les bains.",
      "evidence": "MedlinePlus (NLM) cite les bains chauds plusieurs fois par jour, dont les bains de siège, parmi les mesures à domicile recommandées pour soulager la douleur des hémorroïdes. Il est recommandé de rester assis dans l'eau chaude 10 à 15 minutes par séance.",
      "cautions": "L'eau doit être agréablement chaude, pas brûlante, pour éviter les brûlures. Gardez la zone propre et sèche entre les bains. Si les symptômes ne s'améliorent pas après une semaine de traitement à domicile, ou en cas de saignement rectal, consultez un professionnel de santé.",
      "sourceUrl": "https://medlineplus.gov/hemorrhoids.html"
    },
    {
      "slug": "elevate-head-heartburn",
      "name": "Surélever la tête du lit (brûlures d'estomac)",
      "commonNames": [],
      "conditions": [
        "heartburn",
        "indigestion"
      ],
      "uses": "Surélever la tête du lit de 10 à 15 cm (avec des cales sous le cadre du lit ou un support en biseau) empêche l'acide de l'estomac de remonter dans l'œsophage pendant le sommeil, ce qui réduit les brûlures d'estomac nocturnes et les symptômes du reflux gastro-œsophagien (RGO).",
      "how": "Placez des cales sous les pieds du lit, côté tête, ou glissez un coussin en biseau en mousse sous le matelas, pour surélever le couchage d'environ 15 cm. Ajouter des oreillers sous la tête seule est moins efficace, car cela plie le corps à la taille au lieu d'incliner tout le buste.",
      "evidence": "Les ressources de MedlinePlus sur les brûlures d'estomac (issues des NIH/NIDDK) recommandent régulièrement de surélever la tête pendant le sommeil comme mesure d'hygiène de vie contre les brûlures d'estomac et le RGO, en notant que cette position aide à prévenir le reflux. Dormir la tête surélevée d'environ 15 cm est une recommandation précise de l'article de l'encyclopédie médicale.",
      "cautions": "Ajouter des oreillers sous la tête est moins efficace que surélever tout le haut du corps : les oreillers peuvent fatiguer la nuque et ne modifient pas assez l'inclinaison. Des brûlures d'estomac fréquentes, sévères ou accompagnées d'une difficulté à avaler, d'une perte de poids inexpliquée ou de vomissements de sang nécessitent un avis médical.",
      "sourceUrl": "https://medlineplus.gov/heartburn.html"
    },
    {
      "slug": "bland-small-meals",
      "name": "Petits repas fréquents et peu relevés",
      "commonNames": [
        "régime BRAT",
        "alimentation légère"
      ],
      "conditions": [
        "nausea-vomiting",
        "indigestion",
        "diarrhea"
      ],
      "uses": "Prendre 6 à 8 petits repas peu relevés dans la journée (crackers, pain grillé, poulet au four, riz, pommes de terre) plutôt que 3 gros repas réduit les nausées et soulage l'indigestion. Quand les symptômes de diarrhée s'améliorent, des aliments mous et peu relevés peuvent être réintroduits progressivement.",
      "how": "Mangez moins à la fois mais plus souvent, et tenez-vous-en à des aliments peu relevés, en évitant ce qui est épicé, gras ou salé. Si vous avez du mal à garder les aliments, commencez par de petites gorgées fréquentes de liquides clairs et n'ajoutez des aliments solides peu relevés que lorsqu'ils sont tolérés.",
      "evidence": "MedlinePlus (NLM) recommande les petits repas fréquents et peu relevés, en évitant les aliments épicés, gras ou salés, comme principale mesure alimentaire contre les nausées et les vomissements. Pour l'indigestion, MedlinePlus note qu'éviter les aliments et les situations qui déclenchent les symptômes est la principale stratégie à domicile. Pour la diarrhée, une « alimentation molle et peu relevée » est recommandée à mesure que les symptômes s'améliorent.",
      "cautions": "Le régime BRAT (bananes, riz, compote de pommes, pain grillé) a longtemps été conseillé, mais MedlinePlus note qu'aucune preuve solide ne montre qu'il fasse mieux qu'une alimentation légère classique ; il n'est probablement pas nocif. Si les nausées ou les vomissements durent plus de 24 à 48 heures, s'accompagnent d'une douleur intense ou empêchent de boire suffisamment, consultez.",
      "sourceUrl": "https://medlineplus.gov/nauseaandvomiting.html"
    },
    {
      "slug": "dark-quiet-room-headache",
      "name": "Repos dans une pièce sombre et calme (mal de tête)",
      "commonNames": [],
      "conditions": [
        "headache",
        "sleeplessness"
      ],
      "uses": "Se reposer les yeux fermés dans une pièce sombre et calme est une mesure sans médicament recommandée pendant un mal de tête ou une migraine. On y associe souvent le fait de boire de l'eau, pour éviter la déshydratation, et un linge frais sur le front.",
      "how": "Allez dans une pièce calme et sombre, fermez les yeux et reposez-vous. Buvez de l'eau et posez un linge frais et humide sur votre front pour atténuer la gêne.",
      "evidence": "MedlinePlus (NLM) décrit le repos dans une pièce calme et sombre comme l'une des principales choses à faire pour aller mieux pendant un mal de tête ou une migraine, avec le fait de boire de l'eau et les techniques de relaxation. Ces recommandations sont attribuées aux sources des NIH sur la prise en charge des maux de tête et de la migraine.",
      "cautions": "Un mal de tête brutal et intense (« en coup de tonnerre »), ou accompagné de fièvre, de raideur de la nuque, de confusion ou de troubles de la vision, peut signaler une affection grave et nécessite une prise en charge en urgence. Des maux de tête fréquents qui perturbent la vie quotidienne doivent être évoqués avec un professionnel de santé plutôt que gérés uniquement à domicile.",
      "sourceUrl": "https://medlineplus.gov/headache.html"
    },
    {
      "slug": "sleep-hygiene",
      "name": "Hygiène du sommeil",
      "commonNames": [
        "bonnes habitudes de sommeil"
      ],
      "conditions": [
        "sleeplessness"
      ],
      "uses": "Un ensemble régulier d'habitudes — heures de coucher et de lever fixes, chambre fraîche et sombre, pas d'écrans ni de caféine à l'approche du coucher, activité physique régulière — aide les adultes à trouver et à conserver un sommeil suffisant.",
      "how": "Couchez-vous et levez-vous à la même heure chaque jour. Gardez la chambre calme, sombre et fraîche ; éteignez les appareils électroniques au moins 30 minutes avant le coucher ; évitez la caféine l'après-midi et le soir, ainsi que les repas copieux et l'alcool avant de dormir.",
      "evidence": "Les CDC et le NHLBI recommandent tous deux ces pratiques précises pour un bon sommeil : se coucher et se lever à la même heure chaque jour, garder la chambre calme, fraîche et sombre, éteindre les écrans au moins 30 minutes avant le coucher, éviter la caféine l'après-midi et le soir, et éviter les repas copieux et l'alcool avant de dormir. Le NHLBI note que ces habitudes comptent particulièrement pour les personnes en horaires décalés et celles qui souffrent d'insomnie.",
      "cautions": "Une bonne hygiène du sommeil peut aider à soulager une insomnie passagère ; une insomnie qui persiste plus de quelques semaines doit être évaluée par un professionnel de santé. Des troubles du sommeil accompagnés de ronflements, de suffocations pendant le sommeil ou d'une somnolence excessive en journée peuvent révéler une apnée obstructive du sommeil, qui nécessite un diagnostic médical.",
      "sourceUrl": "https://www.cdc.gov/sleep/about/index.html"
    },
    {
      "slug": "pinworm-hygiene",
      "name": "Mesures d'hygiène contre les oxyures",
      "commonNames": [],
      "conditions": [
        "pinworm"
      ],
      "uses": "Un lavage soigneux des mains à l'eau chaude et au savon (surtout après les toilettes et avant de manger), une toilette chaque matin à l'eau et au savon, un changement quotidien de sous-vêtements, des ongles courts et propres, et le lavage à l'eau chaude de la literie et des pyjamas sont les principales mesures à prendre à la maison en cas d'oxyurose.",
      "how": "Lavez-vous chaque matin au réveil et lavez-vous régulièrement les mains, surtout après être allé aux toilettes. Changez de sous-vêtements chaque jour, lavez souvent pyjamas et draps, et évitez de vous ronger les ongles pour prévenir la réinfection.",
      "evidence": "Les CDC présentent le lavage des mains comme « le moyen le plus important de prévenir la propagation des oxyures ». MedlinePlus (NIH/NIAID) cite comme mesures d'hygiène essentielles : se laver au réveil, laver souvent pyjamas et draps, se laver régulièrement les mains, changer de sous-vêtements chaque jour, et éviter de se ronger les ongles et de se gratter la région anale.",
      "cautions": "L'hygiène seule ne suffit généralement pas à éliminer une infection active par les oxyures : un médicament antiparasitaire sans ordonnance (pamoate de pyrantel) est en général nécessaire, et tous les membres du foyer doivent être traités en même temps. Le traitement est habituellement renouvelé après 2 semaines, car il tue les vers mais pas les œufs ; la seconde prise traite les vers éclos après la première.",
      "sourceUrl": "https://medlineplus.gov/pinworms.html"
    },
    {
      "slug": "keep-feet-dry-athlete-foot",
      "name": "Garder les pieds propres et secs (infection fongique)",
      "commonNames": [
        "soins du pied d'athlète"
      ],
      "conditions": [
        "fungal-infection"
      ],
      "uses": "Garder les pieds propres, secs et au frais — les laver chaque jour à l'eau et au savon, bien sécher entre les orteils, porter des chaussettes en coton propres et ne pas marcher pieds nus dans les douches et vestiaires publics — soutient le traitement et évite la propagation du pied d'athlète et des autres teignes.",
      "how": "Gardez les pieds propres, secs et au frais ; portez des chaussettes propres et évitez de marcher pieds nus dans les lieux publics comme les douches de vestiaire (portez des tongs). Dans la plupart des cas de pied d'athlète, appliquez une crème antifongique sans ordonnance selon les indications de l'emballage.",
      "evidence": "MedlinePlus (d'après les CDC) conseille : garder les pieds propres, secs et au frais ; porter des chaussettes propres ; éviter de marcher pieds nus dans les lieux publics ; porter des tongs dans les douches de vestiaire ; garder les ongles des orteils propres et coupés court. Les crèmes antifongiques sans ordonnance suffisent dans la plupart des cas de pied d'athlète.",
      "cautions": "Si le traitement antifongique sans ordonnance n'améliore pas l'infection en 2 à 4 semaines, consultez un professionnel de santé. Une rougeur, une chaleur et un gonflement qui s'étendent ou s'aggravent — surtout chez les personnes diabétiques ou ayant des troubles circulatoires — imposent une consultation rapide. Les mycoses des ongles sont plus difficiles à traiter que celles de la peau et nécessitent souvent un traitement sur ordonnance.",
      "sourceUrl": "https://medlineplus.gov/athletesfoot.html"
    }
  ]
}
