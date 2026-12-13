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
    id: 'mosque_sultanahmet',
    name: 'Sultanahmet Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.0055, longitude: 28.9769 },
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
    coordinates: { latitude: 41.0166, longitude: 28.9644 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Mimar Sinan\'ın eseri, Osmanlı\'nın en büyük camilerinden biri',
      en: 'Built by Mimar Sinan; one of the largest Ottoman mosques',
    },
    phone: '+90 212 514 56 60',
  },
  {
    id: 'mosque_fatih',
    name: 'Fatih Camii',
    kind: 'mosque',
    coordinates: { latitude: 41.0196, longitude: 28.9497 },
    address: 'Fatih/İstanbul',
    description: {
      tr: 'Fatih Sultan Mehmed tarafından yaptırılan cami',
      en: 'The mosque commissioned by Sultan Mehmed the Conqueror',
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
