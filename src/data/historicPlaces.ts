// OTOMATİK ÜRETİLDİ — elle düzenlemeyin.
// Üreten betik: store-tools/places/gen_ts.py (zikirmatik deposu)
//
// Koordinatların tamamı OpenStreetMap'ten (Nominatim) alındı; tek tek
// doğrulandı, hiçbiri tahminle yazılmadı. Veri ODbL ile lisanslı olduğundan
// ekranlarda "© OpenStreetMap katkıda bulunanlar" atfı gösteriliyor.
//
// Bu sabit bir listedir: gerçek bir "yakındaki mekânlar" araması DEĞİL.
// Kullanıcının konumu yalnızca her kaydın uzaklığını hesaplayıp listeyi
// sıralamak için kullanılır.

export type PlaceKind = 'mosque' | 'tomb' | 'lodge';

export interface HistoricPlace {
  id: string;
  name: string;
  kind: PlaceKind;
  coordinates: { latitude: number; longitude: number };
  /** "İlçe/İl" */
  address: string;
  /** Mekân adları özel isim olduğu için çevrilmiyor; açıklama çevriliyor.
   *  tr dışındaki dillerde en kullanılır. */
  description: { tr: string; en: string };
  phone?: string;
}

export const HISTORIC_MOSQUES: HistoricPlace[] = [
  {
    id: 'mosque_afyon_ulu',
    name: 'Afyon Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 38.755024, longitude: 30.529573 },
    address: 'Afyonkarahisar Merkez/Afyonkarahisar',
    description: {
      tr: 'Ahşap sütunlu, düz damlı Selçuklu camisi',
      en: 'A flat-roofed Seljuk mosque with wooden columns',
    },
  },
  {
    id: 'mosque_nigde_alaeddin',
    name: 'Alâeddin Camii (Niğde)',
    kind: 'mosque',
    coordinates: { latitude: 37.966382, longitude: 34.678762 },
    address: 'Niğde Merkez/Niğde',
    description: {
      tr: 'Yılda bir gün taç gölgesi düşen Selçuklu camisi',
      en: 'A Seljuk mosque whose portal casts a crown-shaped shadow once a year',
    },
  },
  {
    id: 'mosque_arap',
    name: 'Arap Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.024342, longitude: 28.971067 },
    address: 'Beyoğlu/İstanbul',
    description: {
      tr: 'Galata\'da, çan kulesi minareye çevrilmiş cami',
      en: 'A Galata mosque whose bell tower became a minaret',
    },
  },
  {
    id: 'mosque_arslanhane',
    name: 'Arslanhane Camii',
    kind: 'mosque',
    coordinates: { latitude: 39.936695, longitude: 32.865241 },
    address: 'Altındağ/Ankara',
    description: {
      tr: 'Ahşap sütunlu, alçı mihraplı Selçuklu dönemi camisi',
      en: 'A Seljuk-era mosque with wooden columns and a stucco mihrab',
    },
  },
  {
    id: 'mosque_atik_valide',
    name: 'Atik Valide Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.018891, longitude: 29.023886 },
    address: 'Üsküdar/İstanbul',
    description: {
      tr: 'Nurbânû Sultan için yapılan Mimar Sinan külliyesi',
      en: 'A Mimar Sinan complex built for Nurbanu Sultan',
    },
  },
  {
    id: 'mosque_trabzon_ayasofya',
    name: 'Ayasofya Camii (Trabzon)',
    kind: 'mosque',
    coordinates: { latitude: 41.003092, longitude: 39.696108 },
    address: 'Ortahisar/Trabzon',
    description: {
      tr: 'Denize bakan, fresklerle bezeli 13. yüzyıl yapısı',
      en: 'A 13th-century building above the sea, decorated with frescoes',
    },
  },
  {
    id: 'mosque_ayasofya',
    name: 'Ayasofya-i Kebîr Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.008515, longitude: 28.979991 },
    address: 'Fatih/İstanbul',
    description: {
      tr: '537\'de yapıldı, 1453\'ten beri cami',
      en: 'Built in 537; a mosque since 1453',
    },
  },
  {
    id: 'mosque_beyazit',
    name: 'Beyazıt Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.010278, longitude: 28.965386 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'İstanbul\'un ayakta kalan en eski selâtin camisi',
      en: 'The oldest surviving imperial mosque in Istanbul',
    },
  },
  {
    id: 'mosque_bursa_ulu',
    name: 'Bursa Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 40.183806, longitude: 29.061899 },
    address: 'Osmangazi/Bursa',
    description: {
      tr: 'Yirmi kubbeli, hat sanatının müzesi sayılan cami',
      en: 'A twenty-domed mosque regarded as a museum of calligraphy',
    },
  },
  {
    id: 'mosque_divrigi',
    name: 'Divriği Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 39.371362, longitude: 38.121928 },
    address: 'Divriği/Sivas',
    description: {
      tr: 'Taş işçiliğiyle UNESCO listesine giren cami ve darüşşifa',
      en: 'A mosque and hospital on the UNESCO list for its stonework',
    },
  },
  {
    id: 'mosque_diyarbakir_ulu',
    name: 'Diyarbakır Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 37.912478, longitude: 40.236212 },
    address: 'Sur/Diyarbakır',
    description: {
      tr: 'Anadolu\'nun en eski camilerinden, 11. yüzyıl',
      en: 'One of Anatolia\'s oldest mosques, 11th century',
    },
  },
  {
    id: 'mosque_dolmabahce',
    name: 'Dolmabahçe Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.036775, longitude: 28.995123 },
    address: 'Beyoğlu/İstanbul',
    description: {
      tr: 'Bezmiâlem Valide Sultan\'ın deniz kıyısındaki camisi',
      en: 'Bezmialem Valide Sultan\'s mosque at the water\'s edge',
    },
  },
  {
    id: 'mosque_emir_sultan',
    name: 'Emîr Sultan Camii',
    kind: 'mosque',
    coordinates: { latitude: 40.181108, longitude: 29.081038 },
    address: 'Yıldırım/Bursa',
    description: {
      tr: 'Emîr Sultan\'ın türbesiyle birlikte anılan cami',
      en: 'The mosque named with the tomb of Emir Sultan',
    },
  },
  {
    id: 'mosque_erzurum_ulu',
    name: 'Erzurum Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 39.906035, longitude: 41.277724 },
    address: 'Yakutiye/Erzurum',
    description: {
      tr: 'Saltuklu döneminden kalan, yedi sahınlı cami',
      en: 'A seven-aisled mosque from the Saltukid period',
    },
  },
  {
    id: 'mosque_edirne_eski',
    name: 'Eski Cami (Edirne)',
    kind: 'mosque',
    coordinates: { latitude: 41.676642, longitude: 26.555854 },
    address: 'Edirne Merkez/Edirne',
    description: {
      tr: 'Duvarlarındaki dev hat levhalarıyla bilinen çok kubbeli cami',
      en: 'A multi-domed mosque known for the huge calligraphy on its walls',
    },
  },
  {
    id: 'mosque_eyup',
    name: 'Eyüp Sultan Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.048011, longitude: 28.933746 },
    address: 'Eyüpsultan/İstanbul',
    description: {
      tr: 'Ebû Eyyûb el-Ensârî\'nin türbesinin yanındaki cami',
      en: 'The mosque beside the tomb of Abu Ayyub al-Ansari',
    },
  },
  {
    id: 'mosque_beysehir_esrefoglu',
    name: 'Eşrefoğlu Camii',
    kind: 'mosque',
    coordinates: { latitude: 37.683431, longitude: 31.718623 },
    address: 'Beyşehir/Konya',
    description: {
      tr: 'Ahşap sütunlu camilerin en büyüğü, UNESCO listesinde',
      en: 'The largest of the wooden-columned mosques; a UNESCO site',
    },
  },
  {
    id: 'mosque_fatih',
    name: 'Fatih Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.019816, longitude: 28.949883 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Fatih Sultan Mehmed\'in yaptırdığı külliyenin camisi',
      en: 'The mosque of the complex built by Mehmed the Conqueror',
    },
  },
  {
    id: 'mosque_gaziantep_ulu',
    name: 'Gaziantep Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 37.063687, longitude: 37.368206 },
    address: 'Şahinbey/Gaziantep',
    description: {
      tr: 'Gaziantep\'in tarihî çarşısının yanındaki ulu cami',
      en: 'The grand mosque beside Gaziantep\'s historic bazaar',
    },
  },
  {
    id: 'mosque_haci_bayram_cami',
    name: 'Hacı Bayram Camii',
    kind: 'mosque',
    coordinates: { latitude: 39.944352, longitude: 32.857912 },
    address: 'Altındağ/Ankara',
    description: {
      tr: 'Hacı Bayrâm-ı Velî\'nin türbesinin bitişiğindeki cami',
      en: 'The mosque adjoining the tomb of Haci Bayram-i Veli',
    },
  },
  {
    id: 'mosque_harput_ulu',
    name: 'Harput Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 38.706077, longitude: 39.255221 },
    address: 'Elâzığ Merkez/Elazığ',
    description: {
      tr: 'Harput\'taki, eğik minaresiyle bilinen Artuklu camisi',
      en: 'An Artuqid mosque in Harput, known for its leaning minaret',
    },
  },
  {
    id: 'mosque_izmir_hisar',
    name: 'Hisar Camii',
    kind: 'mosque',
    coordinates: { latitude: 38.421492, longitude: 27.133587 },
    address: 'Konak/İzmir',
    description: {
      tr: 'Kemeraltı\'ndaki, İzmir\'in en büyük tarihî camisi',
      en: 'The largest historic mosque in Izmir, at Kemeralti',
    },
  },
  {
    id: 'mosque_hirka_serif',
    name: 'Hırka-i Şerîf Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.021864, longitude: 28.941632 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Hz. Peygamber\'in hırkasının korunduğu cami',
      en: 'The mosque where the Prophet\'s mantle is kept',
    },
  },
  {
    id: 'mosque_amasya_bayezid',
    name: 'II. Bayezid Camii (Amasya)',
    kind: 'mosque',
    coordinates: { latitude: 40.650344, longitude: 35.827037 },
    address: 'Hacı İlyas Mahallesi/Amasya',
    description: {
      tr: 'Yeşilırmak kıyısındaki külliyenin camisi',
      en: 'The mosque of the complex on the bank of the Yesilirmak',
    },
  },
  {
    id: 'mosque_kayseri_ulu',
    name: 'Kayseri Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 38.720046, longitude: 35.485722 },
    address: 'Melikgazi/Kayseri',
    description: {
      tr: 'Danişmendli döneminden kalan ulu cami',
      en: 'A grand mosque surviving from the Danishmendid period',
    },
  },
  {
    id: 'mosque_kocatepe',
    name: 'Kocatepe Camii',
    kind: 'mosque',
    coordinates: { latitude: 39.916753, longitude: 32.860684 },
    address: 'Çankaya/Ankara',
    description: {
      tr: 'Ankara\'nın simgesi olan, dört minareli büyük cami',
      en: 'Ankara\'s landmark mosque, with four minarets',
    },
  },
  {
    id: 'mosque_kutahya_ulu',
    name: 'Kütahya Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 39.417151, longitude: 29.975734 },
    address: 'Kütahya Merkez/Kütahya',
    description: {
      tr: 'Yıldırım Bayezid\'in başlattığı, Sinan\'ın tamamladığı cami',
      en: 'Begun under Bayezid I and completed by Sinan',
    },
  },
  {
    id: 'mosque_kucuk_ayasofya',
    name: 'Küçük Ayasofya Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.002733, longitude: 28.972195 },
    address: 'Fatih/İstanbul',
    description: {
      tr: '6. yüzyıl yapısı, Sergios ve Bakhos Kilisesi\'nden çevrildi',
      en: 'A 6th-century building, converted from Sts Sergius and Bacchus',
    },
  },
  {
    id: 'mosque_kilic_ali',
    name: 'Kılıç Ali Paşa Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.026415, longitude: 28.980962 },
    address: 'Beyoğlu/İstanbul',
    description: {
      tr: 'Tophane\'de, Mimar Sinan\'ın son dönem eserlerinden',
      en: 'A late Mimar Sinan mosque at Tophane',
    },
  },
  {
    id: 'mosque_laleli',
    name: 'Laleli Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.010086, longitude: 28.95667 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'III. Mustafa\'nın yaptırdığı barok üslûplu cami',
      en: 'A baroque mosque commissioned by Mustafa III',
    },
  },
  {
    id: 'mosque_malatya_ulu',
    name: 'Malatya Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 38.420503, longitude: 38.366846 },
    address: 'Battalgazi/Malatya',
    description: {
      tr: 'Eski Malatya\'daki, çini mihraplı Selçuklu camisi',
      en: 'A Seljuk mosque with a tiled mihrab in old Malatya',
    },
  },
  {
    id: 'mosque_mardin_ulu',
    name: 'Mardin Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 37.312662, longitude: 40.739295 },
    address: 'Artuklu/Mardin',
    description: {
      tr: 'Mardin\'in taş evlerine bakan Artuklu dönemi camisi',
      en: 'An Artuqid mosque overlooking Mardin\'s stone houses',
    },
  },
  {
    id: 'mosque_mevlid_halil',
    name: 'Mevlid-i Halil Camii',
    kind: 'mosque',
    coordinates: { latitude: 37.146653, longitude: 38.786514 },
    address: 'Eyyübiye/Şanlıurfa',
    description: {
      tr: 'Hz. İbrâhim\'in doğduğuna inanılan mağaranın yanındaki cami',
      en: 'The mosque beside the cave where Abraham is believed to have been born',
    },
  },
  {
    id: 'mosque_mihrimah_edirnekapi',
    name: 'Mihrimah Sultan Camii (Edirnekapı)',
    kind: 'mosque',
    coordinates: { latitude: 41.029357, longitude: 28.935809 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Edirnekapı\'da, ışığıyla ünlü Mimar Sinan eseri',
      en: 'A Mimar Sinan mosque at Edirnekapi, famous for its light',
    },
  },
  {
    id: 'mosque_iskele',
    name: 'Mihrimah Sultan Camii (İskele)',
    kind: 'mosque',
    coordinates: { latitude: 41.026822, longitude: 29.015967 },
    address: 'Üsküdar/İstanbul',
    description: {
      tr: 'Üsküdar iskelesindeki, İskele Camii diye bilinen Sinan eseri',
      en: 'The Sinan mosque at Uskudar pier, known as the Pier Mosque',
    },
  },
  {
    id: 'mosque_muradiye_bursa',
    name: 'Muradiye Camii (Bursa)',
    kind: 'mosque',
    coordinates: { latitude: 40.191063, longitude: 29.046501 },
    address: 'Osmangazi/Bursa',
    description: {
      tr: 'II. Murad\'ın, şehzade türbeleriyle çevrili külliyesi',
      en: 'Murad II\'s complex, ringed by princes\' tombs',
    },
  },
  {
    id: 'mosque_manisa_muradiye',
    name: 'Muradiye Camii (Manisa)',
    kind: 'mosque',
    coordinates: { latitude: 38.609854, longitude: 27.428995 },
    address: 'Şehzadeler/Manisa',
    description: {
      tr: 'Mimar Sinan\'ın planını çizdiği Manisa camisi',
      en: 'The Manisa mosque planned by Mimar Sinan',
    },
  },
  {
    id: 'mosque_kastamonu_nasrullah',
    name: 'Nasrullah Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.377278, longitude: 33.775222 },
    address: 'Kastamonu Merkez/Kastamonu',
    description: {
      tr: 'Kastamonu\'nun meydanındaki, şadırvanlı cami',
      en: 'The mosque with the fountain on Kastamonu\'s main square',
    },
  },
  {
    id: 'mosque_ortakoy',
    name: 'Ortaköy Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.047287, longitude: 29.026772 },
    address: 'Beşiktaş/İstanbul',
    description: {
      tr: 'Boğaz kıyısındaki Büyük Mecidiye Camii',
      en: 'The Buyuk Mecidiye mosque on the Bosphorus shore',
    },
  },
  {
    id: 'mosque_piyale_pasa',
    name: 'Piyale Paşa Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.044567, longitude: 28.966 },
    address: 'Beyoğlu/İstanbul',
    description: {
      tr: 'Kasımpaşa\'da, altı kubbeli Mimar Sinan eseri',
      en: 'A six-domed Mimar Sinan mosque at Kasimpasa',
    },
  },
  {
    id: 'mosque_rustem_pasa',
    name: 'Rüstem Paşa Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.017665, longitude: 28.968699 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'İznik çinileriyle kaplı, Mimar Sinan eseri cami',
      en: 'A Mimar Sinan mosque sheathed in Iznik tiles',
    },
  },
  {
    id: 'mosque_adana_sabanci',
    name: 'Sabancı Merkez Camii',
    kind: 'mosque',
    coordinates: { latitude: 36.991692, longitude: 35.334071 },
    address: 'Seyhan/Adana',
    description: {
      tr: 'Seyhan kıyısındaki, altı minareli büyük cami',
      en: 'A large six-minaret mosque on the bank of the Seyhan',
    },
  },
  {
    id: 'mosque_selimiye',
    name: 'Selimiye Camii (Edirne)',
    kind: 'mosque',
    coordinates: { latitude: 41.678139, longitude: 26.559341 },
    address: 'Edirne Merkez/Edirne',
    description: {
      tr: 'Mimar Sinan\'ın "ustalık eserim" dediği cami, UNESCO listesinde',
      en: 'The mosque Sinan called his masterwork; a UNESCO site',
    },
  },
  {
    id: 'mosque_konya_selimiye',
    name: 'Selimiye Camii (Konya)',
    kind: 'mosque',
    coordinates: { latitude: 37.870397, longitude: 32.504136 },
    address: 'Karatay/Konya',
    description: {
      tr: 'Mevlânâ Dergâhı\'nın yanındaki selâtin camisi',
      en: 'The imperial mosque beside the Mevlana lodge',
    },
  },
  {
    id: 'mosque_sivas_ulu',
    name: 'Sivas Ulu Camii',
    kind: 'mosque',
    coordinates: { latitude: 39.747164, longitude: 37.017617 },
    address: 'Sivas Merkez/Sivas',
    description: {
      tr: 'Sivas\'ın en eski camisi, 12. yüzyıl',
      en: 'The oldest mosque in Sivas, 12th century',
    },
  },
  {
    id: 'mosque_manisa_sultan',
    name: 'Sultan Camii (Manisa)',
    kind: 'mosque',
    coordinates: { latitude: 38.61085, longitude: 27.42697 },
    address: 'Şehzadeler/Manisa',
    description: {
      tr: 'Mesir macununun dağıtıldığı cami',
      en: 'The mosque where the mesir paste festival is held',
    },
  },
  {
    id: 'mosque_sultanahmet',
    name: 'Sultanahmet Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.005384, longitude: 28.976853 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Sedefkâr Mehmed Ağa\'nın eseri, 1609-1617',
      en: 'Built by Sedefkar Mehmed Agha, 1609-1617',
    },
    phone: '+90 212 458 44 68',
  },
  {
    id: 'mosque_suleymaniye',
    name: 'Süleymaniye Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.016229, longitude: 28.963955 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Mimar Sinan\'ın eseri, Osmanlı\'nın en büyük camilerinden biri',
      en: 'Built by Mimar Sinan; one of the largest Ottoman mosques',
    },
    phone: '+90 212 514 56 60',
  },
  {
    id: 'mosque_taksim',
    name: 'Taksim Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.036998, longitude: 28.984025 },
    address: 'Beyoğlu/İstanbul',
    description: {
      tr: 'Taksim Meydanı\'nda, 2021\'de açılan cami',
      en: 'The mosque on Taksim Square, opened in 2021',
    },
  },
  {
    id: 'mosque_yavuz_selim',
    name: 'Yavuz Sultan Selim Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.026633, longitude: 28.951456 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Haliç\'e bakan sırtta, sade ve tek kubbeli cami',
      en: 'A plain single-domed mosque on the ridge above the Golden Horn',
    },
  },
  {
    id: 'mosque_yeni_cami',
    name: 'Yeni Cami (Eminönü)',
    kind: 'mosque',
    coordinates: { latitude: 41.016948, longitude: 28.972112 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Eminönü\'nde, Turhan Hatice Sultan\'ın tamamlattığı cami',
      en: 'The Eminonu mosque completed by Turhan Hatice Sultan',
    },
  },
  {
    id: 'mosque_yeni_valide',
    name: 'Yeni Valide Camii (Üsküdar)',
    kind: 'mosque',
    coordinates: { latitude: 41.024792, longitude: 29.015149 },
    address: 'Üsküdar/İstanbul',
    description: {
      tr: 'Üsküdar meydanında, III. Ahmed\'in annesi için yapıldı',
      en: 'On Uskudar square, built for the mother of Ahmed III',
    },
  },
  {
    id: 'mosque_yesil_cami',
    name: 'Yeşil Cami (Bursa)',
    kind: 'mosque',
    coordinates: { latitude: 40.182205, longitude: 29.074647 },
    address: 'Yıldırım/Bursa',
    description: {
      tr: 'Çelebi Sultan Mehmed\'in çini bezemeli camisi',
      en: 'Celebi Sultan Mehmed\'s tile-decorated mosque',
    },
  },
  {
    id: 'mosque_antalya_yivli',
    name: 'Yivli Minare Camii',
    kind: 'mosque',
    coordinates: { latitude: 36.886611, longitude: 30.704474 },
    address: 'Muratpaşa/Antalya',
    description: {
      tr: 'Antalya\'nın simgesi olan yivli minareli Selçuklu camisi',
      en: 'The Seljuk mosque whose fluted minaret is Antalya\'s emblem',
    },
  },
  {
    id: 'mosque_zeyrek',
    name: 'Zeyrek Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.019707, longitude: 28.957198 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Pantokrator Manastırı\'ndan çevrilen cami',
      en: 'A mosque converted from the Pantokrator monastery',
    },
  },
  {
    id: 'mosque_camlica',
    name: 'Çamlıca Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.034528, longitude: 29.070587 },
    address: 'Üsküdar/İstanbul',
    description: {
      tr: 'Çamlıca Tepesi\'ndeki, Türkiye\'nin en büyük camisi',
      en: 'Turkiye\'s largest mosque, on Camlica Hill',
    },
  },
  {
    id: 'mosque_cinili',
    name: 'Çinili Cami',
    kind: 'mosque',
    coordinates: { latitude: 41.01981, longitude: 29.029191 },
    address: 'Üsküdar/İstanbul',
    description: {
      tr: 'Kösem Sultan\'ın yaptırdığı, çinileriyle ünlü cami',
      en: 'Kosem Sultan\'s mosque, famous for its tilework',
    },
  },
  {
    id: 'mosque_uc_serefeli',
    name: 'Üç Şerefeli Cami',
    kind: 'mosque',
    coordinates: { latitude: 41.677963, longitude: 26.553523 },
    address: 'Edirne Merkez/Edirne',
    description: {
      tr: 'Dört farklı minaresiyle erken Osmanlı mimarisinin dönüm noktası',
      en: 'A turning point in early Ottoman architecture, with four distinct minarets',
    },
  },
  {
    id: 'mosque_sakirin',
    name: 'Şakirin Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.013023, longitude: 29.024282 },
    address: 'Üsküdar/İstanbul',
    description: {
      tr: 'Karacaahmet\'in yanında, çağdaş tasarımlı cami',
      en: 'A contemporary mosque beside Karacaahmet cemetery',
    },
  },
  {
    id: 'mosque_sehzade',
    name: 'Şehzade Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.013834, longitude: 28.95716 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Mimar Sinan\'ın "çıraklık eserim" dediği cami',
      en: 'The mosque Mimar Sinan called his apprentice work',
    },
  },
  {
    id: 'mosque_semsi_pasa',
    name: 'Şemsi Paşa Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.025944, longitude: 29.011352 },
    address: 'Üsküdar/İstanbul',
    description: {
      tr: 'Üsküdar sahilinde, Mimar Sinan\'ın küçük ölçekli eseri',
      en: 'Mimar Sinan\'s small waterside mosque in Uskudar',
    },
  },
];

export const HISTORIC_TOMBS: HistoricPlace[] = [
  {
    id: 'abdurrahman_gazi',
    name: 'Abdurrahman Gazi Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 39.878229, longitude: 41.312553 },
    address: 'Palandöken/Erzurum',
    description: {
      tr: 'Palandöken eteklerindeki ziyaretgâh',
      en: 'A shrine on the slopes of Palandoken',
    },
  },
  {
    id: 'afyon_mevlevihane',
    name: 'Afyon Mevlevîhânesi',
    kind: 'lodge',
    coordinates: { latitude: 38.753373, longitude: 30.533583 },
    address: 'Afyonkarahisar Merkez/Afyonkarahisar',
    description: {
      tr: 'Sultan Dîvânî\'nin makamı; Konya\'dan sonraki ikinci Mevlevî âsitânesi',
      en: 'The shrine of Sultan Divani; the second Mevlevi lodge after Konya',
    },
  },
  {
    id: 'aksemseddin',
    name: 'Akşemseddin Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.400352, longitude: 30.789003 },
    address: 'Göynük/Bolu',
    description: {
      tr: 'Fâtih\'in hocası Akşemseddin\'in türbesi',
      en: 'Tomb of Aksemseddin, spiritual guide of Mehmed II',
    },
  },
  {
    id: 'ashabi_kehf',
    name: 'Ashâb-ı Kehf Külliyesi',
    kind: 'tomb',
    coordinates: { latitude: 38.248258, longitude: 36.855368 },
    address: 'Afşin/Kahramanmaraş',
    description: {
      tr: 'Ashâb-ı Kehf\'e nisbet edilen mağara ve külliye',
      en: 'The cave and complex associated with the Companions of the Cave',
    },
  },
  {
    id: 'hudayi',
    name: 'Azîz Mahmûd Hüdâyî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.022259, longitude: 29.014271 },
    address: 'Üsküdar/İstanbul',
    description: {
      tr: 'Celvetî yolunun pîri Azîz Mahmûd Hüdâyî\'nin türbesi ve dergâhı',
      en: 'Tomb and lodge of Aziz Mahmud Hudayi, founder of the Celveti order',
    },
  },
  {
    id: 'bahariye_mevlevihane',
    name: 'Bahariye Mevlevîhânesi',
    kind: 'lodge',
    coordinates: { latitude: 41.055983, longitude: 28.939989 },
    address: 'Eyüpsultan/İstanbul',
    description: {
      tr: 'Haliç kıyısındaki Mevlevîhâne',
      en: 'A Mevlevi lodge on the shore of the Golden Horn',
    },
  },
  {
    id: 'barbaros',
    name: 'Barbaros Hayreddin Paşa Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.041923, longitude: 29.006836 },
    address: 'Beşiktaş/İstanbul',
    description: {
      tr: 'Kaptan-ı Derya Barbaros Hayreddin Paşa\'nın, Mimar Sinan eseri türbesi',
      en: 'Tomb of admiral Barbarossa Hayreddin Pasha, built by Mimar Sinan',
    },
  },
  {
    id: 'dede_korkut',
    name: 'Dede Korkut Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.197522, longitude: 40.569756 },
    address: 'Bayburt Merkez/Bayburt',
    description: {
      tr: 'Dede Korkut\'a nisbet edilen Bayburt\'taki makam',
      en: 'The shrine attributed to Dede Korkut, in Bayburt',
    },
  },
  {
    id: 'emir_sultan',
    name: 'Emîr Sultan Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.181108, longitude: 29.081038 },
    address: 'Yıldırım/Bursa',
    description: {
      tr: 'Yıldırım Bayezid\'in damadı Emîr Sultan\'ın türbesi',
      en: 'Tomb of Emir Sultan, son-in-law of Bayezid I',
    },
  },
  {
    id: 'ertugrul_gazi',
    name: 'Ertuğrul Gazi Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.025482, longitude: 30.179296 },
    address: 'Söğüt/Bilecik',
    description: {
      tr: 'Osman Gazi\'nin babası Ertuğrul Gazi\'nin Söğüt\'teki türbesi',
      en: 'Tomb of Ertugrul Gazi, father of Osman Gazi, in Sogut',
    },
  },
  {
    id: 'ibrahim_hakki',
    name: 'Erzurumlu İbrâhim Hakkı Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 37.949136, longitude: 42.009707 },
    address: 'Tillo/Siirt',
    description: {
      tr: 'Mârifetnâme müellifi Erzurumlu İbrâhim Hakkı\'nın türbesi',
      en: 'Tomb of Ibrahim Hakki of Erzurum, author of the Marifetname',
    },
  },
  {
    id: 'eyup_sultan',
    name: 'Eyüp Sultan Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.048011, longitude: 28.933746 },
    address: 'Eyüpsultan/İstanbul',
    description: {
      tr: 'Hz. Peygamber\'in sahabesi Ebû Eyyûb el-Ensârî\'nin türbesi',
      en: 'Tomb of Abu Ayyub al-Ansari, a companion of the Prophet',
    },
  },
  {
    id: 'esrefoglu',
    name: 'Eşrefoğlu Rûmî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 37.683431, longitude: 31.718623 },
    address: 'Beyşehir/Konya',
    description: {
      tr: 'Eşrefiyye yolunun pîri Eşrefoğlu Rûmî\'nin türbesi',
      en: 'Tomb of Esrefoglu Rumi, founder of the Esrefi order',
    },
  },
  {
    id: 'fatih_sultan',
    name: 'Fatih Sultan Mehmed Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.018933, longitude: 28.9505 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'İstanbul\'un fâtihi Sultan II. Mehmed\'in türbesi',
      en: 'Tomb of Sultan Mehmed II, the conqueror of Istanbul',
    },
  },
  {
    id: 'galata_mevlevihane',
    name: 'Galata Mevlevîhânesi',
    kind: 'lodge',
    coordinates: { latitude: 41.028015, longitude: 28.975116 },
    address: 'Beyoğlu/İstanbul',
    description: {
      tr: '1491\'de kurulan, İstanbul\'un ilk Mevlevîhânesi; bugün müze',
      en: 'Istanbul\'s first Mevlevi lodge, founded in 1491; now a museum',
    },
  },
  {
    id: 'gulbahar_hatun',
    name: 'Gülbahar Hatun Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.00338, longitude: 39.716398 },
    address: 'Ortahisar/Trabzon',
    description: {
      tr: 'Yavuz Sultan Selim\'in annesinin Trabzon\'daki türbesi',
      en: 'Tomb of the mother of Selim I, in Trabzon',
    },
  },
  {
    id: 'haci_bayram',
    name: 'Hacı Bayrâm-ı Velî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 39.944352, longitude: 32.857912 },
    address: 'Altındağ/Ankara',
    description: {
      tr: 'Bayrâmiyye yolunun pîri Hacı Bayrâm-ı Velî\'nin türbesi',
      en: 'Tomb of Haji Bayram Veli, founder of the Bayrami order',
    },
  },
  {
    id: 'haci_bektas',
    name: 'Hacı Bektâş-ı Velî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 38.943115, longitude: 34.562847 },
    address: 'Hacıbektaş/Nevşehir',
    description: {
      tr: 'Hacı Bektâş-ı Velî\'nin türbesi ve dergâhı',
      en: 'Tomb and lodge of Haji Bektash Veli',
    },
  },
  {
    id: 'eyyub_peygamber',
    name: 'Hz. Eyyûb Makamı',
    kind: 'tomb',
    coordinates: { latitude: 37.132407, longitude: 38.796529 },
    address: 'Eyyübiye/Şanlıurfa',
    description: {
      tr: 'Hz. Eyyûb\'a nisbet edilen makam ve sabır kuyusu',
      en: 'The shrine and well associated with the prophet Job',
    },
  },
  {
    id: 'yusa',
    name: 'Hz. Yuşa Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.162404, longitude: 29.084663 },
    address: 'Beykoz/İstanbul',
    description: {
      tr: 'Boğaz\'a hâkim Yuşa Tepesi\'ndeki makam',
      en: 'A shrine on Yusa Hill overlooking the Bosphorus',
    },
  },
  {
    id: 'hurrem',
    name: 'Hürrem Sultan Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.015668, longitude: 28.964809 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Hürrem Sultan\'ın, Mimar Sinan eseri çini bezemeli türbesi',
      en: 'Tomb of Hurrem Sultan, tiled, built by Mimar Sinan',
    },
  },
  {
    id: 'kanuni',
    name: 'Kanûnî Sultan Süleyman Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.0157, longitude: 28.964466 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Sultan Süleyman\'ın Süleymaniye haziresindeki türbesi',
      en: 'Tomb of Sultan Suleiman in the Suleymaniye cemetery',
    },
  },
  {
    id: 'karacaahmet',
    name: 'Karaca Ahmed Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.013213, longitude: 29.020059 },
    address: 'Üsküdar/İstanbul',
    description: {
      tr: 'Horasan erenlerinden Karaca Ahmed\'in türbesi',
      en: 'Tomb of Karaca Ahmed, one of the dervishes of Khorasan',
    },
  },
  {
    id: 'uftade',
    name: 'Mehmed Üftâde Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.183002, longitude: 29.057991 },
    address: 'Osmangazi/Bursa',
    description: {
      tr: 'Azîz Mahmûd Hüdâyî\'nin mürşidi Mehmed Üftâde\'nin türbesi',
      en: 'Tomb of Mehmed Uftade, spiritual master of Aziz Mahmud Hudayi',
    },
  },
  {
    id: 'merkez_efendi',
    name: 'Merkez Efendi Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.015904, longitude: 28.919932 },
    address: 'Zeytinburnu/İstanbul',
    description: {
      tr: 'Halvetî-Sünbülî şeyhi Merkez Efendi\'nin türbesi',
      en: 'Tomb of Merkez Efendi, sheikh of the Halveti-Sunbuli order',
    },
  },
  {
    id: 'mevlana',
    name: 'Mevlânâ Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 37.870962, longitude: 32.505711 },
    address: 'Karatay/Konya',
    description: {
      tr: 'Mevlânâ Celâleddîn-i Rûmî\'nin türbesi; Mevlevîliğin merkezi',
      en: 'Tomb of Mevlana Jalal ad-Din Rumi; the centre of the Mevlevi order',
    },
  },
  {
    id: 'mimar_sinan',
    name: 'Mimar Sinan Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.017237, longitude: 28.963944 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Mimar Sinan\'ın kendi yaptığı, Süleymaniye\'nin yanındaki türbesi',
      en: 'Mimar Sinan\'s own tomb, beside the Suleymaniye complex',
    },
  },
  {
    id: 'molla_fenari',
    name: 'Molla Fenârî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.177, longitude: 29.059114 },
    address: 'Osmangazi/Bursa',
    description: {
      tr: 'Osmanlı\'nın ilk şeyhülislâmı Molla Fenârî\'nin türbesi',
      en: 'Tomb of Molla Fenari, the first Ottoman chief jurist',
    },
  },
  {
    id: 'molla_gurani',
    name: 'Molla Gürânî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.011069, longitude: 28.941832 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Fâtih\'in hocası, şeyhülislâm Molla Gürânî\'nin türbesi',
      en: 'Tomb of Molla Gurani, tutor to Mehmed II and chief jurist',
    },
  },
  {
    id: 'naksidil',
    name: 'Nakşidil Sultan Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.018224, longitude: 28.95103 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Sultan II. Mahmud\'un annesi Nakşidil Sultan\'ın türbesi',
      en: 'Tomb of Naksidil Sultan, mother of Mahmud II',
    },
  },
  {
    id: 'nasreddin',
    name: 'Nasreddin Hoca Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 38.355585, longitude: 31.418302 },
    address: 'Akşehir/Konya',
    description: {
      tr: 'Nasreddin Hoca\'nın Akşehir\'deki türbesi',
      en: 'Tomb of Nasreddin Hodja in Aksehir',
    },
  },
  {
    id: 'orhan_gazi',
    name: 'Orhan Gazi Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.186771, longitude: 29.057694 },
    address: 'Osmangazi/Bursa',
    description: {
      tr: 'Orhan Gazi\'nin, babasının yanındaki türbesi',
      en: 'Tomb of Orhan Gazi, beside his father\'s',
    },
  },
  {
    id: 'osman_gazi',
    name: 'Osman Gazi Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.186775, longitude: 29.057323 },
    address: 'Osmangazi/Bursa',
    description: {
      tr: 'Osmanlı Devleti\'nin kurucusu Osman Gazi\'nin türbesi',
      en: 'Tomb of Osman Gazi, founder of the Ottoman state',
    },
  },
  {
    id: 'pertevniyal',
    name: 'Pertevniyal Valide Sultan Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.010053, longitude: 28.952862 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Sultan Abdülaziz\'in annesi Pertevniyal Valide Sultan\'ın türbesi',
      en: 'Tomb of Pertevniyal Valide Sultan, mother of Abdulaziz',
    },
  },
  {
    id: 'pir_sultan_abdal',
    name: 'Pîr Sultan Abdal Anıtı',
    kind: 'tomb',
    coordinates: { latitude: 40.000146, longitude: 36.788185 },
    address: 'Yıldızeli/Sivas',
    description: {
      tr: 'Banaz köyündeki Pîr Sultan Abdal makamı',
      en: 'The shrine of Pir Sultan Abdal in the village of Banaz',
    },
  },
  {
    id: 'konevi',
    name: 'Sadreddin Konevî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 37.869255, longitude: 32.482757 },
    address: 'Meram/Konya',
    description: {
      tr: 'İbn Arabî\'nin talebesi Sadreddin Konevî\'nin türbesi',
      en: 'Tomb of Sadr al-Din al-Qunawi, student of Ibn Arabi',
    },
  },
  {
    id: 'sari_saltuk',
    name: 'Sarı Saltuk Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.428441, longitude: 29.734101 },
    address: 'İznik/Bursa',
    description: {
      tr: 'Rumeli\'ye yürüyen Türkmen erenlerinden Sarı Saltuk\'un İznik\'teki türbesi',
      en: 'Tomb of Sari Saltuk, a dervish of the Turkmen frontier, in Iznik',
    },
  },
  {
    id: 'selami_ali',
    name: 'Selâmi Ali Efendi Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.024405, longitude: 29.023582 },
    address: 'Üsküdar/İstanbul',
    description: {
      tr: 'Celvetî şeyhi Selâmi Ali Efendi\'nin türbesi',
      en: 'Tomb of Selami Ali Efendi, a sheikh of the Celveti order',
    },
  },
  {
    id: 'burhaneddin',
    name: 'Seyyid Burhâneddin Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 38.71551, longitude: 35.496807 },
    address: 'Melikgazi/Kayseri',
    description: {
      tr: 'Mevlânâ\'nın ilk mürşidi Seyyid Burhâneddin\'in türbesi',
      en: 'Tomb of Seyyid Burhaneddin, Rumi\'s first teacher',
    },
  },
  {
    id: 'mahmud_hayrani',
    name: 'Seyyid Mahmûd Hayrânî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 38.355344, longitude: 31.40734 },
    address: 'Akşehir/Konya',
    description: {
      tr: 'Mevlânâ\'nın çağdaşı Mahmûd Hayrânî\'nin türbesi',
      en: 'Tomb of Mahmud Hayrani, a contemporary of Rumi',
    },
  },
  {
    id: 'sokollu',
    name: 'Sokollu Mehmed Paşa Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.047243, longitude: 28.934283 },
    address: 'Eyüpsultan/İstanbul',
    description: {
      tr: 'Sadrazam Sokollu Mehmed Paşa\'nın Eyüp\'teki türbesi',
      en: 'Tomb of grand vizier Sokollu Mehmed Pasha in Eyup',
    },
  },
  {
    id: 'somuncu_baba',
    name: 'Somuncu Baba Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 38.576944, longitude: 37.492081 },
    address: 'Darende/Malatya',
    description: {
      tr: 'Şeyh Hamîd-i Velî (Somuncu Baba) Hazretleri\'nin türbesi',
      en: 'Tomb of Sheikh Hamid-i Veli, known as Somuncu Baba',
    },
  },
  {
    id: 'hudavendigar',
    name: 'Sultan I. Murad Hüdâvendigâr Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.202222, longitude: 29.021099 },
    address: 'Osmangazi/Bursa',
    description: {
      tr: 'Sultan I. Murad Hüdâvendigâr\'ın türbesi',
      en: 'Tomb of Sultan Murad I',
    },
  },
  {
    id: 'mahmud2',
    name: 'Sultan II. Mahmud Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.008481, longitude: 28.972592 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Sultan II. Mahmud, Abdülaziz ve II. Abdülhamid\'in türbesi',
      en: 'Tomb of sultans Mahmud II, Abdulaziz and Abdulhamid II',
    },
  },
  {
    id: 'resad',
    name: 'Sultan Mehmed Reşad Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.047896, longitude: 28.93581 },
    address: 'Eyüpsultan/İstanbul',
    description: {
      tr: 'Sultan V. Mehmed Reşad\'ın Eyüp\'teki türbesi',
      en: 'Tomb of Sultan Mehmed V Resad in Eyup',
    },
  },
  {
    id: 'sumbul_efendi',
    name: 'Sünbül Efendi Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.003806, longitude: 28.929025 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Sünbüliyye yolunun kurucusu Sünbül Sinan Efendi\'nin türbesi',
      en: 'Tomb of Sunbul Sinan Efendi, founder of the Sunbuliyye order',
    },
  },
  {
    id: 'telli_baba',
    name: 'Telli Baba Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.175269, longitude: 29.071836 },
    address: 'Sarıyer/İstanbul',
    description: {
      tr: 'Boğaz\'ın Rumeli yakasında, Sarıyer\'deki ziyaretgâh',
      en: 'A shrine on the Rumelian shore of the Bosphorus, in Sariyer',
    },
  },
  {
    id: 'turhan_sultan',
    name: 'Turhan Hatice Sultan Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.016202, longitude: 28.971905 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Yeni Cami\'nin yanındaki valide sultan türbesi',
      en: 'The valide sultan\'s tomb beside the Yeni Cami',
    },
  },
  {
    id: 'veysel_karani',
    name: 'Veysel Karanî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 38.13142, longitude: 41.715919 },
    address: 'Baykan/Siirt',
    description: {
      tr: 'Üveys el-Karanî\'ye nisbet edilen türbe',
      en: 'The tomb attributed to Uways al-Qarani',
    },
  },
  {
    id: 'yahya_efendi',
    name: 'Yahya Efendi Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.045796, longitude: 29.017851 },
    address: 'Beşiktaş/İstanbul',
    description: {
      tr: 'Kanûnî\'nin süt kardeşi Şeyh Yahyâ Efendi\'nin türbesi ve dergâhı',
      en: 'Tomb and lodge of Sheikh Yahya Efendi, foster brother of Suleiman I',
    },
  },
  {
    id: 'yavuz_selim',
    name: 'Yavuz Sultan Selim Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.026245, longitude: 28.951634 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Sultan I. Selim\'in Haliç\'e bakan türbesi',
      en: 'Tomb of Sultan Selim I, overlooking the Golden Horn',
    },
  },
  {
    id: 'yenikapi_mevlevihane',
    name: 'Yenikapı Mevlevîhânesi',
    kind: 'lodge',
    coordinates: { latitude: 41.014154, longitude: 28.917685 },
    address: 'Zeytinburnu/İstanbul',
    description: {
      tr: 'Mevlevîliğin İstanbul\'daki âsitânelerinden; mûsikî geleneğiyle tanınır',
      en: 'One of the chief Mevlevi lodges of Istanbul, known for its music tradition',
    },
  },
  {
    id: 'yesil_turbe',
    name: 'Yeşil Türbe',
    kind: 'tomb',
    coordinates: { latitude: 40.181411, longitude: 29.074883 },
    address: 'Yıldırım/Bursa',
    description: {
      tr: 'Çelebi Sultan Mehmed\'in çinileriyle ünlü türbesi',
      en: 'The tiled tomb of Sultan Mehmed I',
    },
  },
  {
    id: 'yunus_emre',
    name: 'Yunus Emre Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 39.711215, longitude: 31.486399 },
    address: 'Mihalıççık/Eskişehir',
    description: {
      tr: 'Yunus Emre\'ye nisbet edilen türbe',
      en: 'The tomb attributed to the poet Yunus Emre',
    },
  },
  {
    id: 'yildirim_bayezid',
    name: 'Yıldırım Bayezid Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.188057, longitude: 29.082437 },
    address: 'Yıldırım/Bursa',
    description: {
      tr: 'Sultan I. Bayezid\'in Bursa\'daki türbesi',
      en: 'Tomb of Sultan Bayezid I in Bursa',
    },
  },
  {
    id: 'zeynel_abidin',
    name: 'Zeynelâbidîn Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 37.066733, longitude: 41.214257 },
    address: 'Nusaybin/Mardin',
    description: {
      tr: 'Nusaybin\'deki Zeynelâbidîn Câmii ve türbesi',
      en: 'The Zeynel Abidin mosque and tomb in Nusaybin',
    },
  },
  {
    id: 'bursevi',
    name: 'İsmâil Hakkı Bursevî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.18618, longitude: 29.065609 },
    address: 'Osmangazi/Bursa',
    description: {
      tr: 'Rûhu\'l-Beyân müfessiri İsmâil Hakkı Bursevî\'nin türbesi',
      en: 'Tomb of Ismail Hakki Bursevi, author of the Ruh al-Bayan commentary',
    },
  },
  {
    id: 'sems',
    name: 'Şems-i Tebrîzî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 37.87368, longitude: 32.497529 },
    address: 'Karatay/Konya',
    description: {
      tr: 'Mevlânâ\'nın mürşidi Şems-i Tebrîzî\'ye nisbet edilen makam',
      en: 'The shrine attributed to Shams of Tabriz, Rumi\'s spiritual master',
    },
  },
  {
    id: 'edebali',
    name: 'Şeyh Edebâlî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 40.143716, longitude: 29.988341 },
    address: 'Bilecik Merkez/Bilecik',
    description: {
      tr: 'Osman Gazi\'nin kayınpederi Şeyh Edebâlî\'nin türbesi',
      en: 'Tomb of Sheikh Edebali, father-in-law of Osman Gazi',
    },
  },
  {
    id: 'sabani_veli',
    name: 'Şeyh Şa\'bân-ı Velî Türbesi',
    kind: 'tomb',
    coordinates: { latitude: 41.37454, longitude: 33.764147 },
    address: 'Kastamonu Merkez/Kastamonu',
    description: {
      tr: 'Şa\'bâniyye yolunun pîri Şeyh Şa\'bân-ı Velî\'nin türbesi',
      en: 'Tomb of Sheikh Sabani Veli, founder of the Sabani order',
    },
  },
];
