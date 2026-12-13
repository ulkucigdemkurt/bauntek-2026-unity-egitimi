# BÖLÜM: Yapay Zekânın Bugünkü Hâli, Ajanlar, Görsel ve İşitsel Üretim

---
## Yapay Zekânın Bugünkü Hâli, Ajanlar, Görsel ve İşitsel Üretim
tür: bölüm
süre: 1

- AI, tek bir model veya araç değildir.
- Bugün model, araç, ajan ve üretim aracını birbirinden ayıracağız.
- Amaç araç ezberlemek değil, jam için doğru çalışma biçimini seçmek.

**Konuşmacı notu:**
Bu bölüm bir araç sıralaması değildir. Önce temel kavramları ayıracağız. Sonra oyun asset'i üreten araçlara kısa bakacağız.

---
## Dil modeli metinle çalışır
tür: anlatım
süre: 1

- Büyük Dil Modeli (Large Language Model, LLM), metni işler ve yeni metin üretir.
- ChatGPT ve Claude gibi araçların merkezinde bir LLM bulunur.
- Eğitim verisi, modele dil kalıpları ve alan bilgisi kazandırır.
- Araçlar, LLM'nin dosya, görsel, ses ve uygulamalarla çalışmasını sağlar.
- Şimdi bu araç bağlantısının nasıl çalıştığına bakalım.

**Terimler**
- **LLM** — metni işleyen ve üreten model.

**Konuşmacı notu:**
LLM tek başına metinle çalışır. Ürünler bunun çevresine başka modeller ve araçlar ekler. Bu yüzden sohbet ekranı, yalnız metin üretmekten fazlasını yapabilir.

---
## Model konuşur, araç çevreye dokunur
tür: terimler
süre: 1

- Tool use, modelin tanımlı bir aracı seçip çağırmasıdır.
- Araç dosya okuyabilir, arama yapabilir veya komut çalıştırabilir.
- MCP (Model Context Protocol, yapay zekâya araç bağlayan ortak protokol), AI istemcisiyle araç arasında ortak bağlantı kurar.
- MCP modeli daha akıllı yapmaz. Yapabileceği işleri artırır.
- Okuma, yazma ve silme izinlerini ayrı değerlendir.

**Terimler**
- **tool use** — modelin dışarıdaki bir işlevi seçip çağırması.
- **MCP** — AI'ı Blender veya Unity gibi bir programa bağlayan ortak köprü. AI programın araçlarını çağırır.
- **AI istemcisi** — modeli ve bağlı araçları kullandığın uygulama.

**Konuşmacı notu:**
MCP'yi ortak priz gibi anlat. Unity bağlantısının kurulumuna burada girme. O konu haritadaki yedinci adımda gelecek. Araç daha güçlü oldukça izin kontrolü daha önemli olur.

---
## Ek: Bilgisayarı kullanan ajan
tür: anlatım
süre: 1
ek: evet

- Tarayıcı ajanı sayfayı açabilir, alanları doldurabilir ve sonucu okuyabilir.
- Computer use, ekran görüntüsü üzerinden fare ve klavye kullanır.
- Application Programming Interface (API, uygulama programlama arayüzü), yazılımlar arasında tanımlı bağlantı kurar.
- API veya doğrudan araç bağlantısı genellikle daha kolay denetlenir.
- Arayüz değişince tıklama akışı bozulabilir.
- Giriş, ödeme, yayınlama ve silme adımlarında insan onayı kullan.

**Terimler**
- **computer use** — AI'ın ekran, fare ve klavye üzerinden bilgisayar kullanması.
- **API** — yazılımlar arasında tanımlı komut ve veri arayüzü.

**Konuşmacı notu:**
Bu ajanlar insan gibi tıklayabilir. Ancak niyet ve sorumluluk taşımazlar. Küçük arayüz değişiklikleri akışı bozabilir. Kritik adımları otomatik onaylama.

---
## Bugünkü harita: tek bir AI yok
tür: karşılaştırma
süre: 1

- Sohbet araçları: ChatGPT, Claude ve Gemini.
- CLI (Command Line Interface, komut satırı arayüzü): Claude Code, Codex, Antigravity CLI (agy).
- IDE: GitHub Copilot, Cursor ve Antigravity.
- Kapalı modeller hazır servis sunar. Model ağırlıkları sağlayıcıda kalır.
- Açık ağırlıklı modeller yerelde çalışabilir. Donanım ve lisans kontrolü sana kalır.

**Terimler**
- **model ailesi** — benzer yaklaşımı paylaşan model grubu.
- **açık ağırlıklı model** — eğitilmiş ağırlıkları indirilebilen model.
- **kapalı model** — ağırlıkları yayımlanmayan, genellikle servis üzerinden kullanılan model.

**Konuşmacı notu:**
Araç ile modeli aynı şey gibi anlatma. Claude, Gemini, Llama ve Mistral birer model ailesi örneğidir. Ürünler bu modelleri farklı yüzeylerde sunar. Fiyat ve kotalar değişebildiği için kesin rakam verme.

---
## Sohbet, ajan ve workflow aynı şey değildir
tür: karşılaştırma
süre: 2

| Yapı | Ne yapar? | Uygun iş |
|---|---|---|
| Sohbet botu | Yanıt ve öneri üretir | Fikir, açıklama, kısa kod |
| Ajan | Araç kullanır ve sonucu kontrol eder | Dosya, komut, değişken görev |
| Workflow | Önceden belirlenen adımları izler | Üret, kontrol et, düzelt |
| Çok ajanlı sistem | Rolleri bölüp sonuçları birleştirir | Bağımsız iş parçaları |

- Erişim arttıkça hız ve risk birlikte artar.
- Daha çok ajan, otomatik olarak daha iyi sonuç vermez.
- Son karar ve kabul testi insanda kalır.

**Terimler**
- **ajan** — hedef için araç kullanarak adım atan AI sistemi.
- **workflow** — işin sırasını ve kontrollerini belirleyen akış.
- **çok ajanlı sistem** — farklı rollerdeki ajanların ortak hedef için çalıştığı düzen.

**Konuşmacı notu:**
Farkı önce erişim üzerinden anlat. Sohbet botu önerir, ajan izin verilirse uygular. Workflow yolu belli işler için uygundur. Çok ajanlı sistemi sonraki bölümde çalışma düzeni üzerinden göreceğiz.

---
## Görsel ve 3D üretim: hızlı taslak, insan kontrolü
tür: karşılaştırma
süre: 1

| İhtiyaç | Araç örnekleri |
|---|---|
| Genel görsel | ChatGPT ve Codex içindeki GPT (Generative Pre-trained Transformer, üretken ön eğitimli dönüştürücü) Image, Gemini görsel, Midjourney, Firefly, FLUX |
| 2D asset | Sprite-AI, PixelLab, Scenario, Aseprite |
| 3D model | Meshy, Tripo, Rodin |
| Materyal ve hareket | Substance 3D Sampler, Rokoko Vision, DeepMotion |

- Sprite, tile ve 3D modelleri oyun içinde test et. Gerekirse elle temizle.
- Jam kuralını ve kullanım hakkını teslimden önce kontrol et.

**Terimler**
- **asset** — oyunda kullanılan görsel, ses, model veya animasyon dosyası.
- **sprite** — çoğunlukla 2D oyunda kullanılan görsel parçası.
- **tile** — 2D harita kurarken tekrar kullanılan küçük görsel.

**Konuşmacı notu:**
Araçları kısa örnekler olarak göster. Genel görsel üretimi konsept için hızlıdır. Temiz sprite ve 3D model ek çalışma isteyebilir. Güzel önizlemeyi bitmiş asset sayma.

---
## Ses ve video: kısa üret, oyunda kontrol et
tür: karşılaştırma
süre: 1

| İhtiyaç | Araç örnekleri | Jam kullanımı |
|---|---|---|
| Seslendirme | ElevenLabs | Geçici veya izinli karakter sesi |
| Müzik | Suno, Udio | Tema ve arka plan denemesi |
| Ses efekti | ElevenLabs, Phaser SFX (Sound Effects, ses efektleri) Generator | Arayüz ve kısa efekt |
| Video | Kling, Veo, Runway, Wan | Fragman ve tanıtım varyantı |

- Ses klonlamak için ses sahibinin açık iznini al.
- Dosyayı indirmek, kullanım hakkını aldığın anlamına gelmez.
- Sonraki bölümde bu araçları bir çalışma sistemine bağlayacağız.

**Terimler**
- **ses klonlama** — bir kişinin ses özelliklerini taklit eden sentetik ses üretimi.
- **fragman** — oyunu kısa görüntülerle tanıtan video.

**Konuşmacı notu:**
Bu bölümü ürün turuna dönüştürme. Ses ve videoyu kısa örneklerle geç. AI olmayan hazır paketler bazen daha hızlıdır. Kullanım hakkını ve jam kurallarını mutlaka kontrol et.

---
## Ek: AI asset'ini oyuna koymadan önce
tür: kontrol-listesi
süre: 1
ek: evet

- Jam kurallarında AI kullanımına izin verildiğini doğrula.
- Ücretsiz planın ticari kullanım hakkını kontrol et.
- Gerekli atıf ve beyan metnini kaydet.
- Sprite'ı gerçek oyun boyutunda kontrol et.
- 3D modelin topoloji, rig ve materyalini incele.
- Ses klonunda ses sahibinin açık iznini al.

**Konuşmacı notu:**
Ücretsiz indirme, serbest kullanım anlamına gelmez. Koşullar araç ve plana göre değişir. Asset'i yalnız önizlemede değerlendirme. Son kararı oyun içinde ver.

# SÖZLÜK

- **açık ağırlıklı model** — eğitilmiş ağırlıkları indirilebilen model.
- **ajan** — bir hedef için araç kullanarak adım atan AI sistemi.
- **AI istemcisi** — modeli ve bağlı araçları kullandığın uygulama.
- **asset** — oyunda kullanılan görsel, ses, model veya animasyon dosyası.
- **CLI** — komut yazarak kullanılan arayüz.
- **GPT** — görsel ve metin üretiminde kullanılan model ailesi.
- **IDE** — kod yazma ve geliştirme araçlarını birleştiren ortam.
- **kapalı model** — ağırlıkları yayımlanmayan ve servis üzerinden sunulan model.
- **LLM** — metni işleyen ve üreten model.
- **MCP** — AI'ı Blender veya Unity gibi bir programa bağlayan ortak köprü. AI programın araçlarını çağırır.
- **computer use** — AI'ın ekran, fare ve klavye üzerinden bilgisayar kullanması.
- **çok ajanlı sistem** — farklı rollerdeki ajanların ortak hedef için çalıştığı düzen.
- **tile** — 2D harita kurarken tekrar kullanılan küçük görsel.
- **ses klonlama** — bir kişinin ses özelliklerini taklit eden sentetik ses üretimi.
- **fragman** — oyunu kısa görüntülerle tanıtan video.
- **model ailesi** — ortak yaklaşımı paylaşan modeller grubu.
- **tool use** — modelin tanımlı bir dış aracı çağırması.
- **workflow** — işin adımlarını ve kontrollerini belirleyen akış.
