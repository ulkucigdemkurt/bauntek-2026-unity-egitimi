# BÖLÜM: Unity MCP / Unity CLI ile AI Destekli Geliştirme

---
## Unity MCP / Unity CLI ile AI Destekli Geliştirme
tür: bölüm
süre: 1

- Unity'deki işleri AI'a tarif etmeyi öğreneceğiz.
- CLI ve MCP, aynı hedefe giden iki farklı çalışma yoludur.

**Konuşmacı notu:**
Bu bölümün amacı komut ezberletmek değildir. Öğrenci, AI'a hangi aracı ne zaman kullandıracağını bilsin. Oyun fikri ve son kontrol yine insanda kalır.

---
## CLI ve MCP: iki farklı yol
tür: terimler
süre: 2

- **CLI:** Unity'yi Editör'ü açmadan komutla çalıştırır. Proje oluşturur, testleri ve build'i çalıştırır.
- **MCP:** AI'ı açık Unity Editörü'ne bağlar. Console'u okur, obje ve script üzerinde çalışır.
- Fark: CLI işleri Editör dışından yürütür; MCP açık Editör'deki araçları AI'a verir.

**Terimler**
- **CLI** — Unity'yi yazılı komutlarla çalıştırdığın arayüz.
- **MCP** — AI'ın Unity araçlarını çağırmasını sağlayan ortak bağlantı yöntemi.
- **Console** — Unity'nin hata, uyarı ve bilgi mesajlarını gösteren pencere.

**Konuşmacı notu:**
CLI'ı otomatik çalışan bir kontrol masası gibi düşün. MCP ise AI ile açık Editör arasında bağlantı kurar. İkisi de AI'ın Unity üzerinde iş yapmasını sağlar. Seçim, işin açık Editör gerektirip gerektirmediğine bağlıdır.

---
## Unity CLI'ı kur
tür: kod
süre: 2

```powershell
winget install Unity.CLI
unity --version
unity doctor
```

- Windows 10 21H1 ve üstünü kullan.
- Pipeline paketi için Unity 6.0 LTS ve üstünü kullan. Bu paket, AI'ın açık Editör'ü kontrol etmesini sağlar.
- CLI ücretsizdir.

**Terimler**
- **winget** — CLI kurulum komutunda kullandığın Windows paket yöneticisi.

**Konuşmacı notu:**
Kurulumdan sonra sürümü kontrol et. Bu makinede `unity --version` çıktısı `1.3.0`. Ardından `unity doctor` çalıştır.

---
## AI'a nasıl kullandırırsın?
tür: anlatım
süre: 2

- Komutu ezberlemek yerine işi, sınırı ve beklenen sonucu tarif et.
- Bu sunumun demo projesini bir AI ajanı URP (Universal Render Pipeline, evrensel görüntü oluşturma hattı) şablonundan oluşturdu.
- Ajan sahneleri kodla üretti. DOTween'i kurdu. Testleri ve Windows/Web build'lerini kontrol etti.
- Demo ekran görüntülerini projenin bir kopyasında komut satırından çekti.
- İnsan yalnız istedi ve sonucu kontrol etti.
- **Not:** CLI'ı AI olmadan, elle de kullanabilirsin.

**Konuşmacı notu:**
Bu örnekte Editör elle açılmadı. Ajan, Unity'yi komut satırından çalıştırdı. İnsan teknik adımları tek tek yazmadı. İstenen sonucu tarif etti ve çıktıyı kontrol etti.

---
## MCP seçenekleri: resmi ve topluluk
tür: karşılaştırma
süre: 2

| Ölçüt | Resmi CLI yolu | CoplayDev MCP for Unity |
|---|---|---|
| Kurulum | `winget install Unity.CLI` | Package Manager > Add package from git URL |
| Araç sayısı/kapsam | Editör kurma, proje açma, açık Editör kontrolü | Yaklaşık 50 araç: sahne/GameObject, C# düzenleme, asset, test, build |
| Gereksinim | Windows 10 21H1 ve üstü | Python 3.10+ ve uv (Python paket aracı) |
| Lisans/maliyet | CLI ücretsiz | MIT lisans (ücretsiz, açık kaynak) |
| Unity sürümü | Pipeline paketi için Unity 6.0 LTS ve üstü | Unity 2021.3 ile 6.x arası |

- Resmi CLI yoluyla başla; daha çok araç gerekirse CoplayDev MCP for Unity'ye geç.

**Konuşmacı notu:**
CoplayDev MCP for Unity, GitHub'da yaklaşık 16.5 bin yıldıza sahip. Araç kapsamını sahne, C#, asset, test ve build ihtiyaçlarına göre değerlendir.

---
## MCP bağlantısı için komut başvurusu
tür: kod
süre: 2

```powershell
unity pipeline install
unity mcp configure --list
unity mcp configure claude
claude mcp add unity -- unity mcp --tool-groups --project-path <proje-klasörü>
```

- `unity pipeline install` Pipeline paketini ekler. `unity projects create` paketi zaten eklediyse “already installed” (zaten kurulu) der.
- `unity mcp configure --list` bağlanabilecek programları listeler. Claude Code’u “manual” (elle) gösterir.
- `unity mcp configure claude` Claude Desktop içindir. Claude Code için bağlantıyı son satırdaki komutla elle ekle.
- Son satır bağlantıyı Claude Code’a yalnız JamEmpty klasörü için kaydeder.
- Kontrol için `claude mcp get unity` çalıştır. Kapsam `local` görünür. Tür `stdio`, komut `unity`, argümanlar `mcp --tool-groups --project-path <proje yolu>` olur.
- Ajan 2’yi bu komuttan sonra aç.
- Kayıtta ajan, Claude Desktop'ın gerçek ayarlarında Unity girdisi bulamadı. Claude Desktop ayarını ayrıca kontrol et.

**Konuşmacı notu:**
Ajanlar MCP bağlantılarını açılışta yükler. Ajanları MCP eklendikten sonra aç. Yeni açılan ajan Editör'ü görür.

---
## Demo: Unity MCP'yi canlı bağla
tür: demo
süre: 3
video: video/20-ai.mp4 | Kayıt

1. İlk AI oturumuna tek istek yaz: projeyi oluştur, paketi kur, MCP'yi bağla.
2. AI bunu yapar ve her adımı sana söyler.
3. Yeni bir AI oturumu aç. MCP araçları yeni oturumda görünür.
4. Sahne isteğini yaz. Sonra Hierarchy, Console ve Game view'ı kendin kontrol et.

- Oturum 1: "Unity CLI (unity komutu) ile bu klasörde Unity 6000.3.28f1 kullanan boş bir proje oluştur ve editörde aç. Proje açılınca Pipeline paketini kur. Sonra Unity MCP'yi Claude Code'a bağla ve bağlantının çalıştığını kontrol et. Her adımda ne yaptığını kısaca söyle."
- Oturum 2: "Unity MCP ile açık Unity sahnesine bir Plane, üstüne kırmızı bir Cube ve sahneyi gören bir Camera ekle. Sonra Console'da hata var mı kontrol et ve sahneyi kaydet."

Kurulumu da AI yapabilir. Sen ne istediğini yazarsın, sonucu kontrol edersin.

**Konuşmacı notu:**
Mesaj şu: kurulumu da AI yapabilir. İlk oturum projeyi açar, paketi kurar, MCP'yi bağlar. İkinci oturum bu bağlantıyla sahneyi kurar. Sen yalnız ne istediğini yazarsın ve sonucu kontrol edersin. Yaklaşık 75 saniyelik hızlandırılmış kaydı göster. Bağlantı koparsa videoya geç. Kayıtta JamEmpty adlı boş URP projesi oluşur. Hierarchy'de Plane, Cube ve Camera görünür. Game view'da kırmızı Cube var. Sahne kaydedilir. Son kontrolü sınıfa sen yaptır.
Demo öncesi (yalnız konuşmacı için): Kurulum komutu bağlantıyı Claude Code yerine Claude Desktop'a yazabilir. Öyleyse AI'a ya da kendin Claude Code'a ekletirsin. MCP araçları yalnız yeni açılan oturumda görünür.

---
## Kural dosyası: projeye bırakılan brifing
tür: terimler
süre: 2

```text
# Unity projesi kuralları
- Ortam: Unity 6000.3, URP, Input System, UI Toolkit.
- `.meta` dosyasını silme. `.unity` ve `.prefab` dosyalarını elle düzenleme.
- Küçük component yaz, Console hatasını gider, yaptığını açıkla.
```

- Adı kullandığın araca göre değişir. Claude Code `CLAUDE.md`, Codex `AGENTS.md` okur.
- Yeri: Unity projesinin ana klasörü. Assets, Packages ve ProjectSettings'in yanına koy. Assets'in içine koyma, Unity onu asset sanıp `.meta` dosyası açar.
- Biçimi: düz Markdown metin. Bir başlık ve kısa maddeler yeter.
- Araç dosyayı her oturumun başında kendisi okur. Kuralları her istekte tekrar yazmazsın.
- Boş başlama: Claude Code ve Codex'te `/init` komutu ilk taslağı çıkarır. Sen düzeltirsin.

**Terimler**
- **kural dosyası** — AI'a ortamı ve sınırları anlatan proje dosyası. Adı `CLAUDE.md` veya `AGENTS.md`.
- **component** — bir GameObject'e tek bir davranış veya özellik ekleyen Unity parçası.

**Konuşmacı notu:**
Önce dosya örneğini göster, sonra ad, yer ve biçimi say. Hangi araç hangi dosyayı okuyor diye sorulursa yukarıdaki iki adı söyle. Dosyaya yalnız projede kalıcı olan bilgiyi yaz. Kuralları kısa ve denetlenebilir tut. Dosya tek başına güvenlik sağlamaz. Kritik kural için hook kullan.

---
## Aynı istek, iki farklı sonuç
tür: etkileşim
süre: 2

- Kötü prompt: “Bana oyuncu hareketi yap.”
- İyi prompt şunları söyler: sürüm, kullanılacak sistem, sınır ve beklenen sonuç.
- Uzun yazman gerekmez. AI'ın tahmin etmesi gereken şeyleri azalt.

**Etkileşim:** Solda “Kötü prompt” kartı ve “İyileştir” düğmesi olsun. Tıklanınca kart “Unity 6000.3 ve Input System ile, Player için tek bir hareket component'i yaz. `Rigidbody.linearVelocity` kullan. Inspector'dan hız al. Değişen dosyaları ve kodun ne yaptığını açıkla.” metnine dönüşsün. Altında dört etiket sırayla yansın: “Sürüm”, “Teknoloji”, “Kapsam”, “Kontrol”. Sağda “Neyi düzelttik?” alanında her etiket için bir cümle görünsün.

**Terimler**
- **prompt** — AI'a verdiğin görev, bağlam ve sınırların bütünü.
- **Inspector** — Unity'de seçili nesnenin component ve değerlerini gösteren panel.

**Konuşmacı notu:**
Önce kötü prompt'u sınıfa göster ve eksik bilgileri sordur. Sonra düğmeye basıp iyi sürümü parça parça aç. İyi prompt'un uzun olmak zorunda olmadığını vurgula. Kural dosyası varsa sürüm ve teknoloji gibi sabit bilgiler her prompt'ta tekrarlanmaz.

---
## Vaka: kod çalıştı, proje dağıldı
tür: vaka
süre: 2

- Asset taşırken `.meta` dosyasını koru ve Git'e ekle.
- Aynı sahnede tek kişi çalışsın. İşi script ve prefab'lara böl.
- AI sahne ve prefab'ı dosyayı elle yazarak değil, Unity araçlarıyla değiştirsin.
- İşe başlamadan AI'a kurulu Unity ve paket sürümlerini kontrol ettir.

**Vaka:** Ajan dosyayı silip yeniden oluşturuyor. `.meta` kimliği değişiyor, sahnedeki bağlantı kopuyor. → **Çözüm:** `.meta` dosyalarını koru. Aynı sahneye tek kişi baksın. Değişiklikten önce commit al.

**Terimler**
- **`.meta` dosyası** — Unity asset'inin kimliğini ve içe aktarma ayarlarını tutan eş dosya.
- **prefab** — tekrar kullanılabilen GameObject düzenini asset olarak saklayan Unity yapısı.
- **commit** — işin o anki halini Git'e kaydetmek. İstersen sonra o noktaya dönersin.

**Konuşmacı notu:**
Çalışan kod, sağlam proje demek değildir. `.meta` kaybı sahne referanslarını koparabilir. Aynı sahneyi iki kişinin değiştirmesi birleştirmeyi zorlaştırır. En ucuz önlem, küçük işler ve açık sahipliktir.

---
## Jam düzeni: küçük istek, hızlı geri bildirim
tür: kontrol-listesi
süre: 2

- AI'dan önce ve her çalışan küçük adımda commit al.
- Bir istekte tek component ya da tek düzeltme ver.
- Console'daki hatayı kesmeden, tam metin olarak AI'a yapıştır.
- Ajan çalışırken aynı sahneyi Editör'de değiştirme.
- AI dosya silmek ya da çok dosyayı yeniden adlandırmak isterse onayı her seferinde kendin ver.
- Her değişiklikten sonra Console'u, oyunu ve build'i kontrol et.

**Terimler**
- **build** — Unity projesinden oynanabilir uygulama üretme işlemi.
- **sürüm kontrolü** — değişiklikleri kaydedip karşılaştırmayı ve geri dönmeyi sağlayan çalışma yöntemi.

**Konuşmacı notu:**
Küçük istek, hatanın kaynağını görünür tutar. Commit geri dönüş noktası sağlar. Console kontrolü derleme sorununu gösterir. Oyun testi davranışı gösterir. Erken build, son saat sürprizini azaltır.

# SÖZLÜK

- **build** — Unity projesinden oynanabilir uygulama üretme işlemi.
- **CLI** — Unity'yi yazılı komutlarla çalıştırdığın arayüz.
- **commit** — işin o anki halini Git'e kaydetmek. İstersen sonra o noktaya dönersin.
- **component** — bir GameObject'e tek bir davranış veya özellik ekleyen Unity parçası.
- **Console** — Unity'nin hata, uyarı ve bilgi mesajlarını gösteren pencere.
- **Inspector** — Unity'de seçili nesnenin component ve değerlerini gösteren panel.
- **kural dosyası** — AI'a ortamı ve sınırları anlatan proje dosyası. Adı `CLAUDE.md` veya `AGENTS.md`.
- **MCP** — AI'ı Blender veya Unity gibi bir programa bağlayan ortak köprü. AI programın araçlarını çağırır.
- **prefab** — tekrar kullanılabilen GameObject düzenini asset olarak saklayan Unity yapısı.
- **prompt** — AI'a verdiğin görev, bağlam ve sınırların bütünü.
- **sürüm kontrolü** — değişiklikleri kaydedip karşılaştırmayı ve geri dönmeyi sağlayan çalışma yöntemi.
- **`.meta` dosyası** — Unity asset'inin kimliğini ve içe aktarma ayarlarını tutan eş dosya.
