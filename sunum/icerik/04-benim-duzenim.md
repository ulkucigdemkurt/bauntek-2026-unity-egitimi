# BÖLÜM: Emircan'ın Araçları ve Çalışma Düzeni

---
## Emircan'ın Araçları ve Çalışma Düzeni
tür: bölüm
süre: 1

- Amaç daha çok araç kullanmak değil, işi güvenli biçimde bitirmektir.
- AI araştırır, üretir ve kontrol eder.
- İnsan kapsamı belirler, sonucu sınar ve son kararı verir.
- Aynı düzen küçük bir jam ekibinde daha sade kurulabilir.

**Konuşmacı notu:**
Bu bölüm kişisel bir çalışma düzenini gösteriyor. Her aracı kurmanız gerekmiyor. Jam için küçük bir sürüm yeterli. Oyun yapmak ana hedefimiz olarak kalıyor.

---
## Araç kutum
tür: terimler
süre: 2

- Claude Code uzun işleri böler ve akışı yönetir.
- Codex uygulama, görsel inceleme ve ikinci görüş sağlar.
- Masaüstü wrapper; sohbeti, dosyaları, terminali ve agent'ları birleştirir.
- Skill tekrar eden işi paketler. Hook kritik kuralı otomatik kontrol eder.
- MCP, Blender gibi araçlarla tanımlı işlemler kurar.
- Araçlar önerir ve uygular. Yetki ile son onay insanda kalır.

**Terimler**
- **agent** — hedef için araç kullanıp sonuç üreten yapay zekâ çalışanı.
- **wrapper** — farklı geliştirme araçlarını tek masaüstü akışında birleştiren uygulama.
- **skill** — tekrar eden görev için paketlenmiş talimat ve kaynak kümesi.
- **hook** — belirli bir olayda otomatik çalışan kontrol.

**Konuşmacı notu:**
Bu bir ürün listesi değil. Araçlar aynı çalışma ilkesini destekliyor. Terminal ve editörle de başlanabilir. Her yeni araç bakım ve izin yükü getirir.

---
## Bir iş ekipte nasıl ilerler?
tür: etkileşim
süre: 3

- İnsan hedefi ve “bitti” tanımını yazar.
- Orkestratör işi uygun role verir.
- Araştırmacı kanıt toplar. Uygulayıcı değişikliği yapar.
- Ayrı bir doğrulayıcı sonucu sınar.
- Kalıcı ders hafızaya, geçici durum görev notuna gider.

**Etkileşim:** Soldan sağa kutular: “İnsan: hedef ve karar” → “Orkestratör: böl ve dağıt” → “Keşifçi / Araştırmacı” → “Uygulayıcı” → “Doğrulayıcı / Eleştirmen” → “İnsan: son test”. Altta “Görev notu” ve “Kalıcı hafıza” kutuları olsun. “İleri” düğmesine her basışta parlak bir iş kartı bir sonraki kutuya geçsin. “Geri gönder” düğmesi kartı uygulayıcıya döndürsün. Ok etiketleri sırasıyla “brief”, “kısa rapor”, “kanıt”, “onay / red” olsun.

**Konuşmacı notu:**
İlk tıklamada yalnız hedefi göster. Sonra araştırma ile uygulamayı ayır. Kontrolü farklı bir agent yapsın. İnsan akışın sonunda kararı verir.

---
## Ek: Orkestrasyonun dürüst bilançosu
tür: karşılaştırma
süre: 1
ek: evet

- Ayrı roller kör noktaları azaltabilir.
- Paralel işler ana bağlamı küçük tutabilir.
- Her agent yeni koordinasyon ve token maliyeti getirir.
- Küçük işte tek agent daha hızlıdır.
- İnsan hedefi, yetkiyi ve son kararı elinde tutar.

**Konuşmacı notu:**
Çok agent her iş için doğru değildir. Bağımsız işler varsa yarar sağlar. Aynı dosyaya yazan roller çakışabilir. Küçük işi bölmek maliyeti artırır.

---
## Ek: Ne zaman ekip kurma?
tür: kontrol-listesi
süre: 1
ek: evet

- Tek satırlık düzeltmeyi bölme.
- Sonucu yalnız insan gözüyle anlayacağın işi tamamen devretme.
- İki rol aynı dosyaya yazacaksa paralel çalıştırma.
- Brief hazırlamak işten uzunsa tek agent kullan.
- Belirsizlik yüksekse önce hedefi netleştir.

**Konuşmacı notu:**
Ekip kurmak bir amaç değildir. İş doğal parçalara ayrılmıyorsa koordinasyon yük olur. Görsel sonuçlarda insan testi gerekir. Jam sırasında en sade düzeni seçin.

---
## Bu işi hangi seviyeye verirsin?
tür: etkileşim
süre: 3

| Seviye | Uygun işler |
|---|---|
| Hafif | Dosya bulma, komut çalıştırma, Git işi |
| Orta | Tarifi belli uygulama, olgu toplama, birim testi |
| Ağır | Bilinmeyen hata, tasarım, görsel ve zamanlama işi |

- Çıktı uzunluğu değil, gereken akıl yürütme seviyeyi belirler.
- Model ve effort seçimi kota ile token maliyetini birlikte etkiler.

**Etkileşim:** Ortada sırayla iş kartları göster: “Bir dosyanın yerini bul”, “Kararlaştırılmış ayar ekranını uygula”, “İlk düzeltmesi tutmayan animasyon hatasını teşhis et”, “Bir shader denklemi tasarla”. Altta “Hafif”, “Orta”, “Ağır” düğmeleri olsun. Seçimden sonra “Uygun seçim” ya da “Bir daha düşün” etiketi ve tek cümle gerekçe açılsın.

**Terimler**
- **effort** — modelin yanıt öncesi akıl yürütmeye ayırdığı kapasite ayarı.
- **token** — modelin metni işlerken kullandığı küçük metin birimi.
- **shader** — GPU (Graphics Processing Unit, grafik işlem birimi) üzerinde çalışan görüntü programı.

**Konuşmacı notu:**
Önce öğrencilerin seçim yapmasını iste. Küçük çıktı her zaman kolay değildir. Tarifli büyük işler orta seviyede kalabilir. Maliyeti tahmin etmek yerine ölçmek gerekir.

---
## Ek: Kota ve token ekonomisi
tür: anlatım
süre: 1
ek: evet

- Her adım mevcut bağlamı yeniden işler.
- Uzun okuma ve log incelemesini ayrı agent yapabilir.
- Ana sohbete uzun çıktı yerine kısa kanıt raporu gelir.
- Model ile effort maliyetini ayrı izle.
- Gerekçesiz ağır seçimi hook ile durdur.
- Küçük işi fazla role bölme.

**Konuşmacı notu:**
Amaç en ucuz modeli seçmek değildir. İşe uygun seviyeyi seçmek gerekir. Kota sorununun kaynağını kayıtlarla ölçün. Yazılı kuralı kritik yerde mekanik kontrole çevirin.

---
## Hafıza ve kalite aynı akışta
tür: karşılaştırma
süre: 2

| Kayıt | Ne tutar? |
|---|---|
| Proje haritası | Önemli bilginin hangi dosyada olduğunu |
| Kütüphane | Başka projelerde de geçerli karar ve kanıtı |
| Görev notu | Hedefi, kararları ve sıradaki adımı |

- İşi yapan agent ucuz testleri koşar.
- Ayrı doğrulayıcı, “bitti” iddiasını kanıtla sınar.
- Görsel his ve cihaz testi insanda kalır.

**Terimler**
- **proje haritası** — önemli bilginin yerini gösteren kısa dosya dizini.
- **kütüphane** — projeden bağımsız, kanıtlı ve tek konulu bilgi kayıtları.

**Konuşmacı notu:**
Harita “nerede?” sorusunu cevaplar. Kütüphane “nasıl yapmalıyız?” sorusuna yardım eder. Görev notu yalnız mevcut işi taşır. Aynı agent kendi işini tek başına onaylamaz.

---
## Ek: Dört hafıza katmanı
tür: karşılaştırma
süre: 1
ek: evet

| Katman | Tuttuğu bilgi |
|---|---|
| Proje haritası | Dosya ve yol bilgisi |
| Kütüphane | Projeden bağımsız karar ve kanıt |
| Proje hafızası | Projeye özgü kısa ders |
| Görev notu | Güncel hedef, karar ve sıradaki adım |

- İş bitince geçici not kapanır. Kalıcı ders doğru katmana taşınır.

**Konuşmacı notu:**
Her bilgiyi aynı yere yazmayın. Yol bilgisi proje değişince eskiyebilir. Genel ders başka projede de kullanılabilir. Görev notu yalnız açık işi taşır.

---
## Otomasyon sınırlarla çalışır
tür: anlatım
süre: 2

- AI uzun bir işi tek başına yapabilir. Ama yalnız önceden yazdığın kuralların içinde kalır.
- İşi küçük adımlarla kaydeder. Kötü adımı geri almak kolay olur.
- Projenin ana sürümüne, sen onaylamadan hiçbir şey girmez.
- Önemli bir kuralı bozmaya çalışırsa otomatik kontrol onu durdurur.
- Aynı yerde tekrar tekrar takılırsa durur ve bunu açıkça söyler.
- Blender'a bağlanınca sahneyi okur, basit işlemler yapar. Ölçüyü, model yapısını, lisansı ve görünüşü yine sen kontrol edersin.

**Terimler**
- **commit** — işin o anki halini Git'e kaydetmek. İstersen sonra o noktaya dönersin.
- **hook** — belirli bir olayda kendiliğinden çalışan kontrol. Kural bozulursa işi durdurur.
- **MCP** — AI'ı Blender gibi bir programa bağlayan köprü. AI sahneyi okur, komut gönderir.

**Konuşmacı notu:**
Otonom çalışma sınırsız yetki değildir. Otomasyon geri alınabilir adımlarla ilerler. Blender bağlantısı üretimi hızlandırabilir. Son görsel karar yine insandadır.

---
## AI ile araştırma: kaynak, tarih, yeniden kontrol
tür: kontrol-listesi
süre: 2

- Ne sorduğunu ve hangi sürümü kullandığını yaz. Örnek: "Unity 6'da şunu nasıl yaparım?" AI eski sürümü anlatabilir.
- Resmi kaynağa güven: dokümantasyon, değişiklik listesi. Önemli bir bilgiyi ikinci bir kaynakla da kontrol et.
- Önemli her bilginin nereden ve ne zaman alındığını not et.
- Kontrol ettiklerinle tahminleri ayır. Hâlâ bilmediklerini de yaz.
- Büyük bir karardan önce başka biri ya da yeni bir AI oturumu baştan baksın. İlk cevabı görmemiş olsun.
- Öğrendiğini bir not dosyasına yaz. Dosyaların proje içinde nerede durduğunu da not et.

**Terimler**
- **resmi kaynak** — aracı yapanların kendi yazdığı doküman, kod ya da değişiklik listesi.
- **bağımsız kontrol** — ilk cevabı görmeyen birinin aynı soruyu baştan incelemesi.

**Konuşmacı notu:**
Araştırmacının işi emin görünmek değildir. Kaynak taşımak ve boşluğu göstermek daha değerlidir. Dış araçlar hızla değişebilir. Önemli kararları zaman geçince yeniden kontrol ederiz.

---
## Ek: Verdiğin kararı sonra yeniden kontrol etmek
tür: anlatım
süre: 1
ek: evet

- Örnek: jam oyunun için bir fizik kütüphanesi seçtin. Seçimi yazıya dök.
- Nota tarihi yaz. Neden seçtiğini ve hangi resmi kaynağa baktığını yaz.
- Elediğin kütüphaneleri ve neden elediğini de yaz.
- Aylar sonra aynı soruyu bağımsız kontrole ver: başka biri ya da yeni bir AI oturumu. Eski notunu görmesin.
- İki cevabı yan yana koy. Aynıysa karar sağlam. Farklıysa nedenini bul.
- Kütüphanenin sürümü, lisansı veya kullanım şartları değiştiyse kararı baştan kontrol et.

**Konuşmacı notu:**
Dış araçlar ve şartlar değişebilir. Eski kararı göstermek araştırmacıyı ona bağlayabilir. Bağımsız inceleme bu etkiyi azaltır. Son kararı yine insan verir.

---
## Bu sunum nasıl yapıldı?
tür: vaka
süre: 2

- Önce Emircan işi tanımladı. Sunum game jam dersindeki öğrenciler için hazırlanacaktı. Neyin içeride, neyin dışarıda kalacağını o belirledi. Kendi notlarını, araçlarını ve ekran görüntülerini başlangıç malzemesi olarak verdi.
- Claude bu tanıma göre işi böldü. Dört araştırma agent'ı bağımsız konuları inceledi.
- Araştırmacılar bulgularını kaynaklarıyla ayrı dosyalara yazdı.
- Codex Türkçe metni hazırladı. Claude üretim akışını yönetti.
- Büyük yazım işi doğal bölümlere ayrıldı ve paralel yürütüldü.
- Kişisel bilgiler, hesap adları ve klasör yolları sunuma alınmadı.
- Sahne görüntüsü ve projeksiyon okunurluğu insan tarafından kontrol edildi.

**Konuşmacı notu:**
Bu sunum anlattığı yöntemi kendi üretiminde kullandı. Bağımsız araştırmalar ana bağlamı küçük tuttu. Teknoloji değişikliği agent'a bırakılmadı. Son test ve kapsam kararı insanda kaldı.

---
## Jam için minimum düzen
tür: kontrol-listesi
süre: 2

- Üç rolle başla. Araştırmacı bilgi toplar. Uygulayıcı işi yapar. Doğrulayıcı sonucu kontrol eder.
- Tek bir dosyaya şunları yaz: işin amacı, dokunulmayacak yerler, “bitti” demek için gerekenler.
- AI'a yalnız o işle ilgili dosyayı ver. Bütün projeyi yükleme.
- İşi yapan, işi kontrol etmesin. “Bitti” sözüne değil, kanıta bak: test sonucu ya da ekran görüntüsü.
- En kritik tek kural için hook kur. Örnek: AI sahne dosyasını elle değiştiremesin.
- AI hızlı testleri çalıştırsın. Oyunu sen oyna, son kararı sen ver.

**Terimler**
- **doğrulayıcı** — işi yapmamış olan, sonucu baştan kontrol eden rol. AI ya da insan olabilir.

**Konuşmacı notu:**
Jam öncesinde büyük bir sistem kurmayın. Üç rol ve net görev notu yeterli. En değerli başlangıç açık bir “bitti” tanımıdır. Oynanış ve görsel kaliteyi insan sınar.

# SÖZLÜK

- **agent** — hedef için araç kullanıp sonuç üreten yapay zekâ çalışanı.
- **bağımsız kontrol** — ilk cevabı görmeyen birinin aynı soruyu baştan incelemesi.
- **effort** — modelin yanıt öncesi akıl yürütmeye ayırdığı kapasite ayarı.
- **hook** — belirli bir olayda kendiliğinden çalışan kontrol. Kural bozulursa işi durdurur.
- **kütüphane** — projeden bağımsız, kanıtlı ve tek konulu bilgi kayıtları.
- **proje haritası** — önemli bilginin yerini gösteren kısa dosya dizini.
- **resmi kaynak** — aracı yapanların kendi yazdığı doküman, kod ya da değişiklik listesi.
- **skill** — tekrar eden görev için paketlenmiş talimat ve kaynak kümesi.
- **token** — modelin metni işlerken kullandığı küçük metin birimi.
- **wrapper** — farklı geliştirme araçlarını tek masaüstü akışında birleştiren uygulama.
