/* eslint-disable */
/**
 * GENERATED FILE — DO NOT EDIT.
 *
 * Single source of truth: collections/natural_remedies.json
 * Regenerate after editing the JSON: `npm run gen:curated-data` (from admin/).
 * curated_data_sync.standalone.ts fails CI if this file drifts from the JSON.
 *
 * Hand-curated subset of NCCIH "Herbs at a Glance" (nccih.nih.gov), mapped to the condition spine. US-government / public domain; attribution lives in the file `source` field and the UI caveat.
 */
import type { NaturalRemediesFile } from '../../types/conditions.js'

export const NATURAL_REMEDIES_FILE: NaturalRemediesFile = {
  "version": "2026-06-10",
  "source": {
    "name": "NCCIH — Herbs at a Glance (fiches sur les plantes)",
    "url": "https://www.nccih.nih.gov/health/herbsataglance",
    "license": "Domaine public (œuvre du gouvernement américain ; NCCIH)"
  },
  "remedies": [
    {
      "slug": "aloe-vera",
      "name": "Aloe vera",
      "commonNames": [
        "Aloe barbadensis miller"
      ],
      "conditions": [
        "burns",
        "acne",
        "dry-skin"
      ],
      "uses": "Le gel d'aloe vera s'applique sur la peau en cas de brûlures, d'acné et de diverses affections cutanées, dont le psoriasis et les lésions cutanées liées à la radiothérapie. L'usage par voie orale est mis en avant pour les troubles digestifs, mais les applications cutanées sont mieux étayées par la recherche.",
      "how": "Appliquez le gel de l'intérieur de la feuille d'aloès (ou un gel d'aloe vera du commerce) directement sur la zone de peau concernée. L'usage cutané est le mieux étayé par la recherche ; les produits à base d'aloès par voie orale présentent des risques plus sérieux et ne doivent pas être utilisés sans l'avis d'un professionnel de santé.",
      "evidence": "Des recherches suggèrent que le gel d'aloès appliqué sur la peau pourrait accélérer la cicatrisation des brûlures et réduire la douleur associée. Deux petites études indiquent que le gel d'aloès, associé à d'autres traitements, pourrait améliorer l'acné ; les preuves pour les autres usages cutanés sont limitées.",
      "cautions": "L'usage cutané est généralement bien toléré, même si une sensation de brûlure ou des démangeaisons surviennent parfois. L'usage oral présente des risques plus sérieux : le latex peut provoquer des douleurs abdominales et des diarrhées, des extraits oraux ont été associés à des cas d'hépatite aiguë, et des études animales ont associé les extraits non décolorés à des cancers gastro-intestinaux. Probablement dangereux pendant la grossesse ; peut interagir avec des médicaments comme la digoxine.",
      "sourceUrl": "https://www.nccih.nih.gov/health/aloe-vera"
    },
    {
      "slug": "boswellia",
      "name": "Boswellia",
      "commonNames": [
        "Boswellia serrata",
        "encens indien"
      ],
      "conditions": [
        "muscle-joint-pain"
      ],
      "uses": "L'extrait de résine de boswellia est traditionnellement utilisé pour réduire l'inflammation et la douleur, et il est mis en avant comme complément alimentaire pour la santé et la mobilité des articulations, en particulier en cas d'arthrose.",
      "how": "Le boswellia se prend par voie orale, sous forme de complément alimentaire. Des essais cliniques ont utilisé des doses allant jusqu'à 1 000 mg par jour pendant 6 mois au plus ; suivez l'étiquette du produit et consultez un professionnel de santé avant de commencer.",
      "evidence": "Certaines études suggèrent que le boswellia par voie orale pourrait aider à réduire l'inflammation et la douleur liées à l'arthrose, mais des essais rigoureux de plus grande ampleur sont nécessaires ; l'efficacité de l'usage cutané n'est pas suffisamment démontrée.",
      "cautions": "Des extraits allant jusqu'à 1 000 mg par jour ont été utilisés sans problème de sécurité dans des essais cliniques durant jusqu'à 6 mois. Consultez un professionnel de santé avant usage, surtout en cas de grossesse, d'allaitement, d'asthme ou de prise de médicaments, les interactions restant mal connues.",
      "sourceUrl": "https://www.nccih.nih.gov/health/boswellia"
    },
    {
      "slug": "bromelain",
      "name": "Bromélaïne",
      "commonNames": [
        "enzyme d'ananas",
        "extrait d'Ananas comosus"
      ],
      "conditions": [
        "muscle-joint-pain",
        "nasal-congestion"
      ],
      "uses": "La bromélaïne, une enzyme de l'ananas, est mise en avant pour réduire la douleur et le gonflement après une opération, la sinusite, l'arthrose et les courbatures dues à l'effort. Une formulation cutanée est approuvée par la FDA pour le débridement des brûlures graves.",
      "evidence": "Certaines études suggèrent que la bromélaïne par voie orale pourrait réduire certains symptômes après l'extraction des dents de sagesse ; les preuves sont insuffisantes pour la sinusite. La formulation cutanée a été utilisée avec succès par des professionnels de santé pour le débridement des brûlures, comme alternative au débridement chirurgical.",
      "cautions": "La bromélaïne par voie orale est généralement bien tolérée ; les effets indésirables les plus fréquents sont des maux d'estomac et des diarrhées. Parlez-en à un professionnel de santé avant de l'associer à un médicament, car des interactions nocives sont possibles. La sécurité pendant la grossesse et l'allaitement n'est pas établie.",
      "sourceUrl": "https://www.nccih.nih.gov/health/bromelain"
    },
    {
      "slug": "butterbur",
      "name": "Pétasite",
      "commonNames": [
        "Petasites hybridus"
      ],
      "conditions": [
        "headache",
        "allergic-reaction"
      ],
      "uses": "L'extrait de racine de pétasite est utilisé pour prévenir la migraine et pour réduire les symptômes de la rhinite allergique (rhume des foins). Il a été étudié pour réduire la fréquence des migraines chez l'adulte comme chez l'enfant.",
      "how": "Le pétasite se prend par voie orale, sous forme d'extrait de racine pour prévenir la migraine, ou d'extrait de feuille contre les symptômes de la rhinite allergique. N'utilisez que des produits certifiés et étiquetés sans alcaloïdes pyrrolizidiniques (« PA-free »), car la plante non traitée contient des composés qui peuvent endommager le foie.",
      "evidence": "Des études sur un extrait de racine de pétasite suggèrent qu'il pourrait réduire la fréquence des migraines ; un extrait de feuille pourrait aider contre les symptômes de la rhinite allergique. Toutefois, l'American Academy of Neurology a retiré en 2015 sa recommandation de 2012, en raison de préoccupations de sécurité.",
      "cautions": "La plante contient naturellement des alcaloïdes pyrrolizidiniques (AP) qui peuvent endommager le foie et les poumons et pourraient provoquer des cancers ; seuls des produits certifiés sans AP doivent être utilisés. Même des produits sans AP ont été associés à de rares cas d'atteinte du foie. Les effets indésirables comprennent éructations, diarrhée, somnolence, éruption cutanée et maux d'estomac. À éviter pendant la grossesse ; les personnes allergiques à l'ambroisie ou aux plantes apparentées ont un risque de réaction plus élevé.",
      "sourceUrl": "https://www.nccih.nih.gov/health/butterbur"
    },
    {
      "slug": "chamomile",
      "name": "Camomille",
      "commonNames": [
        "Matricaria chamomilla",
        "camomille allemande",
        "Chamaemelum nobile"
      ],
      "conditions": [
        "sleeplessness",
        "indigestion",
        "common-cold",
        "sore-throat",
        "skin-rash-itch"
      ],
      "uses": "La camomille est mise en avant contre l'insomnie, l'indigestion, l'anxiété, le rhume et les coliques du nourrisson ; elle est aussi utilisée sur la peau pour des affections cutanées, et en bain de bouche contre les inflammations de la bouche.",
      "how": "La camomille se consomme couramment en tisane (considérée comme sûre aux quantités habituelles des tisanes), se prend en complément par voie orale, s'applique sur la peau ou s'utilise en bain de bouche contre les inflammations de la bouche. Consultez un professionnel de santé avant d'utiliser des compléments par voie orale plutôt que la tisane.",
      "evidence": "Les preuves sont limitées : quelques études préliminaires suggèrent que les compléments de camomille pourraient aider contre l'anxiété, et que des produits combinés pourraient aider contre la diarrhée de l'enfant et les coliques du nourrisson. Une revue de 2019 n'a trouvé que très peu de preuves pour l'insomnie, une étude ne montrant aucun bénéfice. Les preuves sont insuffisantes chez l'humain pour le rhume, le mal de gorge et les usages cutanés.",
      "cautions": "Généralement considérée comme sûre aux quantités habituelles. Les effets indésirables peuvent comprendre nausées, vertiges et réactions allergiques, y compris des hypersensibilités sévères ; le risque est plus élevé chez les personnes sensibles à l'ambroisie, aux chrysanthèmes, aux soucis ou aux marguerites. Peut interagir avec les anticoagulants, la pilule contraceptive, les sédatifs et les médicaments métabolisés par le foie. La sécurité pendant la grossesse et l'allaitement n'est pas connue.",
      "sourceUrl": "https://www.nccih.nih.gov/health/chamomile"
    },
    {
      "slug": "echinacea",
      "name": "Échinacée",
      "commonNames": [
        "Echinacea purpurea",
        "échinacée pourpre"
      ],
      "conditions": [
        "common-cold"
      ],
      "uses": "L'échinacée est surtout commercialisée contre le rhume et les infections des voies respiratoires supérieures, sur l'idée qu'elle pourrait soutenir le système immunitaire.",
      "evidence": "Des études indiquent que la prise d'échinacée pourrait réduire légèrement le risque d'attraper un rhume, mais les preuves ne permettent pas de conclure qu'elle en raccourcit la durée. Les preuves pour d'autres affections, dont l'eczéma, sont incertaines.",
      "cautions": "Les extraits d'E. purpurea semblent probablement sûrs sur de courtes périodes chez l'adulte ; des réactions allergiques peuvent survenir, les symptômes digestifs étant les plus fréquents. Des éruptions cutanées, possiblement liées à des réactions allergiques, peuvent apparaître chez l'enfant. Interactions théoriques avec les immunosuppresseurs et certains autres médicaments ; consultez un professionnel de santé avant de l'associer à un traitement. Données limitées sur la sécurité en début de grossesse.",
      "sourceUrl": "https://www.nccih.nih.gov/health/echinacea"
    },
    {
      "slug": "elderberry",
      "name": "Sureau noir",
      "commonNames": [
        "Sambucus nigra"
      ],
      "conditions": [
        "common-cold"
      ],
      "uses": "Le sureau est utilisé en médecine populaire contre le rhume et la grippe, et il est mis en avant comme complément alimentaire contre le rhume, la grippe et les autres infections des voies respiratoires supérieures.",
      "how": "Le sureau s'utilise sous forme de complément alimentaire préparé (sirop, gélule ou pastille), et non de fruit cru. Ne mangez jamais de baies de sureau crues ou pas mûres : elles contiennent des substances libérant du cyanure, qui provoquent nausées, vomissements et diarrhées sévères ; la cuisson des baies élimine cette toxine.",
      "evidence": "Un petit nombre d'études suggèrent que le sureau pourrait soulager les symptômes de la grippe, du rhume ou d'autres infections des voies respiratoires supérieures ; l'ensemble des preuves reste toutefois limité, et insuffisant pour la plupart des autres bénéfices avancés.",
      "cautions": "Les baies de sureau crues ou pas mûres contiennent des substances libérant du cyanure, qui peuvent provoquer nausées, vomissements et diarrhées sévères ; la cuisson élimine cette toxine. Consultez un professionnel de santé avant usage, surtout si vous prenez des médicaments. Données de sécurité limitées pour la grossesse et l'allaitement.",
      "sourceUrl": "https://www.nccih.nih.gov/health/elderberry"
    },
    {
      "slug": "feverfew",
      "name": "Grande camomille",
      "commonNames": [
        "Tanacetum parthenium"
      ],
      "conditions": [
        "headache"
      ],
      "uses": "La grande camomille est mise en avant pour prévenir les migraines et contre les maux de tête légers et de tension. En usage cutané, elle est commercialisée contre les démangeaisons et l'irritation de la peau.",
      "evidence": "Une revue systématique de 2020, portant sur sept études consacrées à la migraine, a trouvé des résultats discordants, même si certaines données suggèrent que la grande camomille pourrait réduire la fréquence des migraines et des symptômes associés comme les nausées et la sensibilité à la lumière. Il existe peu ou pas de preuves en faveur de la grande camomille pour d'autres problèmes de santé.",
      "cautions": "Les effets indésirables comprennent nausées, troubles digestifs, ballonnements, et aphtes en cas de mastication des feuilles fraîches. Les personnes sensibles à l'ambroisie peuvent faire des réactions allergiques. La grande camomille peut ralentir la coagulation du sang et doit être arrêtée au moins 2 semaines avant une opération programmée. Elle peut interagir avec les médicaments contre la migraine et doit être évitée pendant la grossesse, en raison d'effets possibles sur les contractions utérines.",
      "sourceUrl": "https://www.nccih.nih.gov/health/feverfew"
    },
    {
      "slug": "ginger",
      "name": "Gingembre",
      "commonNames": [
        "Zingiber officinale"
      ],
      "conditions": [
        "nausea-vomiting",
        "menstrual-cramps",
        "indigestion"
      ],
      "uses": "Le gingembre est utilisé, traditionnellement et couramment, contre les nausées et les vomissements, l'indigestion, les règles douloureuses et l'arthrose.",
      "evidence": "Les recherches montrent que le gingembre pourrait être utile contre les nausées et vomissements de la grossesse. Des études suggèrent que les compléments alimentaires de gingembre pourraient réduire l'intensité des règles douloureuses et les symptômes de l'arthrose du genou ; son efficacité contre les nausées liées à la chimiothérapie ou à une opération reste incertaine.",
      "cautions": "Par voie orale, les effets indésirables comprennent gêne abdominale, brûlures d'estomac, diarrhée et irritation de la bouche et de la gorge. Des interactions avec des médicaments sont possibles ; consultez un professionnel de santé avant usage, surtout pendant la grossesse ou l'allaitement.",
      "sourceUrl": "https://www.nccih.nih.gov/health/ginger"
    },
    {
      "slug": "goldenseal",
      "name": "Hydraste du Canada",
      "commonNames": [
        "Hydrastis canadensis"
      ],
      "conditions": [
        "common-cold",
        "diarrhea",
        "wounds-cuts"
      ],
      "uses": "L'hydraste est commercialisé contre le rhume et les infections des voies respiratoires supérieures, la diarrhée, la constipation et d'autres troubles digestifs. Historiquement, les Amérindiens l'utilisaient contre les troubles digestifs, les plaies et les affections de la peau.",
      "evidence": "Les preuves ne suffisent pas à déterminer si l'hydraste est utile pour un quelconque problème de santé ; aucune étude rigoureuse n'a été menée chez l'humain. Très peu de berbérine, son composé actif, est absorbée quand l'hydraste est pris par voie orale, si bien que les résultats des études sur la berbérine ne lui sont peut-être pas applicables.",
      "cautions": "Un usage de courte durée, à environ 3 grammes par jour, semble sans effet indésirable grave, mais la sécurité à plus long terme est incertaine. L'hydraste modifie nettement le métabolisme des médicaments ; une étude a montré qu'il réduisait d'environ 25 % les taux de metformine. Certains produits du commerce contiennent des ingrédients non déclarés ou des plantes de substitution. À éviter pendant la grossesse et l'allaitement, et chez le nourrisson, en raison des effets nocifs possibles de la berbérine.",
      "sourceUrl": "https://www.nccih.nih.gov/health/goldenseal"
    },
    {
      "slug": "horse-chestnut",
      "name": "Marronnier d'Inde",
      "commonNames": [
        "Aesculus hippocastanum"
      ],
      "conditions": [
        "hemorrhoids"
      ],
      "uses": "L'extrait de graine de marronnier d'Inde est mis en avant contre l'insuffisance veineuse chronique (douleurs et gonflement des jambes dus à une mauvaise circulation) ; il a aussi été utilisé contre les hémorroïdes, l'arthrite et les règles douloureuses.",
      "how": "N'utilisez que de l'extrait standardisé de graine de marronnier d'Inde (un complément alimentaire) — jamais les graines, l'écorce, les fleurs ou les feuilles brutes, qui sont toxiques par voie orale. Les recherches ont utilisé l'extrait standardisé pendant 12 semaines au plus ; suivez l'étiquette du produit et consultez un professionnel de santé avant usage.",
      "evidence": "Une revue systématique de 2012 a conclu que l'extrait de graine de marronnier d'Inde peut améliorer les symptômes de l'insuffisance veineuse chronique, de façon comparable aux bas de contention dans une étude ; des essais plus rigoureux restent toutefois nécessaires. Les preuves pour les autres usages, dont les hémorroïdes, sont insuffisantes.",
      "cautions": "Les graines, l'écorce, les fleurs et les feuilles brutes sont dangereuses par voie orale en raison de leurs composants toxiques ; seuls des extraits standardisés, débarrassés de la toxine, doivent être utilisés, et les recherches en montrent la sécurité jusqu'à 12 semaines. Les effets indésirables comprennent vertiges, troubles digestifs, maux de tête et démangeaisons. La sécurité pendant la grossesse et l'allaitement n'est pas connue ; consultez un professionnel de santé avant usage.",
      "sourceUrl": "https://www.nccih.nih.gov/health/horse-chestnut"
    },
    {
      "slug": "lavender",
      "name": "Lavande",
      "commonNames": [
        "Lavandula angustifolia"
      ],
      "conditions": [
        "sleeplessness"
      ],
      "uses": "La lavande est mise en avant, en complément oral et en aromathérapie, pour apaiser l'anxiété, le stress et les troubles du sommeil ; elle est aussi utilisée sur la peau et en aromathérapie contre les symptômes dépressifs et la douleur.",
      "how": "La lavande s'utilise en complément oral (gélule ou tisane), en huile d'aromathérapie (inhalée ou diffusée) ou en application sur la peau. Les produits à base d'huile de lavande par voie orale ont été étudiés contre l'anxiété ; l'aromathérapie consiste à en respirer le parfum à l'aide d'un diffuseur ou de quelques gouttes sur un linge.",
      "evidence": "Des études suggèrent que l'huile de lavande par voie orale pourrait être bénéfique contre l'anxiété, y compris l'anxiété associée à une dépression ; les preuves d'une amélioration du sommeil sont insuffisantes, et on ignore si l'aromathérapie à la lavande agit sur l'anxiété, le stress ou la dépression.",
      "cautions": "Les produits à base de lavande par voie orale peuvent provoquer diarrhée, maux de tête, nausées ou éructations. L'application sur la peau peut déclencher des réactions allergiques cutanées. Les interactions possibles avec les sédatifs méritent d'être discutées avec un professionnel de santé. La sécurité pendant la grossesse et l'allaitement n'est pas connue.",
      "sourceUrl": "https://www.nccih.nih.gov/health/lavender"
    },
    {
      "slug": "licorice-root",
      "name": "Racine de réglisse",
      "commonNames": [
        "Glycyrrhiza glabra"
      ],
      "conditions": [
        "canker-sores",
        "sore-throat",
        "burns",
        "skin-rash-itch"
      ],
      "uses": "La racine de réglisse est mise en avant pour le confort digestif et respiratoire, et elle est utilisée sur la peau pour des affections cutanées. La recherche a porté sur les bains de bouche contre les aphtes, les gargarismes ou pastilles pour prévenir le mal de gorge, et les gels cutanés contre l'eczéma et pour la cicatrisation des brûlures.",
      "how": "Contre les aphtes, la réglisse s'utilise en bain de bouche ou en gargarisme ; pour prévenir le mal de gorge autour d'une opération, en gargarisme ou en pastille ; contre l'eczéma ou pour la cicatrisation d'une brûlure, en gel appliqué sur la peau. Évitez l'usage oral prolongé ou à forte dose, en raison de risques cardiovasculaires graves.",
      "evidence": "Des études préliminaires suggèrent que les bains de bouche à la réglisse pourraient réduire la douleur et la taille des aphtes, et que les pastilles ou gargarismes pourraient prévenir le mal de gorge après une intubation chirurgicale. Les gels cutanés semblent prometteurs contre les symptômes de l'eczéma et pour la cicatrisation des brûlures, mais d'autres recherches sont nécessaires. Les preuves de qualité manquent pour en soutenir l'usage dans la plupart des affections.",
      "cautions": "La réglisse contient de la glycyrrhizine, qui peut provoquer des effets indésirables graves, dont des troubles du rythme cardiaque et un arrêt cardiaque, surtout en cas d'usage prolongé ou à forte dose. Même de petites quantités peuvent être risquées chez les personnes souffrant d'hypertension, consommant beaucoup de sel ou atteintes d'une maladie du cœur ou des reins. De grandes quantités pendant la grossesse augmentent le risque de fausse couche et sont considérées comme dangereuses. Des interactions avec les corticoïdes ont été documentées ; consultez un professionnel de santé avant usage.",
      "sourceUrl": "https://www.nccih.nih.gov/health/licorice-root"
    },
    {
      "slug": "passionflower",
      "name": "Passiflore",
      "commonNames": [
        "Passiflora incarnata"
      ],
      "conditions": [
        "sleeplessness"
      ],
      "uses": "La passiflore est commercialisée comme complément alimentaire contre l'anxiété, les troubles du sommeil et le stress.",
      "how": "La passiflore se prend en tisane (étudiée sur 7 nuits au plus) ou en complément d'extrait par voie orale (étudié sur 8 semaines au plus). Suivez les indications de l'emballage et consultez un professionnel de santé avant usage, surtout si vous prenez d'autres médicaments ou devez être opéré.",
      "evidence": "Certaines recherches suggèrent que la passiflore par voie orale pourrait aider à réduire les symptômes d'anxiété et à allonger la durée totale de sommeil chez les adultes insomniaques, mais les résultats sur l'endormissement et le maintien du sommeil sont partagés, et les conclusions ne sont pas définitives.",
      "cautions": "Associée à une anesthésie ou à d'autres médicaments utilisés en chirurgie, la passiflore peut trop ralentir le système nerveux ; évitez-la avant une opération. À ne pas utiliser pendant la grossesse, car elle peut provoquer des contractions utérines. Les effets indésirables possibles comprennent somnolence, vertiges et confusion. Parlez-en à un professionnel de santé avant de l'associer à des médicaments.",
      "sourceUrl": "https://www.nccih.nih.gov/health/passionflower"
    },
    {
      "slug": "peppermint-oil",
      "name": "Huile essentielle de menthe poivrée",
      "commonNames": [
        "Mentha x piperita"
      ],
      "conditions": [
        "headache",
        "nausea-vomiting",
        "indigestion"
      ],
      "uses": "L'huile de menthe poivrée est mise en avant contre le syndrome de l'intestin irritable, l'indigestion, les maux de tête, les tensions musculaires et les nausées. Elle s'applique sur la peau contre les céphalées de tension et s'inhale contre les nausées.",
      "how": "Contre le syndrome de l'intestin irritable, l'huile de menthe poivrée se prend en gélules gastro-résistantes (qui causent moins de brûlures d'estomac que les gélules simples). Contre les céphalées de tension, appliquez-la sur la peau. Contre les nausées, elle s'inhale en aromathérapie.",
      "evidence": "Une revue de 2022 a conclu que l'huile de menthe poivrée faisait mieux qu'un placebo pour améliorer l'ensemble des symptômes du syndrome de l'intestin irritable et les douleurs abdominales. Une revue de 2024 a conclu que son inhalation était particulièrement efficace pour réduire nausées et vomissements chez les patients atteints de cancer. Les données suggèrent un bénéfice possible contre les céphalées de tension en application cutanée, mais l'huile de menthe poivrée prise seule peut aggraver l'indigestion chez certaines personnes.",
      "cautions": "Par voie orale, les effets indésirables peuvent comprendre brûlures d'estomac, nausées, douleurs abdominales et bouche sèche ; les gélules gastro-résistantes réduisent le risque de brûlures d'estomac. Ne l'appliquez jamais sur le visage des nourrissons ou des jeunes enfants, en raison des effets du menthol sur la respiration. Une irritation de la peau est possible en usage cutané. Consultez un professionnel de santé avant de l'associer à des médicaments, car des interactions sont possibles.",
      "sourceUrl": "https://www.nccih.nih.gov/health/peppermint-oil"
    },
    {
      "slug": "tea-tree-oil",
      "name": "Huile essentielle d'arbre à thé",
      "commonNames": [
        "Melaleuca alternifolia"
      ],
      "conditions": [
        "fungal-infection",
        "acne",
        "wounds-cuts",
        "insect-bites-stings",
        "burns"
      ],
      "uses": "L'huile d'arbre à thé est commercialisée pour un usage externe, notamment contre l'acné, le pied d'athlète, les mycoses des ongles de pied et les poux. Les usages traditionnels aborigènes comprenaient le soin des plaies, des brûlures et des piqûres d'insectes.",
      "how": "Appliquez l'huile d'arbre à thé uniquement sur la zone de peau concernée ; contre l'acné ou le pied d'athlète, utilisez un produit qui en contient, selon les indications de l'étiquette. N'avalez jamais d'huile d'arbre à thé : son ingestion peut provoquer des symptômes graves, dont confusion, perte d'équilibre et coma.",
      "evidence": "Quelques recherches suggèrent que l'huile d'arbre à thé pourrait être utile contre l'acné et le pied d'athlète (infection fongique), mais d'autres études sont nécessaires. Les preuves sont insuffisantes ou incertaines pour les mycoses des ongles de pied, les poux, l'inflammation des paupières et la santé bucco-dentaire. Les usages traditionnels sur les plaies, les brûlures et les piqûres d'insectes n'ont pas fait l'objet de recherches cliniques rigoureuses.",
      "cautions": "Mise en garde essentielle : l'huile d'arbre à thé ne doit pas être avalée ; son ingestion peut provoquer des symptômes graves, dont confusion, perte d'équilibre, incapacité à marcher et coma. L'usage cutané est généralement sûr chez la plupart des adultes, même si certains présentent une rougeur ou une irritation de la peau. Les produits anciens, ou exposés à la chaleur, à la lumière ou à l'air, peuvent accroître le risque de réaction. Les produits semblent sûrs pendant la grossesse et l'allaitement, en usage cutané uniquement.",
      "sourceUrl": "https://www.nccih.nih.gov/health/tea-tree-oil"
    },
    {
      "slug": "turmeric",
      "name": "Curcuma",
      "commonNames": [
        "Curcuma longa",
        "curcumine"
      ],
      "conditions": [
        "muscle-joint-pain",
        "indigestion",
        "skin-rash-itch"
      ],
      "uses": "Le curcuma est mis en avant contre l'arthrose, les démangeaisons, la dépression, les allergies et l'excès de cholestérol ; les applications cutanées visent les douleurs articulaires. Historiquement, il était utilisé en médecine traditionnelle contre l'indigestion, le rhume, les infections de la peau et les maladies du foie.",
      "how": "Le curcuma se prend par voie orale, en complément alimentaire, ou s'applique sur la peau. Les compléments oraux de curcuma ou de curcumine de formulation classique sont considérés comme probablement sûrs aux doses recommandées, pendant 2 à 3 mois au plus ; suivez l'étiquette du produit et consultez un professionnel de santé avant usage.",
      "evidence": "Pour l'arthrose, les premières données sont favorables sur le soulagement des douleurs du genou et la fonction articulaire, mais des recherches de meilleure qualité sont nécessaires. Pour la plupart des autres usages avancés, les chercheurs ne peuvent pas confirmer l'efficacité du curcuma, et l'ensemble des preuves reste non concluant.",
      "cautions": "Les formulations classiques de curcuma sont probablement sûres aux doses recommandées, pendant 2 à 3 mois au plus. Les effets indésirables fréquents comprennent nausées, vomissements, reflux acide et troubles digestifs. Des produits à biodisponibilité renforcée ont provoqué des atteintes du foie chez certains utilisateurs ; les symptômes comprennent fatigue, urines foncées et jaunisse. L'usage pendant la grossesse peut être dangereux ; la sécurité pendant l'allaitement n'est pas établie. Consultez un professionnel de santé avant de l'associer à des médicaments.",
      "sourceUrl": "https://www.nccih.nih.gov/health/turmeric"
    },
    {
      "slug": "valerian",
      "name": "Valériane",
      "commonNames": [
        "Valeriana officinalis"
      ],
      "conditions": [
        "sleeplessness"
      ],
      "uses": "La valériane est mise en avant contre l'insomnie, l'anxiété, le stress et la dépression ; historiquement, elle était aussi utilisée contre la migraine, la fatigue et les maux d'estomac.",
      "how": "La valériane se prend par voie orale, en complément alimentaire ; les études cliniques ont utilisé des doses de 300 à 600 mg par jour pendant 6 semaines au plus. Suivez l'étiquette du produit et consultez un professionnel de santé avant usage, en particulier en cas d'association avec des sédatifs ou de l'alcool.",
      "evidence": "Les preuves sont limitées et discordantes. L'American Academy of Sleep Medicine a déconseillé l'usage de la valériane contre l'insomnie chronique de l'adulte (2017). Les études sur l'anxiété, les règles douloureuses et d'autres affections ne montrent pas de preuves suffisantes d'un bénéfice.",
      "cautions": "Semble généralement sûre en usage de courte durée, à 300–600 mg par jour pendant 6 semaines au plus ; la sécurité à long terme n'est pas connue. Les effets indésirables fréquents comprennent maux de tête, maux d'estomac, ralentissement intellectuel et rêves intenses. Un arrêt brutal après un usage prolongé peut provoquer des symptômes de sevrage, dont anxiété et insomnie. Évitez de l'associer à l'alcool ou aux sédatifs. La sécurité pendant la grossesse et l'allaitement n'est pas établie.",
      "sourceUrl": "https://www.nccih.nih.gov/health/valerian"
    }
  ]
}
