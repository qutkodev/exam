import { Question } from '../types';

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 1,
    text: '"180.000 TL" veya "yüzde 4,2" gibi tek başına bir anlam taşımayan sayısal setler hangi kavrama örnek olarak verilebilir?',
    options: [
      { id: 'A', text: 'Veri' },
      { id: 'B', text: 'Bilgi' },
      { id: 'C', text: 'Öz bilgi (Malumat)' },
      { id: 'D', text: 'Hikmet' },
    ],
    correctOptionId: 'A',
  },
  {
    id: 2,
    text: 'Bir bankacılık sisteminde, göndericinin bir mesajı gönderdiğini ve alıcının bu mesajı aldığını reddedememesini sağlayan ve genellikle dijital imza ile desteklenen bilgi güvenliği ilkesi hangisidir?',
    options: [
      { id: 'A', text: 'Bütünlük' },
      { id: 'B', text: 'İnkar edilemezlik' },
      { id: 'C', text: 'Kullanılabilirlik' },
      { id: 'D', text: 'Gizlilik' },
    ],
    correctOptionId: 'B',
  },
  {
    id: 3,
    text: 'ICS-CERT raporuna göre, politik motivasyonla hareket eden, genellikle propaganda yapmayı amaçlayan ve orta seviyeli bir tehdit olarak kabul edilen saldırgan profili aşağıdakilerden hangisidir?',
    options: [
      { id: 'A', text: 'Yabancı Devletler' },
      { id: 'B', text: 'Casuslar ve organize suç örgütleri' },
      { id: 'C', text: 'Hacktivistler' },
      { id: 'D', text: 'Teröristler' },
    ],
    correctOptionId: 'C',
  },
  {
    id: 4,
    text: 'Kritik altyapıların korunması konusunda diğer ülkelerden farklı olarak, tüm kritik altyapıların Bilgi İletişim Teknolojilerine (BİT) bağımlı olması sebebiyle özellikle telekomünikasyon altyapılarının korunmasına odaklanan ülke hangisidir?',
    options: [
      { id: 'A', text: 'Avrupa Birliği' },
      { id: 'B', text: 'ABD' },
      { id: 'C', text: 'Avustralya' },
      { id: 'D', text: 'Japonya' },
    ],
    correctOptionId: 'D',
  },
  {
    id: 5,
    text: 'SCADA sistemlerinin gelişiminde, LAN (Yerel Alan Ağı) üzerinden çoklu istasyonlar arasında bilginin gerçek zamanlı olarak paylaşıldığı nesil hangisidir?',
    options: [
      { id: 'A', text: 'Üçüncü nesil, ağ tabanlı' },
      { id: 'B', text: 'Dördüncü nesil, IoT tabanlı' },
      { id: 'C', text: 'İkinci nesil, dağıtık' },
      { id: 'D', text: 'Birinci nesil, monolitik' },
    ],
    correctOptionId: 'C',
  },
  {
    id: 6,
    text: 'Saldırganın kontrolü altındaki, spam e-posta göndermek veya DDoS saldırılarına katılmak için kullanılan ve "köle bilgisayar" (zombi) olarak adlandırılan internete bağlı cihazların oluşturduğu büyük ağlara ne ad verilir?',
    options: [
      { id: 'A', text: 'Ransomware (Fidye Yazılımı)' },
      { id: 'B', text: 'Rootkit (Kök Kullanıcı Takımı)' },
      { id: 'C', text: 'Botnet' },
      { id: 'D', text: 'Phishing Ağı' },
    ],
    correctOptionId: 'C',
  },
  {
    id: 7,
    text: "Türk Ceza Kanunu'na göre, bir bilişim sistemindeki verileri bozan, yok eden, değiştiren veya erişilmez kılan bir kişiye verilecek cezai yaptırımlar hangi madde kapsamında düzenlenmiştir?",
    options: [
      { id: 'A', text: 'Madde 124 (Haberleşmenin Engellenmesi)' },
      { id: 'B', text: 'Madde 244 (Sistemi engelleme, bozma, verileri yok etme veya değiştirme)' },
      { id: 'C', text: 'Madde 245/A (Yasak cihaz veya programlar)' },
      { id: 'D', text: 'Madde 142 (Nitelikli hırsızlık)' },
    ],
    correctOptionId: 'B',
  },
  {
    id: 8,
    text: 'Bir şirketin siber saldırıya uğraması sonucu müşteri bilgilerinin çalındığının duyulması, şirketin yıllarca oluşturduğu güvenilirliğin sarsılmasına ve müşteri kaybı yaşamasına neden olur. Metne göre bu durum hangi tür zarara örnektir?',
    options: [
      { id: 'A', text: 'Bilgi Kaybı' },
      { id: 'B', text: 'İtibar Kaybı' },
      { id: 'C', text: 'Sistem Kaybı' },
      { id: 'D', text: 'İş ve Zaman Kaybı' },
    ],
    correctOptionId: 'B',
  },
  {
    id: 9,
    text: "Basit ve güçlü yapısı sayesinde endüstride en çok kullanılan, PLC'ler arası seri haberleşme için MODICON firması tarafından geliştirilen ve açık bir protokol olan haberleşme protokolü hangisidir?",
    options: [
      { id: 'A', text: 'Modbus' },
      { id: 'B', text: 'Fieldbus' },
      { id: 'C', text: 'DNP3' },
      { id: 'D', text: 'Profinet' },
    ],
    correctOptionId: 'A',
  },
  {
    id: 10,
    text: 'Bir ağ üzerinde, iki taraf arasındaki iletişimi gizlice dinleyerek veya değiştirerek, kurban bilgisayar ile diğer ağ cihazları arasına giren ve şifrelenmemiş verileri ele geçiren saldırı türü hangisidir?',
    options: [
      { id: 'A', text: 'Yemleme (Phishing)' },
      { id: 'B', text: 'Truva Atı (Trojan)' },
      { id: 'C', text: 'Hizmet Dışı Bırakma (DoS)' },
      { id: 'D', text: 'Ortadaki Adam Saldırısı (Man-in-the-Middle)' },
    ],
    correctOptionId: 'D',
  },
  {
    id: 11,
    text: 'Bilgi hiyerarşisinde, tecrübe etme veya öğrenme yoluyla elde edilen, bir şeyin "ne olduğunu, niçin olduğunu, nasıl olduğunu ve kim olduğunu" bilmeyi kapsayan ve "malumat" olarak da adlandırılan kavram hangisidir?',
    options: [
      { id: 'A', text: 'Bilgi' },
      { id: 'B', text: 'Veri' },
      { id: 'C', text: 'Öz bilgi' },
      { id: 'D', text: 'Hikmet' },
    ],
    correctOptionId: 'C',
  },
  {
    id: 12,
    text: 'Bilginin yetkisiz kişilerce değiştirilmesi, silinmesi veya herhangi bir şekilde tahrip edilmesi tehditlerine karşı içeriğinin doğruluğunun ve tamlığının korunması hangi temel bilgi güvenliği ilkesidir?',
    options: [
      { id: 'A', text: 'Doğruluk' },
      { id: 'B', text: 'Gizlilik' },
      { id: 'C', text: 'Kullanılabilirlik' },
      { id: 'D', text: 'Bütünlük' },
    ],
    correctOptionId: 'D',
  },
  {
    id: 13,
    text: 'Kullanıcıların sistemine sızdıktan sonra dosyaları şifreleyen veya sistemi kilitleyen ve erişimi geri vermek için genellikle kripto para cinsinden ödeme talep eden zararlı yazılım türü hangisidir?',
    options: [
      { id: 'A', text: 'Casus Yazılım (Spyware)' },
      { id: 'B', text: 'Solucan (Worm)' },
      { id: 'C', text: 'Reklam Yazılımı (Adware)' },
      { id: 'D', text: 'Fidye Yazılımı (Ransomware)' },
    ],
    correctOptionId: 'D',
  },
  {
    id: 14,
    text: 'Dağıtık Hizmet Dışı Bırakma (DDoS) saldırılarının temel amacı aşağıdakilerden hangisidir?',
    options: [
      { id: 'A', text: 'Sisteme sızarak uzun süre fark edilmeden kalıcı olarak çalışmak.' },
      { id: 'B', text: 'Sistemdeki gizli verileri çalmak veya değiştirmek.' },
      { id: 'C', text: 'Hedeflenen bir servise erişimi engellemek veya sistemi çalışamaz hale getirmek.' },
      { id: 'D', text: 'Kullanıcıları kandırarak kişisel bilgilerini ele geçirmek.' },
    ],
    correctOptionId: 'C',
  },
  {
    id: 15,
    text: 'İkinci nesil (dağıtık) SCADA sistemlerinin birinci nesilden (monolitik) temel farkı nedir?',
    options: [
      { id: 'A', text: 'Ağ yapısı ve yedeklemenin mevcut olmaması.' },
      { id: 'B', text: 'LAN üzerinden çoklu istasyonlar arasında gerçek zamanlı bilgi paylaşımı.' },
      { id: 'C', text: 'Özel protokoller yerine çoğunlukla açık sistem protokolleri kullanılması.' },
      { id: 'D', text: 'İnternet ve kurumsal ağlarla bağlantı kuramaması.' },
    ],
    correctOptionId: 'B',
  },
  {
    id: 16,
    text: "Türkiye'de kişisel verilerin işlenmesinde özel hayatın gizliliğini korumayı amaçlayan temel kanun hangisidir?",
    options: [
      { id: 'A', text: '5651 Sayılı Kanun' },
      { id: 'B', text: '5237 Sayılı Türk Ceza Kanunu' },
      { id: 'C', text: '6698 Sayılı Kişisel Verilerin Korunması Kanunu' },
      { id: 'D', text: 'Elektronik Haberleşme Güvenliği Yönetmeliği' },
    ],
    correctOptionId: 'C',
  },
];