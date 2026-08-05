/* ============================================
   WILD COUNTY — RDR2 Herb Encyclopedia
   Plant Data + Search/Filter/Modal Logic
   Bilingual: Indonesian (default) + English
   v2 — Fixes & new features
   ============================================ */

// ============ LANGUAGE SYSTEM ============
let currentLang = 'id';

const UI_STRINGS = {
  id: {
    pageTitle: 'Ensiklopedia Herbal',
    pageSubtitle: 'Panduan Lengkap Tanaman & Herbal di Wild County',
    searchPlaceholder: 'Cari tanaman berdasarkan nama...',
    filterAll: 'Semua',
    filterHerb: 'Herbal',
    filterMushroom: 'Jamur',
    filterBerry: 'Beri',
    filterFlower: 'Bunga',
    showing: 'Menampilkan',
    of: 'dari',
    plants: 'tanaman',
    noResultsTitle: 'Tanaman tidak ditemukan',
    noResultsDesc: 'Coba kata kunci lain atau ubah filter kategori.',
    descriptionLabel: 'Deskripsi',
    locationLabel: 'Lokasi',
    useLabel: 'Kegunaan',
    warningLabel: 'Peringatan',
    footerText: 'Dibuat untuk komunitas',
    footerSub: 'Semua gambar tanaman adalah screenshot in-game dari Red Dead Redemption 2.',
    langSwitch: 'EN',
    splashWelcome: 'Selamat Datang di',
    splashEnter: '— Klik untuk masuk —',
    authorLabel: 'Ditulis oleh',
    authorBio: 'Seorang yang berasal dari Norwegia yang dan telah berpetualang menjelajahi seluruh penjuru Wild County untuk mendokumentasikan setiap tanaman herbal yang dapat ditemukan di alam liar. Buku ini adalah hasil dari perjalanan dan penelitian di lapangan.',
    categories: {
      herb: 'Herbal',
      mushroom: 'Jamur',
      berry: 'Beri',
      flower: 'Bunga'
    }
  },
  en: {
    pageTitle: 'Herb Encyclopedia',
    pageSubtitle: 'Complete Guide to Plants & Herbs in Wild County',
    searchPlaceholder: 'Search plants by name...',
    filterAll: 'All',
    filterHerb: 'Herbs',
    filterMushroom: 'Mushrooms',
    filterBerry: 'Berries',
    filterFlower: 'Flowers',
    showing: 'Showing',
    of: 'of',
    plants: 'plants',
    noResultsTitle: 'No plants found',
    noResultsDesc: 'Try different keywords or change the category filter.',
    descriptionLabel: 'Description',
    locationLabel: 'Location',
    useLabel: 'Usage',
    warningLabel: 'Warning',
    footerText: 'Made for the community of',
    footerSub: 'All plant images are in-game screenshots from Red Dead Redemption 2.',
    langSwitch: 'ID',
    splashWelcome: 'Welcome to',
    splashEnter: '— Click to enter —',
    authorLabel: 'Written by',
    authorBio: 'A naturalist and botanist who has explored every corner of Wild County to document each herbal plant that can be found in the wilderness. This book is the result of years of field research and observation.',
    categories: {
      herb: 'Herb',
      mushroom: 'Mushroom',
      berry: 'Berry',
      flower: 'Flower'
    }
  }
};

function t(key) {
  return UI_STRINGS[currentLang][key] || key;
}

// ============ PLANT DATABASE ============
// Image paths point to herbal/ subfolder (run rename_fix.ps1 first!)
const HERBS_DATA = [
  {
    name: "Agarita",
    image: "herbal/Agarita.png",
    category: "herb",
    desc: {
      id: "Semak berduri dengan bunga kuning kecil dan buah merah. Agarita adalah tanaman khas daerah gurun yang tumbuh subur di tanah kering dan berbatu. Daunnya yang bergerigi tajam menjadi ciri khas yang mudah dikenali.",
      en: "A thorny shrub with small yellow flowers and red berries. Agarita is a desert plant that thrives in dry, rocky terrain. Its distinctively jagged, sharp leaves make it easy to identify."
    },
    location: {
      id: "Daerah gurun New Austin, terutama di sekitar Cholla Springs dan Rio Bravo",
      en: "Desert areas of New Austin, especially around Cholla Springs and Rio Bravo"
    },
    use: {
      id: "Bahan pembuatan Special Miracle Tonic untuk memulihkan semua core",
      en: "Ingredient for crafting Special Miracle Tonic to restore all cores"
    }
  },
  {
    name: "Alaskan Ginseng",
    image: "herbal/Alaskan Ginseng.png",
    category: "herb",
    desc: {
      id: "Ginseng jenis Alaska dengan daun lebar bergerigi dan buah merah kecil. Tanaman ini tumbuh di dataran tinggi yang dingin dan lembap, biasanya di bawah naungan pohon-pohon besar.",
      en: "Alaskan variety of ginseng with broad serrated leaves and small red berries. This plant grows in cold, damp highlands, usually under the shade of large trees."
    },
    location: {
      id: "Wilayah utara Ambarino, di sekitar hutan Tall Trees dan daerah pegunungan",
      en: "Northern regions of Ambarino, around Tall Trees forests and mountainous areas"
    },
    use: {
      id: "Memulihkan Health Core, bahan untuk Potent Health Cure",
      en: "Restores Health Core, ingredient for Potent Health Cure"
    }
  },
  {
    name: "American Ginseng",
    image: "herbal/American Ginseng.png",
    category: "herb",
    desc: {
      id: "Varietas ginseng asli Amerika dengan daun lima jari yang khas dan batang merah. Tumbuh di tanah hutan yang lembap dan teduh. Sangat dicari karena khasiat penyembuhannya yang kuat.",
      en: "Native American ginseng variety with distinctive five-fingered leaves and red stem. Grows in moist, shaded forest soil. Highly sought after for its powerful healing properties."
    },
    location: {
      id: "Hutan lebat di Roanoke Ridge dan West Elizabeth",
      en: "Dense forests of Roanoke Ridge and West Elizabeth"
    },
    use: {
      id: "Memulihkan Health Core secara signifikan, bahan untuk Health Cure",
      en: "Significantly restores Health Core, ingredient for Health Cure"
    }
  },
  {
    name: "Bay Bolete",
    image: "herbal/Bay Bolete.png",
    category: "mushroom",
    desc: {
      id: "Jamur dengan tudung berwarna cokelat kemerahan dan batang yang kokoh. Bay Bolete tumbuh di tanah lembap di bawah pohon-pohon pinus dan oak. Tudungnya yang mengkilap memudahkan identifikasi.",
      en: "A mushroom with a reddish-brown cap and sturdy stem. Bay Bolete grows in moist soil beneath pine and oak trees. Its glossy cap makes identification easy."
    },
    location: {
      id: "Hutan di sekitar Roanoke Ridge, Bluewater Marsh, dan Tall Trees",
      en: "Forests around Roanoke Ridge, Bluewater Marsh, and Tall Trees"
    },
    use: {
      id: "Bahan untuk Special Miracle Tonic dan dapat dimakan langsung untuk sedikit pemulihan",
      en: "Ingredient for Special Miracle Tonic and can be eaten directly for minor restoration"
    }
  },
  {
    name: "Bitterweed",
    image: "herbal/Bitterweed.png",
    category: "herb",
    desc: {
      id: "Tanaman dengan bunga kuning cerah yang tumbuh rendah di tanah kering. Bitterweed memiliki rasa pahit yang kuat dan berbau menyengat, sering ditemukan di padang rumput terbuka.",
      en: "A low-growing plant with bright yellow flowers found in dry soil. Bitterweed has a strong bitter taste and pungent smell, often found in open grasslands."
    },
    location: {
      id: "Padang rumput New Austin dan Great Plains, daerah terbuka yang kering",
      en: "Grasslands of New Austin and Great Plains, dry open areas"
    },
    use: {
      id: "Bahan pembuatan Potent Herbivore Bait untuk memancing hewan herbivora",
      en: "Ingredient for crafting Potent Herbivore Bait to attract herbivore animals"
    }
  },
  {
    name: "Blackcurrant",
    image: "herbal/Blackcurrant.png",
    category: "berry",
    desc: {
      id: "Semak berbuah dengan beri hitam keunguan yang menggerombol. Blackcurrant tumbuh subur di area hutan yang teduh dengan tanah yang kaya nutrisi. Buahnya manis dengan sedikit rasa asam.",
      en: "A fruiting shrub with dark purple-black berries in clusters. Blackcurrant thrives in shaded forest areas with nutrient-rich soil. The berries are sweet with a slight tartness."
    },
    location: {
      id: "Hutan di Lemoyne, terutama Bayou Nwa dan Bluewater Marsh",
      en: "Forests of Lemoyne, especially Bayou Nwa and Bluewater Marsh"
    },
    use: {
      id: "Memulihkan Health Core, bisa dimakan langsung atau digunakan dalam crafting",
      en: "Restores Health Core, can be eaten directly or used in crafting"
    }
  },
  {
    name: "Blood Flower",
    image: "herbal/Blood Flower.png",
    category: "flower",
    desc: {
      id: "Bunga merah menyala yang tumbuh tegak dengan kelopak yang mencolok. Blood Flower mendapatkan namanya dari warna merah darah yang intens. Biasanya ditemukan di daerah berawa dan lembap.",
      en: "A striking upright flower with vivid red petals. Blood Flower gets its name from its intense blood-red color. Usually found in swampy, humid areas."
    },
    location: {
      id: "Bayou Nwa, rawa-rawa di Lemoyne, dan daerah sungai yang lembap",
      en: "Bayou Nwa, swamps of Lemoyne, and humid riverside areas"
    },
    use: {
      id: "Bahan untuk Special Miracle Tonic dan berbagai ramuan penyembuhan",
      en: "Ingredient for Special Miracle Tonic and various healing remedies"
    }
  },
  {
    name: "Burdock Root",
    image: "herbal/Burdock Root.png",
    category: "herb",
    desc: {
      id: "Tanaman tinggi dengan daun lebar dan akar yang panjang serta tebal. Burdock Root sudah lama dikenal dalam pengobatan tradisional. Akarnya mengandung nutrisi yang bermanfaat untuk pemulihan tubuh.",
      en: "A tall plant with broad leaves and long, thick roots. Burdock Root has long been known in traditional medicine. Its roots contain nutrients beneficial for body recovery."
    },
    location: {
      id: "Hutan dan pinggiran jalan di seluruh peta, terutama Lemoyne dan West Elizabeth",
      en: "Forests and roadsides across the map, especially Lemoyne and West Elizabeth"
    },
    use: {
      id: "Memulihkan Health Core dan Stamina Core, bahan untuk berbagai tonic",
      en: "Restores Health Core and Stamina Core, ingredient for various tonics"
    }
  },
  {
    name: "Cardinal Flower",
    image: "herbal/Cardinal Flower.png",
    category: "flower",
    desc: {
      id: "Bunga merah cerah yang tumbuh di dekat sumber air. Cardinal Flower memiliki kelopak yang memanjang dan batang yang tinggi, memberikan tampilan yang elegan di tepi sungai.",
      en: "A bright red flower that grows near water sources. Cardinal Flower has elongated petals and tall stems, giving an elegant appearance along riverbanks."
    },
    location: {
      id: "Tepi sungai dan danau di Lemoyne, Bayou Nwa, dan Bluewater Marsh",
      en: "Riverbanks and lakesides in Lemoyne, Bayou Nwa, and Bluewater Marsh"
    },
    use: {
      id: "Bahan untuk crafting ramuan dan tonic, digunakan dalam Potent Miracle Tonic",
      en: "Ingredient for crafting remedies and tonics, used in Potent Miracle Tonic"
    }
  },
  {
    name: "Chanterelle",
    image: "herbal/Chanterelle.png",
    category: "mushroom",
    desc: {
      id: "Jamur berwarna kuning keemasan dengan bentuk seperti corong. Chanterelle adalah salah satu jamur paling mudah dikenali berkat warna dan bentuknya yang khas. Tumbuh di tanah hutan yang lembap.",
      en: "A golden-yellow mushroom with a funnel-like shape. Chanterelle is one of the most recognizable mushrooms due to its distinctive color and form. Grows in moist forest soil."
    },
    location: {
      id: "Hutan lebat di sekitar Roanoke Ridge, West Elizabeth, dan area Tall Trees",
      en: "Dense forests around Roanoke Ridge, West Elizabeth, and Tall Trees area"
    },
    use: {
      id: "Bahan untuk Special Miracle Tonic, dapat dimakan langsung untuk pemulihan ringan",
      en: "Ingredient for Special Miracle Tonic, can be eaten directly for minor restoration"
    }
  },
  {
    name: "Chocolate Daisy",
    image: "herbal/Chocolate Daisy.png",
    category: "flower",
    desc: {
      id: "Bunga daisy dengan warna cokelat kemerahan yang unik dan aroma manis seperti cokelat. Tumbuh rendah di padang rumput kering dan berbatu. Menjadi favorit untuk perawatan kuda.",
      en: "A daisy flower with unique reddish-brown color and a sweet chocolate-like aroma. Grows low in dry, rocky grasslands. A favorite for horse care."
    },
    location: {
      id: "Padang rumput kering di New Austin, Hennigan's Stead, dan Cholla Springs",
      en: "Dry grasslands of New Austin, Hennigan's Stead, and Cholla Springs"
    },
    use: {
      id: "Bahan untuk Horse Stimulant dan perawatan stamina kuda",
      en: "Ingredient for Horse Stimulant and horse stamina care"
    }
  },
  {
    name: "Common Bulrush",
    image: "herbal/Common Bulrush.png",
    category: "herb",
    desc: {
      id: "Tanaman air tinggi dengan batang kokoh dan kepala bunga berbentuk silinder berwarna cokelat. Common Bulrush tumbuh di tepi air, rawa, dan danau. Mudah dikenali dari bentuknya yang seperti obor.",
      en: "A tall aquatic plant with sturdy stems and cylindrical brown flower heads. Common Bulrush grows at water edges, swamps, and lakes. Easy to recognize from its torch-like shape."
    },
    location: {
      id: "Tepi danau, sungai, dan rawa di seluruh peta, banyak di Bayou Nwa",
      en: "Lake edges, rivers, and swamps across the map, common in Bayou Nwa"
    },
    use: {
      id: "Bahan pembuatan Special Horse Stimulant dan ramuan kuda lainnya",
      en: "Ingredient for crafting Special Horse Stimulant and other horse remedies"
    }
  },
  {
    name: "Creek Plum",
    image: "herbal/Creek Plum.png",
    category: "berry",
    desc: {
      id: "Semak berbuah yang tumbuh di tepi sungai dengan buah plum kecil berwarna merah-ungu. Creek Plum memiliki rasa manis asam yang segar, dan daunnya berwarna hijau terang.",
      en: "A fruiting shrub growing along creek banks with small red-purple plum fruits. Creek Plum has a refreshing sweet-tart flavor, with bright green leaves."
    },
    location: {
      id: "Tepi sungai kecil (creek) di West Elizabeth, Big Valley, dan Roanoke Ridge",
      en: "Along small creek banks in West Elizabeth, Big Valley, and Roanoke Ridge"
    },
    use: {
      id: "Bahan untuk Special Horse Stimulant, bisa dimakan langsung untuk pemulihan ringan",
      en: "Ingredient for Special Horse Stimulant, can be eaten directly for minor restoration"
    }
  },
  {
    name: "Creeping Thyme",
    image: "herbal/Creeping Thyme.png",
    category: "herb",
    desc: {
      id: "Tanaman merambat rendah dengan bunga kecil berwarna ungu muda dan aroma herbal yang kuat. Creeping Thyme menyebar di permukaan tanah, membentuk karpet bunga yang indah di padang rumput.",
      en: "A low-creeping plant with small light-purple flowers and a strong herbal aroma. Creeping Thyme spreads across the ground surface, forming beautiful flower carpets in meadows."
    },
    location: {
      id: "Padang rumput dan meadow di Heartlands, Cumberland Forest, dan Roanoke Ridge",
      en: "Meadows and grasslands in Heartlands, Cumberland Forest, and Roanoke Ridge"
    },
    use: {
      id: "Bahan untuk masakan seasoning dan crafting berbagai ramuan",
      en: "Ingredient for cooking seasoning and crafting various remedies"
    }
  },
  {
    name: "Desert Sage",
    image: "herbal/Desert Sage.png",
    category: "herb",
    desc: {
      id: "Tanaman sage dengan daun keperakan dan bunga biru pucat yang tumbuh di gurun. Desert Sage memiliki aroma yang kuat dan menyegarkan, sangat berharga untuk pemulihan Dead Eye.",
      en: "A sage plant with silvery leaves and pale blue flowers growing in the desert. Desert Sage has a strong, refreshing aroma, highly valued for Dead Eye restoration."
    },
    location: {
      id: "Daerah gurun New Austin, Gaptooth Ridge, dan Rio Bravo",
      en: "Desert areas of New Austin, Gaptooth Ridge, and Rio Bravo"
    },
    use: {
      id: "Memulihkan Dead Eye Core, bahan untuk Potent Snake Oil",
      en: "Restores Dead Eye Core, ingredient for Potent Snake Oil"
    }
  },
  {
    name: "English Mace",
    image: "herbal/English Mace.png",
    category: "herb",
    desc: {
      id: "Tanaman herbal dengan bunga putih kecil yang tumbuh di daerah hutan lembap. English Mace memiliki daun yang halus dan batang yang ramping, sering ditemukan tumbuh di bawah kanopi hutan.",
      en: "An herbal plant with small white flowers growing in humid forest areas. English Mace has delicate leaves and slender stems, often found growing beneath the forest canopy."
    },
    location: {
      id: "Hutan di Lemoyne, terutama di Scarlett Meadows dan sekitar Rhodes",
      en: "Forests of Lemoyne, especially in Scarlett Meadows and around Rhodes"
    },
    use: {
      id: "Bahan untuk Special Miracle Tonic dan berbagai ramuan crafting",
      en: "Ingredient for Special Miracle Tonic and various crafting remedies"
    }
  },
  {
    name: "Evergreen Huckleberry",
    image: "herbal/Evergreen Huckleberry.png",
    category: "berry",
    desc: {
      id: "Semak hijau abadi dengan beri kecil berwarna biru-hitam yang manis. Evergreen Huckleberry tumbuh subur di hutan pegunungan yang sejuk dan lembap, menyediakan sumber makanan yang baik.",
      en: "An evergreen shrub with small, sweet blue-black berries. Evergreen Huckleberry thrives in cool, moist mountain forests, providing a good food source."
    },
    location: {
      id: "Hutan pegunungan di West Elizabeth, Big Valley, dan Tall Trees",
      en: "Mountain forests of West Elizabeth, Big Valley, and Tall Trees"
    },
    use: {
      id: "Memulihkan Health Core, bisa dimakan langsung atau digunakan dalam crafting",
      en: "Restores Health Core, can be eaten directly or used in crafting"
    }
  },
  {
    name: "Golden Currant",
    image: "herbal/Golden Currant.png",
    category: "berry",
    desc: {
      id: "Semak dengan buah beri kecil berwarna kuning keemasan yang mengkilap. Golden Currant tumbuh di berbagai lokasi, dari hutan hingga padang rumput. Buahnya memiliki rasa manis yang lembut.",
      en: "A shrub with small, shiny golden-yellow berries. Golden Currant grows in various locations, from forests to grasslands. Its fruit has a gentle sweet flavor."
    },
    location: {
      id: "Tersebar luas di Lemoyne, West Elizabeth, dan Heartlands",
      en: "Widely distributed in Lemoyne, West Elizabeth, and Heartlands"
    },
    use: {
      id: "Memulihkan core, bahan untuk berbagai tonic dan ramuan",
      en: "Restores cores, ingredient for various tonics and remedies"
    }
  },
  {
    name: "Harrietum Officinalis",
    image: "herbal/Harrietum Officinalis.png",
    category: "herb",
    desc: {
      id: "Tanaman unik dengan bunga ungu yang menyala dalam gelap. Harrietum Officinalis adalah tanaman langka yang ditambahkan dalam update Naturalist. Dinamai dari Harriet Davenport, ahli naturalis terkenal.",
      en: "A unique plant with purple flowers that glow in the dark. Harrietum Officinalis is a rare plant added in the Naturalist update. Named after Harriet Davenport, the famous naturalist."
    },
    location: {
      id: "Lokasi langka yang tersebar di seluruh peta, sering ditemukan di area hutan yang lebat",
      en: "Rare locations scattered across the map, often found in dense forest areas"
    },
    use: {
      id: "Digunakan untuk Naturalist Role, bahan khusus untuk Harriet's Animal Reviver",
      en: "Used for Naturalist Role, special ingredient for Harriet's Animal Reviver"
    }
  },
  {
    name: "Hummingbird Sage",
    image: "herbal/Hummingbird Sage.png",
    category: "herb",
    desc: {
      id: "Tanaman sage dengan bunga merah muda keunguan yang menarik kolibri. Hummingbird Sage tumbuh di bawah kanopi hutan dan memiliki daun besar yang aromatik. Sangat efektif untuk penyembuhan.",
      en: "A sage plant with pinkish-purple flowers that attract hummingbirds. Hummingbird Sage grows beneath the forest canopy with large, aromatic leaves. Very effective for healing."
    },
    location: {
      id: "Hutan di West Elizabeth, Big Valley, Tall Trees, dan Roanoke Ridge",
      en: "Forests of West Elizabeth, Big Valley, Tall Trees, and Roanoke Ridge"
    },
    use: {
      id: "Memulihkan Health Core secara signifikan, bahan utama Health Cure",
      en: "Significantly restores Health Core, key ingredient for Health Cure"
    }
  },
  {
    name: "Indian Tobacco",
    image: "herbal/Indian Tobacco.png",
    category: "herb",
    desc: {
      id: "Tanaman dengan bunga biru kecil dan daun lonjong yang sering digunakan penduduk asli. Indian Tobacco tumbuh di padang rumput dan tepi hutan, menjadi salah satu herbal paling berguna untuk Dead Eye.",
      en: "A plant with small blue flowers and oval leaves often used by natives. Indian Tobacco grows in meadows and forest edges, being one of the most useful herbs for Dead Eye."
    },
    location: {
      id: "Padang rumput, tepi hutan di Heartlands, Cumberland Forest, dan Lemoyne",
      en: "Meadows, forest edges in Heartlands, Cumberland Forest, and Lemoyne"
    },
    use: {
      id: "Memulihkan Dead Eye Core, bahan penting untuk Snake Oil dan Chewing Tobacco",
      en: "Restores Dead Eye Core, important ingredient for Snake Oil and Chewing Tobacco"
    }
  },
  {
    name: "Milkweed",
    image: "herbal/Milkweed.png",
    category: "herb",
    desc: {
      id: "Tanaman tinggi dengan kumpulan bunga merah muda-ungu dan getah putih seperti susu. Milkweed menarik kupu-kupu dan serangga, tumbuh di padang rumput terbuka dan tepi jalan.",
      en: "A tall plant with clusters of pink-purple flowers and milky white sap. Milkweed attracts butterflies and insects, growing in open meadows and roadsides."
    },
    location: {
      id: "Padang rumput terbuka di Heartlands, Lemoyne, dan Cumberland Forest",
      en: "Open meadows in Heartlands, Lemoyne, and Cumberland Forest"
    },
    use: {
      id: "Bahan pembuatan Special Horse Reviver untuk menghidupkan kembali kuda",
      en: "Ingredient for crafting Special Horse Reviver to revive horses"
    }
  },
  {
    name: "Oleander Sage",
    image: "herbal/Oleander Sage.png",
    category: "herb",
    toxic: true,
    desc: {
      id: "Tanaman beracun dengan bunga merah muda-merah yang indah namun mematikan. Oleander Sage mengandung racun kuat yang sangat berbahaya. Meskipun cantik, tanaman ini harus ditangani dengan sangat hati-hati.",
      en: "A poisonous plant with beautiful yet deadly pink-red flowers. Oleander Sage contains powerful toxins that are extremely dangerous. Despite its beauty, this plant must be handled with extreme care."
    },
    location: {
      id: "Bayou Nwa dan rawa-rawa di Lemoyne, daerah lembap dan berawa",
      en: "Bayou Nwa and swamps of Lemoyne, humid and marshy areas"
    },
    use: {
      id: "Bahan pembuatan Poison Throwing Knife dan Poison Arrow — senjata beracun",
      en: "Ingredient for crafting Poison Throwing Knife and Poison Arrow — poisoned weapons"
    },
    warning: {
      id: "BERACUN! Jangan dikonsumsi langsung. Hanya digunakan untuk crafting senjata beracun.",
      en: "TOXIC! Do not consume directly. Only used for crafting poisoned weapons."
    }
  },
  {
    name: "Oregano",
    image: "herbal/Oregano.png",
    category: "herb",
    desc: {
      id: "Tanaman herbal aromatik dengan daun kecil hijau gelap dan bunga putih-ungu. Oregano adalah bumbu masakan yang terkenal, tumbuh subur di daerah yang hangat dan cerah.",
      en: "An aromatic herbal plant with small dark-green leaves and white-purple flowers. Oregano is a famous cooking spice, thriving in warm, sunny areas."
    },
    location: {
      id: "Daerah hangat di Lemoyne, New Hanover, dan sekitar Valentine",
      en: "Warm areas of Lemoyne, New Hanover, and around Valentine"
    },
    use: {
      id: "Bumbu masakan untuk meningkatkan kualitas makanan yang dimasak di camp",
      en: "Cooking seasoning to improve the quality of camp-cooked meals"
    }
  },
  {
    name: "Parasol Mushroom",
    image: "herbal/Parasol Mushroom.png",
    category: "mushroom",
    desc: {
      id: "Jamur besar dengan tudung lebar berbentuk payung dan batang tinggi ramping. Parasol Mushroom adalah salah satu jamur terbesar yang bisa ditemukan, dengan pola sisik pada tudungnya.",
      en: "A large mushroom with a wide umbrella-shaped cap and tall, slender stem. Parasol Mushroom is one of the largest mushrooms found, with scale patterns on its cap."
    },
    location: {
      id: "Lantai hutan di Roanoke Ridge, Lemoyne, dan daerah hutan lebat lainnya",
      en: "Forest floors in Roanoke Ridge, Lemoyne, and other dense forest areas"
    },
    use: {
      id: "Bahan untuk Special Miracle Tonic, dapat dimakan untuk pemulihan core",
      en: "Ingredient for Special Miracle Tonic, can be eaten for core restoration"
    }
  },
  {
    name: "Prairie Poppy",
    image: "herbal/Prairie Poppy.png",
    category: "flower",
    desc: {
      id: "Bunga poppy kuning cerah yang bermekaran di padang rumput luas. Prairie Poppy memiliki kelopak halus yang bergoyang tertiup angin, menciptakan pemandangan yang indah di dataran terbuka.",
      en: "Bright yellow poppy flowers blooming across vast grasslands. Prairie Poppy has delicate petals swaying in the wind, creating a beautiful sight across open plains."
    },
    location: {
      id: "Great Plains, Heartlands, dan padang rumput terbuka di New Hanover",
      en: "Great Plains, Heartlands, and open grasslands of New Hanover"
    },
    use: {
      id: "Memulihkan Health Core, bahan untuk Health Cure dan ramuan penyembuhan",
      en: "Restores Health Core, ingredient for Health Cure and healing remedies"
    }
  },
  {
    name: "Ram's Head",
    image: "herbal/Ram's Head.png",
    category: "herb",
    desc: {
      id: "Tanaman langka dengan bunga yang menyerupai kepala domba jantan. Ram's Head tumbuh di daerah pegunungan yang dingin dan sulit dijangkau, menjadikannya salah satu herbal yang paling sulit dicari.",
      en: "A rare plant with flowers resembling a ram's head. Ram's Head grows in cold, hard-to-reach mountain areas, making it one of the hardest herbs to find."
    },
    location: {
      id: "Pegunungan tinggi di Ambarino, daerah berbatu di sekitar Grizzlies",
      en: "High mountains of Ambarino, rocky areas around the Grizzlies"
    },
    use: {
      id: "Bahan langka untuk Special Miracle Tonic dan ramuan premium",
      en: "Rare ingredient for Special Miracle Tonic and premium remedies"
    }
  },
  {
    name: "Red Raspberry",
    image: "herbal/Red Raspberry.png",
    category: "berry",
    desc: {
      id: "Semak berduri dengan buah raspberry merah cerah yang lezat. Red Raspberry tumbuh di tepi hutan dan area yang mendapat sinar matahari cukup. Buahnya mudah dikenali dari warnanya yang merah terang.",
      en: "A thorny shrub with delicious bright red raspberry fruits. Red Raspberry grows at forest edges and areas with adequate sunlight. Its fruit is easy to identify from its bright red color."
    },
    location: {
      id: "Tepi hutan di Roanoke Ridge, Cumberland Forest, dan West Elizabeth",
      en: "Forest edges in Roanoke Ridge, Cumberland Forest, and West Elizabeth"
    },
    use: {
      id: "Memulihkan Health Core, bisa dimakan langsung atau digunakan untuk crafting",
      en: "Restores Health Core, can be eaten directly or used for crafting"
    }
  },
  {
    name: "Red Sage",
    image: "herbal/Red Sage.png",
    category: "herb",
    desc: {
      id: "Tanaman sage dengan bunga merah menyala yang tumbuh di tanah kering. Red Sage memiliki aroma yang kuat dan daun keperakan. Sangat berharga untuk pemulihan Dead Eye di daerah gurun.",
      en: "A sage plant with fiery red flowers growing in dry soil. Red Sage has a strong aroma and silvery leaves. Highly valuable for Dead Eye restoration in desert areas."
    },
    location: {
      id: "Daerah kering di New Austin, Hennigan's Stead, dan Gaptooth Ridge",
      en: "Dry areas of New Austin, Hennigan's Stead, and Gaptooth Ridge"
    },
    use: {
      id: "Memulihkan Dead Eye Core, bahan untuk Snake Oil",
      en: "Restores Dead Eye Core, ingredient for Snake Oil"
    }
  },
  {
    name: "Texas Bluebonnet",
    image: "herbal/Texas Bluebonnet.png",
    category: "flower",
    desc: {
      id: "Bunga biru-ungu yang cantik, bunga negara bagian Texas. Texas Bluebonnet tumbuh dalam kelompok besar yang membentuk hamparan biru di padang rumput, menciptakan pemandangan yang memukau.",
      en: "Beautiful blue-purple flowers, the state flower of Texas. Texas Bluebonnet grows in large clusters forming blue carpets across meadows, creating a stunning landscape."
    },
    location: {
      id: "Padang rumput di Heartlands, Great Plains, dan daerah terbuka New Hanover",
      en: "Meadows in Heartlands, Great Plains, and open areas of New Hanover"
    },
    use: {
      id: "Bahan untuk crafting ramuan dan tonic, digunakan dalam berbagai resep",
      en: "Ingredient for crafting remedies and tonics, used in various recipes"
    }
  },
  {
    name: "Vanilla Flower",
    image: "herbal/Vanilla Flower.png",
    category: "flower",
    desc: {
      id: "Tanaman merambat tropis dengan bunga putih-kuning yang menghasilkan polong vanila. Vanilla Flower tumbuh membelit pada batang pohon di daerah rawa yang hangat dan lembap, memancarkan aroma manis yang khas.",
      en: "A tropical climbing vine with white-yellow flowers that produces vanilla pods. Vanilla Flower grows twining around tree trunks in warm, humid swamp areas, emitting a distinctive sweet fragrance."
    },
    location: {
      id: "Daerah rawa dan hutan tropis di Bayou Nwa dan Lemoyne selatan",
      en: "Swamp and tropical forest areas in Bayou Nwa and southern Lemoyne"
    },
    use: {
      id: "Bahan untuk crafting ramuan khusus dan bumbu masakan eksotis",
      en: "Ingredient for crafting special remedies and exotic cooking seasoning"
    }
  },
  {
    name: "Violet Snowdrop",
    image: "herbal/Violet Snowdrop.png",
    category: "flower",
    desc: {
      id: "Bunga kecil berwarna ungu-biru yang mekar di awal musim, bahkan ketika salju masih menutupi tanah. Violet Snowdrop adalah simbol harapan dan ketahanan, tumbuh di daerah dingin.",
      en: "Small purple-blue flowers that bloom early in the season, even when snow still covers the ground. Violet Snowdrop is a symbol of hope and resilience, growing in cold areas."
    },
    location: {
      id: "Daerah dingin di Ambarino, pegunungan Grizzlies, dan area bersalju",
      en: "Cold areas of Ambarino, Grizzlies mountains, and snowy regions"
    },
    use: {
      id: "Bahan untuk Special Miracle Tonic dan ramuan khusus",
      en: "Ingredient for Special Miracle Tonic and special remedies"
    }
  },
  {
    name: "Wild Carrot",
    image: "herbal/Wild Carrot.png",
    category: "herb",
    desc: {
      id: "Tanaman dengan bunga putih kecil berbentuk payung dan akar yang bisa dimakan. Wild Carrot, juga dikenal sebagai Queen Anne's Lace, tumbuh di padang rumput dan tepi jalan. Sangat berguna untuk perawatan kuda.",
      en: "A plant with small white umbrella-shaped flowers and edible roots. Wild Carrot, also known as Queen Anne's Lace, grows in meadows and roadsides. Very useful for horse care."
    },
    location: {
      id: "Padang rumput dan tepi jalan di seluruh peta, terutama Heartlands dan Lemoyne",
      en: "Meadows and roadsides across the map, especially Heartlands and Lemoyne"
    },
    use: {
      id: "Bahan utama untuk Horse Meal, meningkatkan core kuda secara signifikan",
      en: "Key ingredient for Horse Meal, significantly boosts horse cores"
    }
  },
  {
    name: "Wild Feverfew",
    image: "herbal/Wild Feverfew.png",
    category: "herb",
    desc: {
      id: "Tanaman dengan bunga putih menyerupai daisy kecil dan daun yang harum. Wild Feverfew sudah digunakan selama berabad-abad dalam pengobatan tradisional untuk mengatasi demam dan sakit kepala.",
      en: "A plant with small daisy-like white flowers and fragrant leaves. Wild Feverfew has been used for centuries in traditional medicine to treat fever and headaches."
    },
    location: {
      id: "Hutan dan padang rumput di Roanoke Ridge, Lemoyne, dan West Elizabeth",
      en: "Forests and meadows in Roanoke Ridge, Lemoyne, and West Elizabeth"
    },
    use: {
      id: "Memulihkan Health Core, bahan untuk Health Cure dan Potent Health Cure",
      en: "Restores Health Core, ingredient for Health Cure and Potent Health Cure"
    }
  },
  {
    name: "Wild Mint",
    image: "herbal/Wild Mint.png",
    category: "herb",
    desc: {
      id: "Tanaman aromatik dengan daun hijau segar dan bunga kecil berwarna ungu muda. Wild Mint tumbuh subur di dekat air dan memiliki aroma mint yang kuat dan menyegarkan.",
      en: "An aromatic plant with fresh green leaves and small light-purple flowers. Wild Mint thrives near water and has a strong, refreshing minty aroma."
    },
    location: {
      id: "Tepi sungai, danau, dan area lembap di seluruh peta",
      en: "Riverbanks, lakesides, and humid areas across the map"
    },
    use: {
      id: "Bumbu masakan camp, bahan untuk crafting ramuan dan digunakan dalam cooking",
      en: "Camp cooking seasoning, ingredient for crafting remedies and used in cooking"
    }
  },
  {
    name: "Wild Rhubarb",
    image: "herbal/Wild Rhubarb.png",
    category: "herb",
    desc: {
      id: "Tanaman besar dengan daun lebar dan batang merah yang tebal. Wild Rhubarb tumbuh di area lembap dekat sumber air. Batangnya yang merah dan daun raksasanya membuatnya sangat mudah dikenali.",
      en: "A large plant with broad leaves and thick red stems. Wild Rhubarb grows in humid areas near water sources. Its red stems and giant leaves make it very easy to identify."
    },
    location: {
      id: "Daerah lembap di Roanoke Ridge, Bayou Nwa, dan tepi sungai",
      en: "Humid areas of Roanoke Ridge, Bayou Nwa, and river edges"
    },
    use: {
      id: "Bahan untuk crafting berbagai ramuan dan tonic",
      en: "Ingredient for crafting various remedies and tonics"
    }
  },
  {
    name: "Wintergreen Berry",
    image: "herbal/Wintergreen Berry.png",
    category: "berry",
    desc: {
      id: "Tanaman rendah hijau abadi dengan beri merah kecil yang cerah. Wintergreen Berry tumbuh di lantai hutan yang dingin dan teduh. Buahnya memiliki aroma segar seperti mint wintergreen.",
      en: "A low-growing evergreen plant with small bright red berries. Wintergreen Berry grows on cold, shaded forest floors. Its fruit has a fresh wintergreen mint-like aroma."
    },
    location: {
      id: "Hutan dingin di Ambarino, Tall Trees, dan daerah pegunungan",
      en: "Cold forests of Ambarino, Tall Trees, and mountain areas"
    },
    use: {
      id: "Memulihkan Health Core, bisa dimakan langsung untuk pemulihan cepat",
      en: "Restores Health Core, can be eaten directly for quick restoration"
    }
  },
  {
    name: "Wisteria",
    image: "herbal/Wisteria.png",
    category: "flower",
    desc: {
      id: "Tanaman merambat dengan kumpulan bunga ungu yang menjuntai indah. Wisteria menciptakan pemandangan yang memukau saat bermekaran penuh, dengan aroma manis yang semerbak di udara.",
      en: "A climbing vine with cascading clusters of beautiful purple flowers. Wisteria creates a stunning sight in full bloom, with a sweet fragrance permeating the air."
    },
    location: {
      id: "Daerah hangat di Lemoyne, terutama di sekitar Bayou Nwa dan Saint Denis",
      en: "Warm areas of Lemoyne, especially around Bayou Nwa and Saint Denis"
    },
    use: {
      id: "Bahan untuk crafting ramuan, digunakan dalam Special Miracle Tonic",
      en: "Ingredient for crafting remedies, used in Special Miracle Tonic"
    }
  },
  {
    name: "Yarrow",
    image: "herbal/Yarrow.png",
    category: "herb",
    desc: {
      id: "Tanaman dengan kumpulan bunga kecil berwarna merah-putih dan daun halus seperti bulu. Yarrow telah digunakan selama ribuan tahun dalam pengobatan tradisional untuk mengobati luka dan menghentikan pendarahan.",
      en: "A plant with clusters of small red-white flowers and fine, feathery leaves. Yarrow has been used for thousands of years in traditional medicine to treat wounds and stop bleeding."
    },
    location: {
      id: "Padang rumput dan hutan terbuka di Heartlands, Roanoke Ridge, dan Cumberland Forest",
      en: "Meadows and open forests in Heartlands, Roanoke Ridge, and Cumberland Forest"
    },
    use: {
      id: "Memulihkan Health Core secara efektif, bahan utama untuk Health Cure",
      en: "Effectively restores Health Core, key ingredient for Health Cure"
    }
  }
];

// ============ STATE ============
let currentFilter = 'all';
let searchQuery = '';

// ============ RENDER FUNCTIONS ============
function createHerbCard(herb, index) {
  const card = document.createElement('div');
  card.className = 'herb-card';
  card.setAttribute('data-category', herb.category);
  card.style.animationDelay = `${Math.min(index * 0.04, 0.32)}s`;

  const badgeClass = `badge-${herb.category}`;
  const categoryText = t('categories')[herb.category] || herb.category;
  const desc = herb.desc[currentLang];
  const use = herb.use[currentLang];

  card.innerHTML = `
    <div class="herb-card-image">
      <img src="${encodeURI(herb.image)}" alt="${herb.name}" loading="lazy" onerror="this.parentElement.classList.add('img-loading'); this.style.display='none';">
      <span class="herb-card-badge ${badgeClass}">${categoryText}</span>
    </div>
    <div class="herb-card-info">
      <h3 class="herb-card-name">${herb.name}</h3>
      <p class="herb-card-desc">${desc}</p>
      <div class="herb-card-footer">
        <span class="herb-card-use">${use.length > 50 ? use.substring(0, 50) + '...' : use}</span>
        <span class="herb-card-arrow">→</span>
      </div>
    </div>
  `;

  card.addEventListener('click', () => openModal(herb));
  return card;
}

function renderGrid() {
  const grid = document.getElementById('herb-grid');
  const herbCount = document.getElementById('herb-count');

  const filtered = HERBS_DATA.filter(herb => {
    const matchesFilter = currentFilter === 'all' || herb.category === currentFilter;
    const matchesSearch = herb.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          herb.desc[currentLang].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  grid.innerHTML = '';

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🌿</div>
        <h3>${t('noResultsTitle')}</h3>
        <p>${t('noResultsDesc')}</p>
      </div>
    `;
  } else {
    filtered.forEach((herb, i) => {
      grid.appendChild(createHerbCard(herb, i));
    });
  }

  herbCount.innerHTML = `${t('showing')} <span>${filtered.length}</span> ${t('of')} <span>${HERBS_DATA.length}</span> ${t('plants')}`;
}

// ============ MODAL ============
function openModal(herb) {
  const overlay = document.getElementById('modal-overlay');
  const badgeClass = `badge-${herb.category}`;
  const categoryText = t('categories')[herb.category] || herb.category;

  document.getElementById('modal-image').src = encodeURI(herb.image);
  document.getElementById('modal-image').alt = herb.name;

  const badge = document.getElementById('modal-badge');
  badge.className = `modal-badge ${badgeClass}`;
  badge.textContent = categoryText;

  document.getElementById('modal-name').textContent = herb.name;
  document.getElementById('modal-desc').textContent = herb.desc[currentLang];
  document.getElementById('modal-location').textContent = herb.location[currentLang];
  document.getElementById('modal-use').textContent = herb.use[currentLang];

  const warning = document.getElementById('modal-warning');
  if (herb.toxic && herb.warning) {
    warning.style.display = 'flex';
    document.getElementById('modal-warning-text').textContent = herb.warning[currentLang];
  } else {
    warning.style.display = 'none';
  }

  overlay.classList.add('active');
  document.body.classList.add('no-scroll');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  document.body.classList.remove('no-scroll');
}

// ============ SPLASH SCREEN ============
function initSplash() {
  const splash = document.getElementById('splash-screen');
  if (!splash) return;

  // Update splash text for current language
  const welcomeEl = document.getElementById('splash-welcome');
  const enterEl = document.getElementById('splash-enter');
  if (welcomeEl) welcomeEl.textContent = t('splashWelcome');
  if (enterEl) enterEl.textContent = t('splashEnter');

  splash.addEventListener('click', () => {
    splash.classList.add('fade-out');
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      splash.remove();
    }, 800);
  });

  // Body locked while splash is showing
  document.body.classList.add('no-scroll');
}

// ============ LANGUAGE SWITCH ============
function toggleLanguage() {
  currentLang = currentLang === 'id' ? 'en' : 'id';
  updateUIStrings();
  renderGrid();
}

function updateUIStrings() {
  document.getElementById('header-title').textContent = t('pageTitle');
  document.getElementById('header-subtitle').textContent = t('pageSubtitle');
  document.getElementById('search-input').placeholder = t('searchPlaceholder');
  document.getElementById('lang-btn-text').textContent = t('langSwitch');
  document.getElementById('desc-label').textContent = t('descriptionLabel');
  document.getElementById('location-label').textContent = t('locationLabel');
  document.getElementById('use-label').textContent = t('useLabel');
  document.getElementById('warning-label').textContent = t('warningLabel');
  document.getElementById('footer-text').innerHTML = `${t('footerText')} <span class="footer-brand">Wild County</span>`;
  document.getElementById('footer-sub').textContent = t('footerSub');

  // Author section
  const authorLabel = document.getElementById('author-label');
  const authorBio = document.getElementById('author-bio');
  if (authorLabel) authorLabel.textContent = t('authorLabel');
  if (authorBio) authorBio.textContent = t('authorBio');

  // Filter buttons (only category buttons, NOT lang button)
  const filterTranslations = [t('filterAll'), t('filterHerb'), t('filterMushroom'), t('filterBerry'), t('filterFlower')];
  document.querySelectorAll('.filter-btn[data-filter]').forEach((btn, i) => {
    if (i < filterTranslations.length) {
      btn.textContent = filterTranslations[i];
    }
  });
}

// ============ EVENT LISTENERS ============
function initApp() {
  // Splash screen
  initSplash();

  // Search
  document.getElementById('search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderGrid();
  });

  // Filter buttons — ONLY buttons with data-filter attribute (excludes lang button)
  document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      renderGrid();
    });
  });

  // Modal close
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Language toggle — separate button, NOT a filter
  document.getElementById('lang-btn').addEventListener('click', toggleLanguage);

  // Initial render
  updateUIStrings();
  renderGrid();
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', initApp);
