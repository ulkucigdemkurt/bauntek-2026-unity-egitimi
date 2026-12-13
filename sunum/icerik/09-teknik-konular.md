# BÖLÜM: Arayüz, hareket ve görsel efektler

---
## UI Toolkit
tür: bölüm
süre: 2

- UI Toolkit ile menüyü, HUD'u (Heads-Up Display, oyun içi bilgi ekranı), skor ve ayar ekranını aynı görsel dille kurarsın.
- Yapıyı ve görünümü ayrı tutar. Bir yerde yaptığın değişiklik her yere yansır.
- Elle koordinat vermek yerine esnek yerleşim kullanır.
- Hedef: her çözünürlükte okunur, hızlı değiştirilebilir arayüz.

**Terimler**
- **UI Toolkit** — Unity'nin web sayfalarından esinlenen arayüz sistemi.
- **HUD** — oyun sırasında can, skor ve görev gibi bilgileri gösteren ekran katmanı.
- **Runtime UI** — oyun çalışırken oyuncunun gördüğü ve kullandığı arayüz.

**Konuşmacı notu:**
Önce sınıfa “Can barı neden başka ekranda kayar?” diye sor. Sorunun çoğu zaman çizim değil, yerleşim kararı olduğunu vurgula. Bu bölümde kusursuz menü yapmayacağız; doğru terimleri ve soruna bakış biçimini kuracağız.

---
## Bir arayüzün üç parçası
tür: terimler
süre: 3

- UXML (Unity Extensible Markup Language, Unity genişletilebilir işaretleme dili) arayüzün yapısını tutar. **Window > UI Toolkit > UI Builder** ile aç. Öğeler **Hierarchy** panelinde görünür.
- USS (Unity Style Sheet, Unity stil dosyası) görünümü tutar. Seçiciler, yani "hangi öğeye hangi stil" kuralları, **StyleSheets** panelinde görünür. Seçili öğenin ayarlarını **Inspector** panelinde değiştirirsin.
- C# davranışı taşır. UIDocument component'inde **Source Asset**, **Panel Settings** ve **Sort Order** alanlarını doldur.

**Terimler**
- **UXML** — arayüz öğelerinin yapısını ve iç içe düzenini tutan dosya.
- **USS** — renk, boyut ve yerleşim gibi görsel kuralları tutan stil dosyası.
- **UI Builder** — UXML ve USS dosyalarını görsel olarak düzenleyen Unity penceresi.
- **UIDocument** — bir UXML dosyasını oyun içinde gösteren component.
- **Panel Settings** — arayüzün ölçek ve çizim ayarlarını tutan asset.
- **VisualElement** — UI Toolkit'teki bütün arayüz öğelerinin temel türü.

**Konuşmacı notu:**
Görselde önce Hierarchy, StyleSheets ve Inspector panellerini göster. UXML yapıyı, USS görünümü, C# davranışı taşır. UIDocument bu yapıyı sahneye bağlar. Yeni UI Document için GameObject > UI Toolkit > UI Document yolunu göster.

---
## Flexbox: koordinat değil, ilişki
tür: terimler
süre: 3

- Yön için **Inspector > Flex > Direction** alanını kullan.
- Büyüme için **Inspector > Flex > Grow** değerini değiştir.
- Dizilim yönünde (ana eksen) hizalamak için **Inspector > Align > Justify Content** kullan.
- Dik yönde (çapraz eksen) hizalamak için **Inspector > Align > Align Items** kullan.
- Ekran değişince bu ilişkiler yeniden hesaplanır.

**Terimler**
- **Flexbox** — öğeleri satır ya da sütun halinde esnek biçimde dizen yerleşim sistemi.
- **flex-direction** — öğelerin yatay `row` ya da dikey `column` dizilmesini seçen kural.
- **justify-content** — öğeleri ana eksende hizalayan ve aralarındaki boşluğu dağıtan kural.
- **align-items** — öğeleri çapraz eksende hizalayan kural.
- **flex-grow** — kalan boşluktan bir öğenin ne kadar pay alacağını belirleyen değer.

**Konuşmacı notu:**
Görselde Flex ve Align bölümlerini sırayla vurgula. Direction değişince ana eksenin de değiştiğini göster. Justify Content ana ekseni yönetir. Align Items çapraz ekseni yönetir. Flexbox'ı kutular arasındaki ilişki olarak anlat.

---
## Flexbox oyun alanı
tür: etkileşim
süre: 3

- Aynı üç kartı farklı kurallarla yeniden diz.
- Ekran genişliğini daraltıp sonucu gözle.
- Hangi kuralın hangi ekseni değiştirdiğini tahmin et.

**Etkileşim:** Üstte “Yön” düğmeleri: “Yatay”, “Dikey”. “Ana eksen” düğmeleri: “Başta”, “Ortada”, “Sonda”, “Aralıklı”. “Çapraz eksen” düğmeleri: “Başta”, “Ortada”, “Sonda”, “Esnet”. Altında “Ekranı daralt / genişlet” kaydırıcısı ve canlı üç kart olsun. Seçili değerlerin yanında “flex-direction”, “justify-content”, “align-items” adları da görünsün.

**Konuşmacı notu:**
Önce bir öğrenciden üç kartı ortalamasını iste. Sonra yönü değiştir ve aynı ayarların neden farklı göründüğünü sor. Bu küçük deneyi ileride “can barı kayıyor” vakasına bağla.

---
## UI Toolkit mi, uGUI mi?
tür: karşılaştırma
süre: 3

| İhtiyaç | Daha uygun başlangıç |
|---|---|
| Menü, ayarlar, envanter, ortak stil | UI Toolkit |
| Hızlı HUD, Inspector'dan olay bağlama | Unity UI (uGUI, Canvas tabanlı kullanıcı arayüzü) |
| Flexbox ve runtime data binding | UI Toolkit |
| Animation Clip veya Timeline bağlantısı | uGUI |

- Unity 6.3 dokümanı, oyun içi arayüz için hâlâ uGUI'yi öneriyor.
- Ekip uGUI biliyorsa jam ortasında sistem değiştirme.

**Terimler**
- **uGUI** — Canvas tabanlı, Unity'nin yerleşik ve eski runtime arayüz sistemi.
- **Canvas** — uGUI öğelerinin çizildiği kök alan.
- **data binding** — oyun verisi değişince arayüzü otomatik güncelleyen bağlantı.
- **Animation Clip** — bir özelliğin zaman içindeki değişimini anahtar karelerle saklayan asset.
- **Timeline** — animasyon ve olayları zaman çizelgesinde sıralayan Unity aracı.

**Konuşmacı notu:**
Burada “yeni olan her zaman daha iyi” iddiasını özellikle kır. UI Toolkit'in global stil ve esnek yerleşimde güçlü olduğunu, uGUI'nin sahne içi düzenleme ve Inspector olaylarında hâlâ hızlı olduğunu söyle. Doğru cevap teknoloji yarışı değil, ekip bilgisi ve ekranın ihtiyacıdır.

---
## Vaka: can barı her ekranda kayıyor
tür: vaka
süre: 3

- Hierarchy'de kök öğeyi (en dıştaki kutuyu) seç.
- **Inspector > Flex > Grow = 1** ile kökü boş alana yay.
- **Inspector > Align** altında çocukların hizasını ayarla.
- **Inspector > Size** ve **Margin & Padding** alanlarında sabit değerleri kontrol et.
- Panel Settings asset'inde **Scale Mode** ve **Reference Resolution** değerlerini hedef ekranlarda dene.

**Vaka:** Can barı editörde doğru, farklı çözünürlükte ekran dışına çıkıyor. → **Çözüm:** Sabit koordinat yerine Flexbox ve ekrana göre değişen boyut kullan. Hedef ekranların hepsinde dene.

**Konuşmacı notu:**
Önce kök öğenin alanı doldurup doldurmadığına bak. Sonra çocukların hizasını ve boyut sınırlarını kontrol et. Panel Settings içindeki Scale Mode görünümünü dersten önce editörde kontrol et. Game view çözünürlük seçiminin yolunu da dersten önce editörde kontrol et.

---
## Stil ve durum: hover tek yerde
tür: anlatım
süre: 2

- **StyleSheets > Add new selector...** alanına `.btn:hover` yaz.
- Seçiciyi listeden seç.
- **Inspector > Transform** altında Scale değerini değiştir.
- Taban `.btn` seçicisinde **Transition Animations > Duration** değerini ayarla.
- Viewport'ta **Preview** düğmesini aç ve imleci butonun üzerine getir.
- `:hover` için Inspector'da ayrı bir alan yoktur.

**Terimler**
- **class seçici** — aynı sınıfa sahip birden çok öğeye ortak stil uygulayan USS kuralı.
- **pseudo-class** — `:hover` gibi, öğenin o anki durumunu seçen kural.
- **USS transition** — bir stil değeri değiştiğinde iki değer arasında yumuşak geçiş yapan özellik.

**Konuşmacı notu:**
Hover seçicisinin StyleSheets panelinde üretildiğini göster. Transition ayarını taban seçicide tut. Böylece imleç ayrılınca dönüş de yumuşak olur. Property ve Easing alan adlarını dersten önce editörde kontrol et. Scale değerini de hedef Unity sürümünde dene.

---
## UXML yapısı ve hover seçicileri
tür: kod
süre: 2
ek: evet

```xml
<ui:VisualElement class="panel">
  <ui:Label text="Skor" class="title"/>
  <ui:Button name="play" text="Oyna" class="btn"/>
</ui:VisualElement>
```

Bu UXML panel, skor metni ve buton yapısını kurar.

```css
/* Assets/JamDemo/UI/Hud.uss */
.btn:hover { scale: 1.04 1.04; }

/* Assets/JamDemo/UI/Menu.uss */
.menu-button:hover { translate: 8px 0; }
```

Bu seçiciler imleç butonun üzerindeyken ölçek ve konumu değiştirir.

Demo dosyalarında hover için renk kuralları da vardır.

**Konuşmacı notu:**
Bu slayt yalnız kod başvurusu içindir. Ana akışta aynı işi UI Builder üzerinden göster. Hover seçicisini StyleSheets panelinde bul. Değerlerin demo dosyalarıyla aynı kaldığını kontrol et.

---
## HUD transition kuralları
tür: kod
süre: 2
ek: evet

```css
/* Assets/JamDemo/UI/Hud.uss */
.health__fill {
  transition-property: width, background-color;
  transition-duration: 0.3s;
  transition-timing-function: ease-out-cubic;
}
```

Bu kural can dolgusu ve rengini 0.3 saniyede yumuşakça değiştirir.

```css
/* Duraklatma panelindeki ilgili seçici */
transition-property: scale;
transition-duration: 0.2s;
transition-timing-function: ease-out-back;
```

Bu kurallar duraklatma panelinin ölçeğini kısa bir geri taşma eğrisiyle değiştirir.

**Konuşmacı notu:**
Önce can barı kuralını göster. Duration değerini sıfırlayınca hareket kaybolur. Sonra 0.3 saniyeyi geri getir. Duraklatma seçicisinin adını demo dosyasında dersten önce kontrol et.

---
## HUD verisinin kaynaktan ekrana akışı
tür: anlatım
süre: 2
ek: evet

- HudData adlı ScriptableObject sınıfı Health ve Score değerlerini tutar. İkisi de [CreateProperty] ile binding'e açıktır. Değer değişince INotifyBindablePropertyChanged ile haber verilir.
- Project'te sağ tık > Create > Jam Demo > HUD Data ile tek bir asset oluşturulur. Kodda static yoktur. Herkes aynı dosyayı gösterdiği için asset tek bir nesne gibi davranır.
- Aynı asset hem UI Builder'daki binding panelinin Data Source alanına hem HudController'ın veri alanına verilir. UXML yalnız proje dosyalarını gösterebilir, sahnedeki objeyi gösteremez. Bu yüzden veri kaynağı asset olmak zorundadır.
- Asıl değerler sahnedeki oyuncu istatistik objesinin Health ve ScoreCounter bileşenlerinde durur. HudController başlangıçta bunları asset'e yazar. Asset sahneyi tanımadığı için bu köprü gerekir.
- HudController bileşenlerin olaylarını dinler. Değer her değiştiğinde asset'i günceller. Asset değişince bağlı Label'lar kendiliğinden yenilenir.
- Asset'te Inspector'dan girilen bir değer yoktur. Değerler kaydedilmez. Play'den çıkınca asset değişmiş kalmaz.

**Terimler**

- **ScriptableObject** — Projede asset olarak oluşturulabilen veri sınıfı.
- **Data Source** — Binding'in değerleri okuduğu veri kaynağı.
- **Binding** — Veri değişikliklerini bağlı arayüz öğelerine yansıtan bağlantı.

**Konuşmacı notu:**
Gösterimi 02_UIToolkit sahnesinde yap. Yalnız “DATA BINDING” panelindeki iki yazı binding ile çalışır. Üstteki skor yazısını ve can barını script doğrudan değiştirir. İki yöntem bilerek yan yana gösterilir.

---
## Veriyi ekrana bağlamak
tür: anlatım
süre: 2
ek: evet

- Hierarchy'de can metnini gösteren öğeyi seç.
- **Inspector > Bindings > Data Source > Object** alanına veri kaynağını ver.
- **Data Source Path** listesinden can alanını seç.
- **Text** alanına sağ tıkla ve **Add binding...** seç.
- **Binding Mode > To Target** seç ve **Add binding** düğmesine bas.
- Kaynak değişince metin otomatik güncellenir.

**Terimler**
- **runtime data binding** — çalışma anındaki C# verisini arayüz özelliğine bağlama sistemi.
- **BindingMode.ToTarget** — veriyi kaynaktan arayüze taşıyan tek yönlü bağlama modu.
- **CreateProperty** — bir C# özelliğini UI Toolkit bağlama sistemine görünür yapan etiket.

**Konuşmacı notu:**
Önce Data Source Path alanının dolu olduğunu göster. Binding Mode için To Target seç. Amaç her kare metin atamak yerine veriyi görünüme bağlamaktır. CreateProperty gereksinimini dersten önce demo veri tipiyle editörde kontrol et. Aynı alanda kod ve UXML binding kullanma.

---
## Runtime data binding
tür: kod
süre: 2
ek: evet

```csharp
[CreateProperty] public int Health { get; set; }
label.SetBinding("text", new DataBinding {
  dataSource = playerData,
  dataSourcePath = new PropertyPath("Health"),
  bindingMode = BindingMode.ToTarget
});
```

Bu kod can değerini arayüz metnine tek yönlü bağlar.

**Konuşmacı notu:**
Bu slayt yalnız kod isteyen öğrenci için başvurudur. Ana akışta Add Binding penceresini göster. Data Source Path değerinin Health olduğunu belirt. CreateProperty gereksinimini demo veri tipiyle dersten önce kontrol et.

---
## Demo: menüden HUD'a
tür: demo
süre: 4

- Menüde sahne seçimini göster.
- `02_UIToolkit` sahnesini aç ve Play'e bas.
- Butonun üzerine gel; `.btn:hover` etkisini gör.
- UI Builder'da `Hud.uss` içindeki `.btn:hover` seçicisini seç.
- Inspector'da arka plan rengini ya da Scale değerini değiştir.
- Play'e dön ve farkı gör.
- `.health__fill` seçicisinde **Transition Animations > Duration** değerini `0s` yap.
- H ile hasar ver ve barın anında atladığını gör.
- Süreyi `0.3s` yap ve H ile tekrar dene.
- K ile puan ver.
- P ile duraklatma panelini aç.

**Demo:** `JamDemo/00_Menu` sahne seçme menüsü; ardından `JamDemo/02_UIToolkit` HUD, flexbox, USS hover ve transition gösterimi.

**Konuşmacı notu:**
Önce bitmiş sonucu göster, sonra UI Builder'a dön. Hover için Inspector'da ayrı alan arama. `.btn:hover` seçicisini StyleSheets panelinden seç. Property ve Easing alan adlarını dersten önce editörde kontrol et. Sonunda hangi parçanın UXML, USS ve C# sorumluluğu olduğunu sor.

---
## UI Toolkit'te hızlı teşhis
tür: kontrol-listesi
süre: 2

- **Window > UI Toolkit > Debugger** yolunu aç.
- **Pick Element** seç ve Game view'da sorunlu öğeye tıkla.
- Ekran boşsa UI Document içindeki **Panel Settings** ve **Source Asset** alanlarına bak.
- Stil yanlışsa **Matching Selectors** listesini kontrol et.
- Veri ekrana yansımıyorsa **Data Source** ve **Data Source Path** alanlarına bak.
- Debugger'da yaptığın stil değişikliği (inline stil) kaydedilmez. Unutma.

**Konuşmacı notu:**
Önce canlı öğeyi Pick Element ile seç. Sonra bağlantıyı, yerleşimi, seçiciyi ve veriyi sırayla kontrol et. UI Builder Canvas'ında seçim yapacaksan Preview'u aç. Event Debugger ve Layout Debugger ayar yolunu dersten önce editörde kontrol et.

# BÖLÜM: Arayüz, hareket ve görsel efektler

---
## DOTween
tür: bölüm
süre: 3

- Oyuncu düşmana vurdu ve hasar doğru hesaplandı.
- Ekranda ağırlık ve tepki yoksa vuruş hissedilmez.
- DOTween, bir değeri zamanla değiştirerek kısa animasyonlar yapar. Örnek: nesne büyür, küçülür, kayar.
- Jam hedefi: oyunun kuralını değiştirmeden oyuncuya verdiğin tepkiyi güçlendirmek.

**Terimler**
- **DOTween** — Unity'de kodla kısa animasyonlar kuran üçüncü taraf tween kütüphanesi.
- **tween** — bir değeri belirli sürede başlangıçtan hedefe taşıyan animasyon.
- **juice / game feel** — oyuncunun girdiye karşı aldığı görsel, işitsel ve hareketli geri bildirim bütünü.

**Konuşmacı notu:**
Sınıfa “Vuruş sayısal olarak doğruysa neden zayıf hissedebilir?” diye sor. Tween'in oynanış kuralı değil, algılanan tepkiyi düzenlediğini anlat. Amaç her şeyi sallamak değil, önemli anı okunur kılmaktır.

---
## Aynı mesafe, beş farklı his
tür: terimler
süre: 3

- Linear sabit ve mekanik görünür.
- InOutQuad yumuşak başlar, hızlanır, yumuşak biter.
- OutBack hedefi biraz aşar ve geri gelir.
- OutElastic yaylanır.
- OutBounce sekme hissi verir.

**Terimler**
- **ease** — tween'in zaman içindeki hız değişimini belirleyen eğri.
- **Linear** — baştan sona sabit hız veren ease.
- **InOutQuad** — başta ve sonda yavaş, ortada hızlı ilerleyen ease.
- **OutBack** — hedefi kısa süre aşarak geri dönen ease.
- **OutElastic** — hedef çevresinde yay gibi salınan ease.
- **OutBounce** — hedefe gelirken sekme etkisi veren ease.

**Konuşmacı notu:**
Bir ease'i “daha iyi” diye sınıflandırma; hepsi farklı niyet taşır. Menü paneli ile metal kapının aynı eğriyi istemeyebileceğini söyle. Öğrencilerden her eğri için bir kullanım anı önermelerini iste.

---
## Ease laboratuvarı
tür: etkileşim
süre: 3

- Bir ease seç ve aynı topu aynı sürede hareket ettir.
- Hareket ile eğriyi yan yana izle.
- “Hızlı” ile “kısa süreli” farkını gör.

**Etkileşim:** “Ease seç” alanında “Linear”, “InOutQuad”, “OutBack”, “OutElastic”, “OutBounce” düğmeleri olsun. “Oynat”, “Başa al” ve “Yavaş oynat” düğmeleri bulunsun. Üstte soldan sağa giden bir top, altta “Zaman” ve “İlerleme” eksenli canlı eğri çizilsin. Sağda “Süre: 1 saniye” ve seçili ease adı yazsın.

**Konuşmacı notu:**
Önce Linear'ı oynat, sonra yalnız ease'i değiştir. Mesafe ve süre aynı kaldığı halde hissin değiştiğini sınıfa söylet. Eğrinin eğimi arttıkça görsel hızın arttığını kısaca göster.

---
## Bir satırdan bir harekete
tür: kod
süre: 3

```csharp
using DG.Tweening;
transform.DOMove(hedef, 0.4f)
  .SetEase(Ease.OutBack)
  .SetLink(gameObject);
```

Nesne hedefe 0,4 saniyede gider, hedefi biraz aşar ve GameObject yok olursa tween de durur.

**Terimler**
- **SetEase** — tween'e kullanılacak hız eğrisini verir.
- **SetLink** — tween'in ömrünü bir GameObject'in ömrüne bağlar.
- **Kill** — çalışan tween'i durdurup sistemden kaldırır.

**Konuşmacı notu:**
Zincirde her çağrının ayrı bir karar olduğunu göster: hedef, süre, his ve ömür. `SetLink` satırını süs değil, yaşam döngüsü güvenliği olarak anlat. Aynı hedefte yeni tween başlatmadan önce eski tween'i neden durdurmak gerekebileceğini sor.

---
## Sequence: küçük bir koreografi
tür: kod
süre: 4

```csharp
DOTween.Sequence()
  .SetLink(gameObject)
  .Append(kapak.DOLocalRotate(acik, 0.3f))
  .Join(kilit.DOScale(0f, 0.2f))
  .Append(odul.DOMoveY(2f, 0.25f))
  .SetEase(Ease.OutBack);
```

Kapak ve kilit birlikte hareket eder; ardından ödül yukarı çıkar.

**Terimler**
- **Sequence** — birden çok tween'i art arda ya da aynı anda oynatan yapı.
- **Append** — yeni tween'i Sequence'in sonuna ekler.
- **Join** — yeni tween'i önceki tween ile aynı anda başlatır.
- **Insert** — tween'i Sequence içinde belirli bir zamana yerleştirir.

**Konuşmacı notu:**
Kodu satır satır zaman çizgisine çevir. `Append` ile `Join` farkını öğrencilerden hareket başlamadan tahmin etmelerini iste. Sequence içindeki tween'lere değil, Sequence'in kendisine `SetLink` yazılması gerektiğini belirt.

---
## Vaka: vuruş hissi yok
tür: vaka
süre: 2

- Tek efekt yerine, aynı ana hizmet eden birkaç küçük efekt ekle.
- Punch scale: nesne vurulunca bir an büyür, sonra eski haline döner.
- Shake: kamera hafifçe sallanır. Vuruşun gücünü gösterir.
- Renk flash: nesne bir an renk değiştirir. Hasar aldığı anlaşılır.
- Parçacık ve ses: vuruşun nerede ve neye olduğunu gösterir.
- Hepsini kısa tut. Yoksa önemli an kalabalıkta kaybolur.

**Terimler**
- **punch scale** — ölçeği kısa süre itip geri getiren darbe animasyonu.
- **shake** — konumu kısa ve düzensiz değiştirerek sarsıntı üreten animasyon.
- **hit flash** — hasar anında nesnenin rengini kısa süre değiştiren görsel tepki.
- **anticipation** — ana hareketten önce yönü ve gücü haber veren hazırlık hareketi.

**Vaka:** Hasar kodu çalışıyor ama oyuncu vuruşu fark etmiyor. → **Çözüm:** Aynı olaya küçük ölçek, kamera, renk, parçacık ve ses tepkilerini ekle. Hepsini ölçülü tut.

**Konuşmacı notu:**
Her katmanı tek tek açarak hangi bilginin eklendiğini anlat. Kamera sarsıntısının sürekli ve güçlü kullanılmasının rahatsız edebileceğini vurgula. İyi juice, mekanik bilgiyi örten değil görünür yapan juice'tur.

---
## UI Toolkit öğesini tween etmek
tür: kod
süre: 2
ek: evet

```csharp
var el = root.Q<VisualElement>("panel");
DOTween.To(
  () => el.resolvedStyle.opacity,
  x => el.style.opacity = x,
  1f, 0.3f)
  .SetLink(gameObject);
```

Hazır kısayol yerine, öğenin opacity değeri getter ve setter ile tween edilir.

**Terimler**
- **DOTween.To** — getter, setter, hedef ve süre vererek herhangi bir sayısal değeri tween eden yöntem.
- **getter** — o anki değeri okuyan fonksiyon.
- **setter** — yeni değeri hedefe yazan fonksiyon.
- **opacity** — bir öğenin görünürlük oranı; 0 görünmez, 1 tam görünür.

**Konuşmacı notu:**
Bu slaydı kod bilmeyen grup yorulduysa atla. Tek özellikli hover için USS transition, sıralı ve geri çağırmalı hareket için DOTween seçimini anlat. VisualElement bir GameObject olmadığı için bağlantının UIDocument GameObject'ine kurulduğunu söyle.

---
## Demo: eğriden sandığa, sandıktan oyuna
tür: demo
süre: 3

- Beş küpte ease farkını karşılaştır.
- Punch scale, shake ve renk flash'ı tek tek aç.
- Sequence ile sandık açılışını izle.
- UI Toolkit öğesinin opacity değerini oynat.
- Sonunda bütün juice efektlerini tek tuşla aç kapa ve farkı gör.

**Demo:** `JamDemo/03_DOTween` ease küpleri, punch, shake, flash, sandık Sequence'i, `DOTween.To` ve `SetLink`; ardından `JamDemo/06_JuiceAcKapa` önce/sonra karşılaştırması.

**Konuşmacı notu:**
İlk turu bütün efektler kapalı oynat. İkinci turda katmanları sırayla ekle ve sınıftan en fazla fark yaratanı seçmesini iste. Rebound geliştiricisi DOTween'i “hızlı prosedürel animasyonlar” için kullandığını yazıyor; hangi nesnelerde kullandığı açıklanmadığı için ayrıntı uydurma.

---
## DOTween tuzakları
tür: kontrol-listesi
süre: 2

- Nesne yok edildi ama tween sürüyor: `SetLink` kullan.
- Aynı nesnede tween'ler üst üste biniyor: yenisinden önce eskisini `Kill` et.
- Pause menüsündeki animasyon durdu: timescale'den bağımsız güncelleme kullan.
- Sequence içindeki link çalışmadı: linki tween'lere değil Sequence'in kendisine ver.
- Biten tween tekrar oynamadı: AutoKill varsayılanı tween'i bitince siler. Bu davranışı kontrol et.
- Bazı DOTween metotları bulunamıyor: DOTween Setup işlemini kontrol et.

**Terimler**
- **timescale** — oyun zamanının akış hızını belirleyen çarpan.
- **unscaled update** — timescale sıfır olsa bile gerçek zamanla ilerleyen güncelleme.
- **AutoKill** — tween bitince otomatik silinmesini sağlayan varsayılan davranış.
- **Setup** — DOTween modüllerini projeye göre etkinleştiren kurulum adımı.

**Konuşmacı notu:**
Bu listeyi hata mesajı ezberi gibi değil, ömür ve zaman yönetimi olarak toparla. Pause menüsünün oyun zamanı durduğunda da çalışması gerektiğini örnek ver. Obje havuzu kullanan ekiplerin nesne kapanırken eski tween'leri temizlemesi gerektiğini ekle.

# BÖLÜM: Arayüz, hareket ve görsel efektler

---
## Shader
tür: bölüm
süre: 3

- Bir obje yalnız model ve resim değildir.
- Işığa, kameraya, zamana ve oyun durumuna göre görünümü değişebilir.
- Shader, GPU'ya her köşe ve piksel için ne hesaplayacağını söyler.
- Jam'de dissolve, rim, akan yüzey ve hit flash gibi dikkat çeken efektler üretir.

**Terimler**
- **shader** — GPU'da çalışan ve objenin ekranda nasıl boyanacağını belirleyen program.
- **GPU** — çok sayıda grafik hesabını paralel yapan işlemci.
- **dissolve** — bir maskeye göre pikselleri eleyerek objeyi eriyormuş gibi gösteren efekt.
- **rim** — objenin kamera açısından görünen kenarlarını vurgulayan parlaklık.

**Konuşmacı notu:**
Shader'ı “gizemli efekt kutusu” değil, boya tarifi gibi anlat. Aynı mesh'in farklı shader ve ayarlarla metal, hayalet ya da hologram görünebildiğini söyle. Bu bölümde bütün matematiği öğretmek yerine girdiler, aşamalar ve yaygın desenler üzerinde duracağız.

---
## Mesh, material, shader, texture
tür: terimler
süre: 3

- Mesh şekli verir.
- Material hangi shader'ın hangi ayarlarla kullanılacağını söyler.
- Shader hesabı yapar.
- Texture, hesaba giren iki boyutlu veridir.

**Terimler**
- **mesh** — vertex ve üçgenlerden oluşan 3B biçim.
- **material** — bir shader ile onun renk, texture ve sayı ayarlarını bir arada tutan asset.
- **texture** — yüzeye kaplanan ya da shader hesabında veri olarak okunan 2B resim.
- **property** — material veya kod tarafından değiştirilebilen shader ayarı.
- **Blackboard** — Shader Graph içindeki property listesini gösteren panel.

**Konuşmacı notu:**
Dört kavramı tek cümlede birbirine bağlat: “Mesh biçim, material ayar, shader işlem, texture girdidir.” Material'in shader olmadığını özellikle ayır. Sanatçıların çoğu zaman kod yazmadan material property'lerini ayarlayarak sonuç üretebildiğini göster.

---
## GPU hattı: vertex'ten fragmente
tür: anlatım
süre: 3
ek: evet

- Vertex aşaması noktaların ekrandaki yerini hesaplar.
- Fragment aşaması piksellerin rengini hesaplar.
- UV (U ve V doku eksenleri, iki boyutlu doku koordinatları), 3B yüzeyde 2B texture'ın nereye oturduğunu söyler.
- Normal, yüzeyin baktığı yönü ışık hesabına verir.
- Alpha saydamlığı belirler. Emission, yüzeyin kendi ışığını belirler.

**Terimler**
- **vertex** — mesh'i oluşturan köşe noktası.
- **fragment** — ekrana yazılacak bir piksel adayının renk hesabı.
- **UV** — 3B yüzeyi 2B texture koordinatlarına bağlayan değer çifti.
- **normal** — yüzeyin baktığı yönü gösteren vektör.
- **alpha** — pikselin saydamlık değeri.
- **emission** — yüzeyin ışık almadan ürettiği parlak renk.

**Konuşmacı notu:**
Bayrağı hareket ettirmek için vertex, kenar rengini değiştirmek için fragment aşamasına bakıldığını söyle. UV'yi bir küreyi kesip düz haritaya açma benzetmesiyle anlat. Emission'ın tek başına çevresine hale yaymadığını, o görünüm için Bloom gerektiğini sonraki bölüme bağla.

---
## Kod mu, Shader Graph mı?
tür: karşılaştırma
süre: 3
ek: evet

| Yol | Gücü | Bedeli |
|---|---|---|
| HLSL (High-Level Shading Language, yüksek seviyeli gölgelendirme dili) | Tam kontrol, açık hesap | Sözdizimi ve render bilgisi ister |
| Shader Graph | Düğümle hızlı deneme | Büyük graph okunamaz hale gelebilir |

- İki yol da sonunda GPU'nun çalıştıracağı shader üretir.
- Jam'de önce en kolay okunan yolu seç. Gerekirse koda geç.

**Terimler**
- **HLSL** — Unity shader'larında kullanılan yüksek seviyeli shader programlama dili.
- **Shader Graph** — shader işlemlerini düğüm bağlayarak kuran görsel editör.
- **node** — tek bir matematik veya veri işlemini temsil eden düğüm.
- **Master Stack** — Shader Graph'ın vertex ve fragment çıkışlarını toplayan son bölümü.
- **Sub Graph** — birden çok graph'ta yeniden kullanılabilen düğüm grubu.

**Konuşmacı notu:**
Kod bilenleri Graph'ı küçümsememeleri, sanatçıları da koddan korkmamaları için aynı sonuca bağla. Graph hızlı keşif ve iletişim sağlar; HLSL ayrıntılı kontrol verir. Demo projesinde iki yaklaşımın yan yana olmasının amacının “kazanan seçmek” değil, aynı fikrin iki temsilini görmek olduğunu söyle.

---
## Beş yaygın shader deseni
tür: anlatım
süre: 3

- Dissolve: noise desenini bir eşik değeriyle (threshold) karşılaştır. Eşiğin altındaki pikselleri at (alpha clipping).
- Fresnel/rim: kameraya eğik duran kenarları emission ile parlat.
- Kayan UV: UV'ye zamanla bir kaydırma (offset) ekle. Doku akıyormuş gibi görünür.
- Vertex wave: vertex konumlarına sinüs dalgası ekle. Yüzey dalgalanır.
- Hit flash: ana renkle vurgu rengini Lerp ile karıştır. Vurulan nesne bir an renk değiştirir.

**Terimler**
- **noise** — düzenli tekrar hissini kıran, sözde rastgele desen.
- **threshold** — bir değerin hangi tarafta kalacağını belirleyen eşik.
- **alpha clipping** — eşiğin altındaki pikselleri tamamen atan görünürlük yöntemi.
- **offset** — bir koordinata eklenen kaydırma değeri.
- **Lerp** — iki değer arasında 0–1 oranıyla karışım yapan işlem.

**Konuşmacı notu:**
Her deseni bir “girdi → işlem → çıktı” zinciri olarak okut. Dissolve için noise, eşik ve alpha clipping üçlüsünü sınıfa tekrar ettir. Vertex wave çalışmıyorsa yalnız graph'a değil, mesh'teki vertex sayısına da bakılması gerektiğini belirt.

---
## Su: dört küçük hareketi birleştir
tür: anlatım
süre: 4

- Demo projesindeki su, elle yazılmış HLSL shader kullanır.
- Vertex wave, mesh noktalarını hareket ettirerek su yüzeyini dalgalandırır.
- Kayan normal map, yüzeyi hareketli ve kırışık gösterir.
- Scene Depth, kıyıya yakın piksellerde köpük maskesi üretir.
- Fresnel, kameraya eğik bakan kenarları parlatır.
- URP Asset'te Depth Texture köpük için açılır; Opaque Texture sahne rengini okuyan kırılma için açılır.
- Shader Graph karşılığı, Package Manager > Shader Graph > Samples içindeki Production Ready Shaders örneğidir.

**Terimler**
- **Scene Depth** — kameradan görülen opak yüzeylerin uzaklık bilgisini okuyan shader verisi.
- **Fresnel** — yüzeyi kamera açısına göre kenarlarda daha güçlü gösteren hesap.
- **normal map** — yüzey geometrisini değiştirmeden küçük yön ayrıntıları veren texture.

**Demo:** `JamDemo/04_Shader` sahnesinde vertex dalgasını, kayan normal'i, kıyı köpüğünü ve Fresnel kenar parlamasını sırayla aç.

**Konuşmacı notu:**
Önce HLSL shader'daki dört katkıyı tek tek kapatıp aç. Kıyı köpüğünün su ile opak yüzey arasındaki derinlik farkından geldiğini göster. Opaque Texture yalnız sahne rengini okuyan kırılma için gerekir. Production Ready Shaders örneğini derste canlı içe aktar. Örnek projede hazır değildir.

---
## Dissolve laboratuvarı
tür: etkileşim
süre: 3
ek: evet

- Eşiği artırdıkça noise desenine göre pikseller kaybolur.
- Kenar genişliği, kaybolan alanın kenarındaki şeridin kalınlığını belirler.
- Emission o şeridi parlatır.

**Etkileşim:** Ortada gürültü dokusuyla eriyen bir kart veya daire olsun. “Erime” kaydırıcısı 0–100, “Kenar genişliği” kaydırıcısı 0–20, “Kenar parlaklığı” kaydırıcısı 0–100 olsun. “Gürültüyü göster”, “Alpha clipping'i göster” ve “Parlak kenar” aç/kapa düğmeleri bulunsun. Alt açıklama sırasıyla “Noise”, “Threshold”, “Atılan piksel”, “Emission kenarı” aşamalarını vurgulasın.

**Konuşmacı notu:**
Önce noise desenini tek başına göster. Sonra eşik çizgisini hareket ettirip piksellerin neden ikili biçimde kaldığını anlat. En son kenar bandını ekleyerek küçük bir ek hesabın görsel kaliteyi nasıl yükselttiğini göster.

---
## Kod yalnız tetiklesin
tür: kod
süre: 3

```csharp
var r = GetComponent<Renderer>();
r.material.SetFloat("_FlashAmount", 1f);
```

Kod, material içindeki `_FlashAmount` property değerini değiştirerek hit flash'ı tetikler.

**Terimler**
- **Renderer** — mesh'i bir material ile sahneye çizen component.
- **SRP (Scriptable Render Pipeline, betiklenebilir görüntü oluşturma hattı) Batcher** — benzer shader kullanan çizimleri CPU (Central Processing Unit, merkezi işlem birimi) tarafında daha verimli hazırlayan sistem.
- **material instance** — yalnız bir Renderer için oluşturulan ayrı material kopyası.

**Konuşmacı notu:**
Efektin görünümünü shader'ın, zamanlamasını oyun kodunun yönettiğini söyle. `renderer.material` çağrısının kopya material oluşturup o Renderer'ı SRP Batcher dışına çıkarabildiğini belirt. Birkaç önemli objede bu jam için kabul edilebilir; yüzlerce objede aynı yaklaşım sorgulanmalıdır.

---
## Demo: aynı fikir, iki üretim yolu
tür: demo
süre: 3
ek: evet

- HLSL Dissolve ile Shader Graph Dissolve'u yan yana karşılaştır.
- Fresnel, kayan UV, vertex wave ve hit flash'ı sırayla aç.
- Bayrak mesh'inde vertex sayısının etkisini göster.
- Shader Graph örnek paketinde hazır graph'ların nasıl okunduğunu göster.

**Demo:** `JamDemo/04_Shader` el yazımı HLSL Dissolve, Fresnel/rim, kayan UV, vertex wave bayrak ve hit flash; yanında Shader Graph Dissolve ve Shader Graph örnek paketi.

**Konuşmacı notu:**
Önce sonucu, sonra hesap zincirini göster. Öğrencilerden her efektin vertex mi fragment mı ağırlıklı olduğunu tahmin etmelerini iste. Shader Graph örnek paketinin sürüm ve menü adını Unity 6000.3.28f1'de dersten önce kontrol et.

---
## Rebound: boyama shader'ından performans dersine
tür: vaka
süre: 3
ek: evet

- Oyunda her kitabın kirli ve temiz bir texture'ı vardır.
- Özel shader, bir render texture maskesine bakıp ikisini Lerp ile karıştırır.
- Fare nereyi sürerse, UV konumuna göre maskeye iz bırakır.
- Maskeyi her kare GPU'dan CPU'ya geri okumak oyunu oynanamaz hale getirirdi.
- Geliştirici kontrolü fırça kalkınca yapmış ve iki kareye bölmüş.

**Terimler**
- **render texture** — GPU'nun ekrana değil, yeniden kullanılabilen bir texture'a çizdiği hedef.
- **blit** — bir görüntüyü başka bir çizim hedefine kopyalama veya işleyerek aktarma işlemi.
- **GPU readback** — GPU'daki görüntü verisini CPU tarafına geri okuma işlemi.

**Vaka:** Boyanma yüzdesini her kare CPU'da saymak oyunu yavaşlatıyor. → **Çözüm:** Ağır kontrolü oyuncu fırçayı kaldırınca yap. İşi birkaç kareye böl. Tamamlanmış parçaları tekrar kontrol etme.

**Konuşmacı notu:**
Bu örneğin Rebound geliştiricisinin post-mortem yazısından geldiğini söyle. Rebound'un Shader Graph kullandığı doğrulanmadı; yalnız özel shader ve render texture yaklaşımı kesin. Buradaki ana ders yalnız shader tekniği değil, pahalı işi oyuncunun fark etmeyeceği ana saklamaktır.

---
## Shader tuzakları
tür: kontrol-listesi
süre: 3
ek: evet

- Material pembe görünüyor: shader projenin render pipeline'ıyla uyumlu mu, derleme hatası var mı, bak.
- Dissolve görünmüyor: alpha clipping açık mı?
- Vertex wave düz: mesh'te yeterli vertex var mı?
- Kodla verdiğin property değişmiyor: kodda Blackboard'daki Reference adını mı yazdın?
- Çok fazla keyword varsa shader variant sayısı çarpılarak büyür.
- Oyun web'e çıkacaksa özel shader'ı gerçek build'de erkenden dene.

**Terimler**
- **keyword** — shader içinde bir özelliği açıp kapatan derleme anahtarı.
- **shader variant** — keyword birleşimine göre derlenen shader sürümü.
- **shader stripping** — build'de kullanılmayan variant'ları çıkartma işlemi.
- **render pipeline** — sahnenin hangi çizim adımlarıyla ekrana geldiğini yöneten sistem.

**Konuşmacı notu:**
Pembe material'i “texture eksik” sanmanın yaygın olduğunu, önce pipeline ve Console'a bakılması gerektiğini söyle. On bağımsız aç/kapa keyword'ün 1024 birleşim üretebildiği kaynakta verilen örnektir; gereksiz anahtarların build'i büyüttüğünü anlat. WebGPU'nun Unity 6.3'te deneysel olduğunu, jam için güvenli hedefin WebGL2 olduğunu hatırlat.

# BÖLÜM: Arayüz, hareket ve görsel efektler

---
## Post Process
tür: bölüm
süre: 2

- Post process, sahne çizildikten sonra tüm görüntüye efekt uygular.
- Her material'i tek tek değiştirmeden sahneye ortak bir hava verir.
- Bloom parlak yerleri ışıldatır. Vignette ekran kenarını karartıp odağı ortaya çeker. Color grading ruh hâlini belirler.
- Jam'de hızlı sonuç verir. Fazlası görüntüyü bozar ve oyunu yavaşlatır.

**Terimler**
- **post process** — sahne çizildikten sonra tüm ekrana uygulanan efekt zinciri.
- **color grading** — görüntünün renk, kontrast ve tonlarını birlikte düzenleme işlemi.
- **URP** — mobil, web ve PC hedefleri için Unity'nin görüntü oluşturma hattı.

**Konuşmacı notu:**
Post process'i Instagram filtresi kadar basit görmemelerini, kare akışında gerçek bir maliyet taşıdığını söyle. Önce okunurluk ve atmosfer, sonra efekt sayısı düşünülür. Aynı sahneyi normal, hasarlı ve mola hâllerinde farklılaştırma fikrini kur.

---
## Volume dili
tür: terimler
süre: 3

- Global Volume her yerde etkilidir.
- Local Volume yalnız tanımlı bölgenin çevresinde etkilidir.
- Profile ayarları saklar. Override, tek tek efektleri tutar.
- Priority çakışmada hangisinin geçerli olacağını, Weight etkinin gücünü belirler.
- Blend Distance bölge geçişini yumuşatır.

**Terimler**
- **Volume** — aktif post-process efektlerini ve karışım kurallarını taşıyan component.
- **Volume Profile** — efekt ayarlarını saklayan asset.
- **Override** — profil içinde varsayılanı ezen tek efekt veya parametre.
- **Global Volume** — sahne boyunca kameraya etki eden Volume.
- **Local Volume** — belirli bir Collider bölgesinde etki eden Volume.
- **Priority** — birden çok Volume aynı ayarı değiştirince hangisinin öne çıkacağını belirleyen değer.
- **Weight** — Volume etkisini 0 ile 1 arasında çarpan değer.
- **Blend Distance** — Local Volume etkisinin sınır çevresinde yumuşakça karıştığı uzaklık.

**Konuşmacı notu:**
Global Volume'u sahnenin taban ruh hâli, Local Volume'u oda veya bölge farkı gibi anlat. Priority'nin “daha güçlü efekt” değil, çakışmada öncelik olduğunu ayır. Weight'i DOTween ile 0'dan 1'e taşımayı DOTween konusuna bağla.

---
## Atmosfer mikseri
tür: etkileşim
süre: 3

- Bloom parlak alanları, Vignette ekran kenarlarını etkiler.
- Color Adjustments pozlama, kontrast ve doygunluğu düzenler.
- Tonemapping, HDR (yüksek dinamik aralık) renkleri ekranın gösterebildiği aralığa sıkıştırır.
- Film Grain ve Chromatic Aberration'ı ölçülü kullan.

**Terimler**
- **Bloom** — parlak bölgelerin çevresine yumuşak ışık halesi ekleyen efekt.
- **Vignette** — ekranın kenarlarını karartan veya renklendiren efekt.
- **Color Adjustments** — pozlama, kontrast, filtre, ton ve doygunluk ayarları grubu.
- **Tonemapping** — geniş parlaklık aralığını ekranın gösterebildiği aralığa dönüştürme.
- **Film Grain** — görüntüye ince tanecik ekleyen efekt.
- **Chromatic Aberration** — renk kanallarını kenarlarda hafif ayıran lens efekti.
- **HDR** — 1'in üstünde parlaklık değerleri taşıyabilen geniş renk aralığı.

**Etkileşim:** Bir sahne görseli üzerinde “Vignette”, “Doygunluk”, “Kontrast”, “Bloom”, “Film tanesi” kaydırıcıları olsun. “Önce / Sonra” düğmesi, “Nötr”, “Cozy”, “Hasar”, “Gerilim” hazır ayar düğmeleri bulunsun. Her kaydırıcının yanında sayısal değer ve “Sıfırla” düğmesi gösterilsin. Bloom benzeri parlama yalnız görseldeki parlak alanlara uygulanmış gibi simüle edilsin.

**Konuşmacı notu:**
Hazır ayarlardan önce nötr görüntüyü kısa süre göster. Her preset'te hangi iki ayarın anlatıyı taşıdığını öğrencilere sordur. Sonunda tüm kaydırıcıları sona vurmanın değil, bir niyete hizmet eden az ayarın daha okunur olduğunu göster.

---
## Vaka: efekt görünmüyor
tür: vaka
süre: 2

- Kamerada post-processing'in açık olduğuna bak.
- Volume GameObject'inin layer'ı ile kameranın maskesini eşleştir.
- Profile içindeki parametre kutularının işaretli olduğuna bak.
- Local Volume ise Collider'ı ve bölgeyi kontrol et.
- Birden çok Volume varsa Priority değerlerini birbirinden farklı yap.

**Vaka:** Volume var, değerler değişiyor ama Game görünümünde hiçbir etki yok. → **Çözüm:** Sırayla bak: kamera, layer ve mask, profile içindeki override kutuları, Collider, Priority.

**Konuşmacı notu:**
Bu sırayı ezberletmek yerine ekranda yukarıdan aşağı uygula. İlk rastlanan neden çoğu zaman yanlış bağlantı veya işaretlenmemiş override'dır. Kamera Inspector'ındaki alanların tam konumunu 6000.3.28f1'de dersten önce kontrol et.

---
## Demo: Global, Local ve hasar darbesi
tür: demo
süre: 2

- Global Volume efektlerini tek tek aç ve kapat.
- Local Volume bölgesine gir; Blend Distance farkını göster.
- Bir tuşla override'ı aç ve kapat.
- Hasarda kırmızı vignette darbesini oynat.

**Demo:** `JamDemo/05_PostProcess` Global Volume, Bloom, Vignette, Color Adjustments, Tonemapping, Film Grain, Chromatic Aberration; Local Volume, Blend Distance, tuşla override ve kırmızı hasar vignette'i.

**Konuşmacı notu:**
Önce Global ve Local ayrımını yürüyerek görünür kıl. Rebound geliştiricisinin profiller arasında kendi cross-fade sistemini kullandığı kesin; ancak oyunun URP kullandığı bilinmiyor. Bu yüzden Rebound'u “profil geçişi fikri” olarak bağla, “URP Volume kullandı” deme.

---
## Post-process bütçesi
tür: kontrol-listesi
süre: 2

- Bloom'un kalite ayarını gereksiz yüksek tutma.
- Ucuz efektler: Bloom, Vignette, Color Adjustments, Tonemapping.
- Zayıf cihazlarda Depth of Field ve Motion Blur'u dikkatli kullan.
- Her tam ekran efekt GPU'nun piksel boyama gücünü (fill-rate) ve bellek bant genişliğini harcar.
- Web build'i gerçek tarayıcı ve hedef cihazda dene.

**Terimler**
- **Depth of Field** — odak dışındaki yakın veya uzak alanı bulanıklaştıran efekt.
- **Motion Blur** — hareketi ardışık görüntüler boyunca bulanıklaştıran efekt.
- **full-screen pass** — ekranın tamamını okuyup yeniden yazan çizim adımı.
- **fill-rate** — GPU'nun bir sürede boyayabildiği piksel miktarı.

**Konuşmacı notu:**
Web için kesin bir “şu kadar efekt” sayısı vermekten kaçın; kaynakta sayısal sınır doğrulanmadı. Aynı efektin güçlü masaüstü ile düşük güçlü tarayıcıda farklı maliyet taşıdığını anlat. Performans kararının editörde değil, build üzerinde ölçüldüğünü vurgula.

# BÖLÜM: Arayüz, hareket ve görsel efektler

---
## URP çizim sırası
tür: bölüm
süre: 2

- Kamera her şeyi tek seferde boyamaz.
- Objeler gruplara ayrılır ve belirli sırada çizilir.
- Depth buffer, hangi yüzeyin önde göründüğüne karar verir.
- Saydamlık ve tam ekran efektleri bu düzeni karmaşıklaştırır.

**Terimler**
- **draw call** — CPU'nun GPU'ya bir grup geometriyi çizmesi için verdiği komut.
- **depth buffer / Z-buffer** — her pikselde kameraya en yakın yüzeyin uzaklığını tutan tampon.
- **opaque** — saydam olmayan ve genellikle depth'e yazan yüzey.
- **transparent** — arkasındaki renkle karışan ve genellikle depth'e yazmayan yüzey.

**Konuşmacı notu:**
Bu bölümü teknik isim ezberi değil, hata ayıklama haritası olarak sun. Bir obje yanlış görünüyorsa “hangi sırada ve hangi bilgiyle çizildi?” sorusunu sordur. Opak ile saydamın neden aynı yöntemle sıralanmadığını açıklamaya hazırlan.

---
## URP'de bir karenin ana sırası
tür: anlatım
süre: 2
ek: evet

1. Culling ve shadow pass hazırlığı
2. Gerekli depth/normal ön geçişleri
3. Opaque objeler
4. Skybox
5. Transparent objeler
6. Post process ve final çıktı

**Terimler**
- **culling** — kameranın görmediği objeleri çizim listesinden çıkarma.
- **shadow pass** — ışığın gördüğü yüzeylerden gölge haritası üreten çizim adımı.
- **prepass** — ana çizimden önce depth veya normal gibi verileri hazırlayan geçiş.
- **Skybox** — sahnenin uzak arka planını oluşturan gökyüzü çizimi.
- **final blit** — tamamlanmış görüntüyü son hedefe aktaran adım.

**Konuşmacı notu:**
Bu sıra, yalnız etkin özelliklerin çalıştığı sade bir zihinsel modeldir. Deferred yolu gibi ayrıntıları ana akıştan ayır; jam için önce opak, gökyüzü, saydam ve post-process ilişkisini oturt. Culling'in çizim başlamadan önce listeyi daralttığını söyle.

---
## Kareyi katman katman kur
tür: etkileşim
süre: 3

- Adımları doğru sıraya diz.
- Her adım eklenince oluşan görüntüyü izle.
- Transparent katmanını Opaque'ten önce koyunca hatayı gör.
- Post process'i farklı noktaya taşıyıp sonucu karşılaştır.

**Etkileşim:** Solda sürüklenebilir kartlar: “Gölgeler”, “Depth hazırlığı”, “Opak objeler”, “Skybox”, “Saydam objeler”, “Post process”, “Son görüntü”. Sağda katmanlı sahne önizlemesi olsun. “Sonraki adım”, “Başa dön”, “Doğru sırayı göster” düğmeleri bulunsun. Alt bilgi alanında “Depth'e yazar”, “Depth'i test eder”, “Arkadan öne karışır”, “Tüm görüntüyü işler” açıklamaları seçilen karta göre değişsin.

**Konuşmacı notu:**
Öğrencilerin önce kendi sırasını kurmasına izin ver. Yanlış sırada sistemin neden bozulduğunu tek cümleyle açıklamalarını iste. Post-process kartını öne taşıdığında sonradan çizilen öğelerin neden efektten etkilenmediğini göster.

---
## Vaka: saydam objeler birbirini yiyor
tür: vaka
süre: 2

- Saydam yüzeyler genellikle depth'e yazmaz.
- Unity saydamları kameraya uzaklığına göre arkadan öne sıralar. İç içe yüzeylerde şaşabilir.
- Önce Sorting Priority ile sırayı kendin ver.
- Uygunsa yarı saydamlık yerine Alpha Clipping kullan.
- Gerekirse büyük objeyi daha küçük parçalara ayır.

**Terimler**
- **ZWrite** — shader'ın depth buffer'a değer yazıp yazmayacağını belirleyen ayar.
- **ZTest** — pikselin mevcut depth değerine göre görünür olup olmadığını sınayan işlem.
- **Sorting Priority** — aynı çizim grubundaki material'lerin sırasını etkileyen URP ayarı.
- **overdraw** — aynı pikselin bir kare içinde birden çok kez boyanması.

**Vaka:** Kamera dönünce iki saydam yüzey aniden yanlış sıraya geçiyor. → **Çözüm:** Önce Sorting Priority; uygunsa Alpha Clipping; yetmezse objeyi parçala ya da saydamlığı gözden geçir.

**Konuşmacı notu:**
Cam, saç, duman ve parçacık gibi genel sektör örneklerini ver; belirli bir oyuna teknik atfetme. Sorting Priority'nin her karmaşık iç içe geometriyi çözen sihirli düğme olmadığını söyle. Alpha Clipping'in yumuşak saydamlık vermediğini, pikseli ya tuttuğunu ya attığını hatırlat.

---
## Demo: Frame Debugger ile kareyi durdur
tür: demo
süre: 2

- Opaque, Skybox, Transparent ve post-process olaylarını sırayla gez.
- Bloom'u açıp kapat; çizim adımlarının (pass) değişimini izle.
- Saydam sıralama sorununu Sorting Priority ile düzelt.
- Etkisi görünmeyen adımı Render Graph Viewer'da ara.

**Demo:** `JamDemo/04_Shader` ve `JamDemo/05_PostProcess` sahnelerinde Frame Debugger ile çizim olayları; saydam material sırası ve post-process pass'leri.

**Terimler**
- **Frame Debugger** — tek bir karenin çizim olaylarını adım adım gösteren Unity aracı.
- **Render Graph** — URP çizim pass'lerini planlayan, gereksiz olanları atan ve uygun olanları birleştiren sistem.
- **Render Graph Viewer** — Render Graph pass ve kaynak ilişkilerini gösteren analiz aracı.
- **Injection Point** — özel bir pass'in kare akışında ekleneceği yer.

**Konuşmacı notu:**
Frame Debugger'da sonucu geriye sararak hangi olayda bozulduğunu bul. Render Graph'ın Unity 6.3 projelerinde varsayılan olduğunu ve eski `Execute` tabanlı Renderer Feature rehberlerinin çalışmayabileceğini söyle. Web build'e Frame Debugger bağlantısı doğrulanmadığı için çizim sorunlarını editörde teşhis et; dersten önce hedef projede araç menülerini kontrol et.

---
## Nerelerde takılabilirsiniz? (1/2): Tıklama ve arayüz
tür: anlatım
süre: 3

- 3D objeye tıklanmıyor → Üçü birlikte gerekir: Event System, kamerada Physics Raycaster ve objede Collider. Biri eksikse Unity uyarı vermez.
- Event Trigger listesinde fonksiyon görünmüyor → Fonksiyon public değildir; public yap.
- UI Builder'da kutu ekranı kaplıyor → UI Builder, Library'den sürüklenen Visual Element'e doğrudan Flex Grow 1 yazar. Bu değer stil dosyasındaki yüksekliği ezer. Çözüm: Inspector > Flex > Grow'a sağ tık > Unset seç. Viewport'ta kenarından sürükleyerek boyutlandırırsan öğeye doğrudan Width yazılır. Onu da aynı yolla Unset et.
- UI Builder sağlam dosyayı “invalid UXML” diyerek açmıyor → Bağlı dosyayı Unity dışında silersen ya da taşırsan eski hata işareti kalır. Project'te dosyaya sağ tık > Reimport seç. Dosyaları Explorer'dan değil, Unity'nin Project penceresinden sil ve taşı.
- Köşedeki UI yarım görünüyor → Game penceresinde Scale 1x'i aşınca görüntü yakınlaşır, kenarlar kesilir. Scale'i 1x'e çek; UI'a kenar boşluğu ver.

**Terimler**
- **Visual Element** — UI Builder ve UI Toolkit'te arayüzün her kutusunu temsil eden öğe.
- **Reimport** — Unity'de bir asset'i diskten yeniden okuyup içe aktarma işlemi.

**Konuşmacı notu:**
Tıklama için gereken üç parçayı göster; biri eksikken uyarı gelmediğine dikkat çek. Fonksiyonu public yapıp Event Trigger listesini tekrar aç. Kutunun Grow ve Width değerlerini Unset ile temizle. Sağlam dosyada kalan hata işaretini Reimport ile gider; Project içinden taşıma ve silmeyi göster. Game penceresinde Scale'i değiştir; kenar boşluğunu göster.

---
## Nerelerde takılabilirsiniz? (2/2): Ses, saydam, ışık ve materyal
tür: anlatım
süre: 3

- Animation Event çalışıyor ama ses yok → Sesi çalan bileşende ses listesi ya da Audio Source alanı boştur. Script hata vermeden sessiz kalır. Bu alanları doldur.
- Saydam obje yanlış objenin önüne çiziliyor → Saydamlar, obje merkezinin kameraya uzaklığına göre sıralanır. İçteki objeye Sorting Priority -1 veya dıştakine +1 ver.
- Local Volume (örneğin Sphere Volume) çalışmıyor gibi → Etkisi bölgedeki objelere değil, kameraya uygulanır. Kamera Collider'ın içine girince bütün ekran değişir. Local Volume'a Global Volume'dan yüksek Priority ver.
- Havadaki ışık huzmesi görünmüyor → URP'de hazır volumetrik ışık yok; HDRP'de var. Sahte ışık konisi ya da eklenti kullan.
- Materyal pembe görünüyor → Shader projenin render pipeline'ıyla uyumsuz. HDRP veya Built-in için yazılmış Shader, URP'de uyumsuz olabilir; URP sürümünü kullan.

**Terimler**
- **Animation Event** — animasyon kareine bağlı, belirli anda script fonksiyonunu çağıran olay.

**Konuşmacı notu:**
Ses listesi ve Audio Source alanını kontrol ederek sesi dene. İçteki saydam objenin Sorting Priority değerini -1 yap. Kamerayı Local Volume Collider'ının içine taşı; Priority farkını göster. URP'de sahte ışık konisini göster; HDRP'deki hazır volumetrik ışığı belirt. Pembe materyalde Shader'ı URP sürümüyle değiştir. Unity'de birçok hata sessizdir, Console boş kalır; önce gerekli parçaların hepsinin yerinde olup olmadığına bak.
