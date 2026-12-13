# BÖLÜM: Unity

---
## Unity
tür: bölüm
süre: 1

- Unity'de sahneyi kuran nesneleri, onlara davranış veren component'leri ve aralarındaki bağı tanıyacağız.
- Hedef: editörde gördüğümüz her parçanın oyunda ne iş yaptığını okuyabilmek.

**Konuşmacı notu:**
Bu bölümde araç ezberlemek yerine Unity'nin temel düşünme biçimini kuracağımızı söyle. Nesne, davranış ve sahne ilişkisi netleşince editördeki diğer kavramların daha kolay yerine oturacağını vurgula.

---
## Kurulum kontrolü
tür: kontrol-listesi
süre: 1

- Unity Hub'da Unity 6.3 sürümünün `6000.3.x` dalını kur.
- Windows Build Support ve Web Build Support modüllerini ekle.
- Repoyu indir ve `JamDemo` klasörünü Hub'dan aç.
- İlk açılış paketleri içe aktarırken uzun sürebilir.
- Takılırsan Teams duyurusundaki kurulum adımlarını kontrol et.

**Konuşmacı notu:**
Sürüm ve modülleri dersten önce doğrulat. İlk açılış sürerken projeyi kapatmamalarını söyle.

---
## Editörde nereye bakıyorum?
tür: terimler
süre: 2

- **Scene** — sahneyi kurduğun ve nesneleri taşıdığın çalışma alanı.
- **Game** — oyuncunun kameradan göreceği oyun görüntüsü.
- **Hierarchy** — açık sahnedeki nesnelerin (GameObject) listesi. İç içe nesneler girintili görünür.
- **Inspector** — seçili nesnenin component'lerini ve ayarlarını gösteren panel.
- **Project** — projedeki model, ses, script gibi dosyaların (asset) listesi.
- **Console** — log, uyarı ve hataları gösteren panel; kırmızı hatada önce buraya bak.

**Konuşmacı notu:**
Önce `00_Menu` sahnesini açıp bu altı pencereyi işaret et. Scene ile Game'i karıştırmamak başlangıçta büyük zaman kazandırır. Hierarchy sahnede ne olduğunu, Project ise diskte ne olduğunu gösterir. Inspector seçime göre değişir; Console ise editörün sana ne anlatmaya çalıştığı yerdir.

---
## GameObject + Component + Transform
tür: anlatım
süre: 2

- GameObject, sahnedeki boş kaptır; davranışı component'lerden gelir.
- Transform, her GameObject'te bulunan konum, dönüş ve ölçek bilgisidir.
- Rigidbody nesneye fizik verir: düşer, itilir. Collider çarpışma şeklini tanımlar.
- Kendi yazdığın script de bir component'tir. Nesneye oyununa özel davranış verir.
- Bir nesne ne yapıyor diye merak edersen Inspector'daki component listesine bak.

**Terimler**
- **GameObject** — component'leri taşıyan temel sahne nesnesi.
- **Transform** — nesnenin konum, dönüş ve ölçek bilgisini tutan zorunlu component.
- **Rigidbody** — nesneyi fizik simülasyonuna katan component.
- **Collider** — nesnenin çarpışma sınırını tanımlayan component.

**Konuşmacı notu:**
Boş bir GameObject kendi başına hareket etmez, çarpışmaz ve görünmez. Inspector'da component ekledikçe nesne yetenek kazanır. Bu yaklaşım “oyuncu sınıfı her şeyi yapsın” yerine küçük parçaları birleştirmeyi teşvik eder. Güzel sanatlar öğrencileri bunu bir nesneye farklı araçlar takmak gibi düşünebilir.

---
## Yaşam döngüsünü adım adım yak
tür: etkileşim
süre: 4

- `Awake`: nesne yüklenince bir kez çalışır. Kendi değişkenlerini hazırlar.
- `OnEnable`: component her açıldığında çalışır. Olayları dinlemeye başlar.
- `Start`: ilk `Update`'ten önce bir kez çalışır.
- `FixedUpdate`: sabit aralıklarla çalışır. Fizik işleri buraya yazılır.
- `Update`: her karede çalışır. Oyuncu girdisi ve oyun mantığı buraya yazılır.
- `LateUpdate`: bütün `Update`'ler bittikten sonra çalışır. Kamerayı takip ettirmek için uygundur.

**Terimler**
- **MonoBehaviour** — bir C# script'inin GameObject'e component olarak takılmasını sağlayan taban sınıf.
- **Yaşam döngüsü** — Unity'nin belirli script fonksiyonlarını belirli anlarda çağırma düzeni.

**Etkileşim:** Solda “Nesneyi yükle”, “Etkinleştir”, “İlk kare”, “Fizik adımı”, “Yeni kare”, “Kapat” düğmeleri olsun. Sağda “Awake → OnEnable → Start → FixedUpdate → Update → LateUpdate → OnDisable” sırası bulunsun. Her düğmede çalışan adım sarı yansın; “Bir kez” ve “Tekrarlanır” etiketleri Türkçe görünsün. Sınıf önce sıradaki adımı tahmin etsin, sonra düğmeye basılsın.

**Konuşmacı notu:**
Bu sıra bir ezber sınavı değil; “bu işi ne zaman yapmalıyım?” sorusunun haritası. `GetComponent` ile kendi parçalarını `Awake` içinde bulmak iyi bir başlangıçtır. Olay aboneliğini `OnEnable` içinde kurup `OnDisable` içinde bırak. Farklı nesnelerin aynı yaşam döngüsü fonksiyonlarının kendi aralarındaki sırasına güvenme.

---
## Küçük component, açık sorumluluk
tür: vaka
süre: 3

- `Health` yalnız canı tutar ve değişimi duyurur.
- `DamageOnTouch` yalnız temas ettiği `Health` component'ine hasar verir.
- `Door` yalnız açılma davranışını bilir.
- UnityEvent: bağlantıyı Inspector'dan kurarsın. Kod bilmeyen biri de değiştirebilir.
- C# event: bağlantıyı kodla kurarsın. Hata varsa Unity derlerken yakalar.
- `[SerializeField] private`: alanı Inspector'da gösterir. Başka script'ler ona doğrudan dokunamaz.
- Bu slayt SOLID adlı tasarım ilkelerinden birini uygular: tek sorumluluk. Bir parçanın tek işi olur.

**Terimler**
- **SOLID** — yazılım tasarımında bilinen beş ilkenin baş harfleri. Bu slaytta yalnız ilki var: S, yani tek sorumluluk.
- **Tek sorumluluk** — bir parçanın tek ve açık bir işi olması ilkesi.
- **UnityEvent** — hangi fonksiyonun çağrılacağını Inspector'dan bağlayan olay türü.
- **C# event** — bir script "öldüm" gibi bir haber yayınlar. İlgilenen script'ler bunu kodla dinler.
- **SerializeField** — private alanı Inspector'da düzenlenebilir yapan etiket.

**Vaka:** Oyuncu hareketi, can, skor, kapı ve ses tek dev script'te; küçük değişiklik her yeri bozuyor. → **Çözüm:** Her davranışı tek işli bir component'e ayır. Olup biteni event ile haber ver.

**Konuşmacı notu:**
Her component diğer bütün component'leri tanırsa ayırmış görünürüz ama bağımlılık aynı kalır. `Health`, kapının varlığını bilmek yerine “öldüm” olayını yayınlar. Sanatçı Inspector'dan kapıyı bu olaya bağlayabilir; kod-kod bağlantısında C# event kullanılabilir. Böylece aynı `Health` daha sonra düşmanda veya kırılabilir bir sandıkta da işe yarar. SOLID'in ayrıntısına girmeyeceğiz. Bu küçük component fikrinin sektörde bu adla da geçtiğini bilmeleri yeterli.

---
## Demo: component ekle, davranış değişsin
tür: demo
süre: 4

- `00_Menu` üzerinden `01_ComponentMantigi` sahnesine geç.
- Input System ile hareket eden oyuncuyu ve `Health` component'ini göster.
- Basınç plakasıyla UnityEvent üzerinden `Door` aç.
- `DamageOnTouch` ile canı azalt; `Collectible` ile `ScoreCounter` değerini artır.
- Bir component'i devre dışı bırakıp nesnenin hangi yeteneği kaybettiğini sor.
- `GetComponent` ile bulduğun component'i her karede arama. Başlangıçta bir kez bul, sakla.

**Terimler**
- **Input System** — klavye, fare ve gamepad girdilerini tek yerden yöneten Unity paketi. "Zıpla" eylemine hem tuş hem gamepad düğmesi bağlayabilirsin.
- **GetComponent** — bir GameObject üzerindeki belirli component'i bulmaya yarayan çağrı.
- **Trigger** — fiziksel engel olmak yerine içine giriş ve çıkışı olay olarak bildiren collider alanı.

**Demo:** `JamDemo/00_Menu` sahne seçme menüsü; ardından `JamDemo/01_ComponentMantigi` oyuncu hareketi, can, temas hasarı, kapı, basınç plakası, toplanabilir nesne ve skor akışı.

**Konuşmacı notu:**
Önce sahneyi çalışır halde göster, sonra parçaları Inspector'dan tek tek kapat. Sınıfa “hangi component çıkarsa hangi davranış kaybolur?” diye sor. Kapının basınç plakasını tanımadığını, yalnız `Open` çağrısını aldığını göster. `GetComponent` sonucunu `Awake` içinde saklamak, her `Update` çağrısında yeniden aramaktan kaçınır.

---
## Tıklamayı hazır sistemle kur
tür: anlatım
süre: 2

- Üç parça gerekir: sahnede Event System, kamerada Physics Raycaster (tıklanan objeyi ışınla bulur), tıklanacak objede Collider.
- Event System için GameObject > UI > Event System yolunu izle.
- Kodsuz yol için objeye Event Trigger ekle.
- Add New Event Type > PointerClick > + yolunu izle, objeyi boş kutuya sürükle, fonksiyonu seç.
- Bu kurulum, UI Button'daki OnClick gibi çalışır.
- Fonksiyon listesinde yalnız public fonksiyonlar görünür.
- Kodla kurmak için script'e IPointerClickHandler ekle, OnPointerClick yaz; using UnityEngine.EventSystems ekle.
- Input System kullanan projede Event System'in modülü InputSystemUIInputModule olmalı.
- Inspector'da "Replace with InputSystemUIInputModule" düğmesi çıkarsa bas.
- Aynı sistem uGUI ve UI Toolkit tıklamalarını da yönetir.
- UI'ın üstüne tıklanınca tıklama arkadaki 3D objeye geçmez.
- Üstüne gelme, çıkma, basma, bırakma ve sürükleme olayları da hazır gelir.
- Üç parçadan biri eksikse uyarı çıkmaz. Tıklama sessizce çalışmaz.
- Ekranı kaplayan boş bir UI nesnesi tıklamaları kendine alır. Arkadaki obje tıklanmaz.

**Terimler**
- **Collider** — tıklanacak objede bulunması gereken bileşen.
- **InputSystemUIInputModule** — Input System kullanan projede Event System'in kullanması gereken modül.

**Konuşmacı notu:**
Önce üç parçanın yerini göster. Ardından Event Trigger ile kodsuz kurulumu ve IPointerClickHandler ile kodlu yolu anlat. Input System modülünü kontrol et. UI tıklamalarının arkaya geçmediğini ve diğer olayların hazır geldiğini belirt. Son olarak eksik bileşenlerin sessizce çalışmadığını ve boş UI nesnesinin tıklamaları alabileceğini hatırlat.

---
## Kendi tıklama script'in ne zaman?
tür: anlatım
süre: 2

- ClickRaycaster, bu projede kameraya takılan tek bir script'tir.
- İnternette bulamazsın. Yalnız bu projede var.
- Basılınca Physics.Raycast ile ışın atar. Işın bir objeye çarparsa o objedeki IClickable'ı çağırır.
- Tek bileşen olduğu için unutulacak parça yoktur.
- Sahneyi kodla kuruyorsan kurulum da sade olur.
- Katmanı, mesafeyi ve ışın tipini sen seçersin. Kalın ışın için SphereCast kullanabilirsin.
- Basılı tutma, çoklu dokunma ve oyuna özel filtreleri de sen yönetirsin.
- Hazır sistem (Event System), fare üstüne gelmeyi izlemek için sürekli ışın atar. Bu script yalnız tıklama anında atar. Jam ölçeğinde bu fark önemli değildir.
- Bu script UI'ı engellemez. HUD butonuna basınca arkadaki obje de tetiklenebilir.
- Bunu elle çözmen gerekir.
- Jamde hazır yolla başla. İhtiyaç doğarsa kendi script'ine geç.
- Demo projesi artık hazır yolu kullanıyor.
- ClickRaycaster karşılaştırma için projede duruyor. Sahnelerde kullanılmıyor.
- 03_DOTween sahnesinde Hierarchy'deki EventSystem objesini ve kameradaki Physics Raycaster'ı göster; ardından ClickRaycaster koduna kısaca bak.

**Terimler**
- **ClickRaycaster** — bu projede kameraya eklenen, basılınca Physics.Raycast atıp vurulan objedeki IClickable'ı çağıran bileşen.
- **IClickable** — ClickRaycaster'ın ışının vurduğu objede çağırdığı arayüz.

**Konuşmacı notu:**
ClickRaycaster'ın tek bileşenle kurulumunu ve sağladığı kontrolü anlat. Işın atma sıklığındaki farkın jam ölçeğinde önem taşımadığını belirt. UI engellemesinin elle çözülmesi gerektiğini ve sınıfın projeye özel olduğunu hatırlat. Hazır yolla başlama kuralını vurgula. Demonun hazır yolu kullandığını söyle. 03_DOTween sahnesindeki EventSystem objesini ve kameradaki Physics Raycaster'ı göster, ardından ClickRaycaster koduna kısaca bak.

---
## Prefab: yirmi kopyayı bir kez düzelt
tür: vaka
süre: 3

- Prefab, tekrar kullanılan GameObject şablonudur.
- Sahnedeki örnekler prefab'a bağlı instance'lardır.
- Prefab'ı değiştirirsen bağlı bütün instance'lar güncellenir.
- Override: tek bir instance'ta şablondan bilerek farklı bıraktığın değerdir.
- Prefab Variant: ana prefab'dan türeyen prefab'dır. Yalnız farklarını saklar, gerisini ana prefab'dan alır.
- Normal düşmandan kırmızı, hızlı bir variant üret; ortak davranışı ana prefab'da bırak.

**Terimler**
- **Instance** — bir şablondan sahneye yerleştirilmiş çalışan örnek.
- **Prefab override** — bir instance üzerinde ana prefab'dan farklı ayarlanan değer.
- **Prefab Variant** — başka bir prefab'dan türeyen ve yalnız farklarını saklayan prefab.

**Vaka:** Sahneye kopyalanan 20 düşmanın collider ayarı yanlış ve hepsi tek tek düzeltiliyor. → **Çözüm:** Ortak yapıyı prefab'da düzelt; hızlı kırmızı düşmanı Prefab Variant olarak tut.

**Konuşmacı notu:**
Prefab yalnız kopyalama kolaylığı değildir; ortak değişikliğin tek kaynağıdır. Variant kullanınca normal ve hızlı düşmanın ortak component yapısı aynı kalır. Yalnız hız ve görsel gibi farklar variant üzerinde override olur. Bir instance'taki rastgele override'ların neden güncelleme beklerken sürpriz çıkarabileceğini göster.

---
## Rigging: modele hareket edecek bir iskelet kur
tür: anlatım
süre: 3

- Rig, bir 3D modeli oynatmak için içine koyduğun iskelettir.
- Bone, iskeletin tek bir kemiğidir. Kemikler birbirine bağlanıp skeleton'u oluşturur.
- Skinning, modelin yüzeyini (mesh) kemiklere bağlar. Kemik oynayınca yüzey de oynar.
- Weight, yüzeydeki her köşenin hangi kemikten ne kadar etkileneceğini belirler.
- Mixamo demosunda şunu yapacağız: modeli yükle, iskelet noktalarını yerleştir, animasyonu seç, Unity için indir.

**Terimler**
- **rig** — bir modeli oynatmak için içine konan iskelet ve bağlantılar.
- **bone** — iskeletin tek bir kemiği.
- **skinning** — modelin yüzeyini (mesh) iskelete bağlama işlemi.
- **weight** — yüzeydeki bir köşenin her kemikten ne kadar etkilendiğini gösteren oran.

**Konuşmacı notu:**
Rig'i kuklanın içindeki iskelet gibi göster. Weight bozuksa dirsek ve diz çevresinin ezilebileceğini anlat. Dersten önce Mixamo'yu dene. Olmazsa demo projedeki hazır rigli karaktere geç.

---
## Humanoid mi, Generic mi?
tür: karşılaştırma
süre: 3

| Seçim | Nerede kullanılır? | Sonuç |
|---|---|---|
| Humanoid | İki kolu, iki bacağı ve başı olan karakter | Animasyonu başka insansı karaktere aktarabilirsin (retargeting) |
| Generic | Hayvan, araç, nesne veya farklı iskelet | Modelin kendi kemik yapısını olduğu gibi kullanır |

- Modeli seç. `Import Settings > Rig > Animation Type` alanından türü belirle.
- Avatar: Unity'nin animasyondaki kemiklerle modelin kemiklerini eşleştirdiği tablodur.
- Retargeting: bir karakter için yapılmış animasyonu başka bir insansı karakterde de oynatmaktır.

**Terimler**
- **Avatar** — Unity'nin animasyon sistemi için oluşturduğu iskelet eşlemesi.
- **retargeting** — bir animasyonu başka bir uyumlu karaktere aktarma işlemi.

**Konuşmacı notu:**
İnsansı karakterde animasyon paylaşılacaksa Humanoid ile başla. Hayvan, araç ve kapı gibi yapılar için Generic seç. İki farklı insansı karakterde aynı yürüyüşü göster. Avatar eşlemesi eksikse retargeting sonucunun bozulacağını vurgula.

---
## Keyframe ile küpü döndür
tür: uygulama
süre: 4

- Animation penceresi, bir özelliğin zaman içindeki değişimini kaydeder.
- Record'u aç, zaman çizgisinde bir ana git ve Rotation değerini değiştir.
- Unity o anda bir keyframe oluşturur.
- Dopesheet zamanlamayı, Curves ise değişimin hızını ve yumuşaklığını gösterir.
- İlk Animation Clip'i (kaydettiğin animasyon dosyası) oluşturunca Unity bir Animator component'i ve bir Animator Controller da oluşturur.
- Controller, clip'ler arasındaki geçişleri yönetir. İkisini de kontrol et.
- Küpü bir tur döndür ve clip'i döngüde oynat.

**Terimler**
- **keyframe** — bir özelliğin belirli andaki değerini saklayan anahtar kare.
- **Dopesheet** — keyframe'leri zaman satırlarında gösteren görünüm.
- **Curves** — değer değişimini eğri olarak gösteren görünüm.

**Konuşmacı notu:**
Animation ile Animator pencerelerini ayır. Önce iki keyframe ile sonucu üret. Sonra Curves görünümünde hızın nasıl değiştiğini göster. Animator Controller'ın otomatik oluşmasını dersten önce Unity 6.3 editöründe doğrula.

---
## Animation Event: doğru karede tepki ver
tür: anlatım
süre: 3

- Animation Event, clip'in belirli karesinde bir script fonksiyonu çağırır.
- Yürüyüşte ayak yere değdiği kareye adım sesi ekle.
- Çekiç temas ettiği karede ses, parçacık ve kamera sarsıntısı başlat.
- Event işaretçisini zaman çizgisinde doğru kareye yerleştir.
- Çağrılacak fonksiyon, Animator component'inin bulunduğu GameObject'teki bir script'te olmalıdır.

**Terimler**
- **Animation Event** — Animation Clip içinden belirli anda fonksiyon çağıran işaretçi.

**Konuşmacı notu:**
Event'i görsel hareket ile oyun tepkisini eşleştirmek için kullan. Çekiç daha hedefe varmadan sesi çalarsa etkinin zayıfladığını göster. Fonksiyon adı ile parametre tipi eşleşmelidir. Uyarı metnini ve fonksiyon görünürlüğünü dersten önce editörde dene.

---
## Blend Tree: animasyonları yumuşak karıştır
tür: anlatım
süre: 3

- Animator Controller, karakterin state'lerini (Idle, Walk gibi durumlar) ve aralarındaki transition'ları (geçişler) yönetir.
- Parameter, oyun kodundan gelen `Speed` gibi bir değeri Animator'a taşır.
- Transition'ın geçiş süresi yoksa animasyon bir anda değişir.
- Blend Tree birkaç animasyonu karıştırır. Karışım oranını Parameter değeri belirler.
- 1D tek Parameter kullanır. 2D iki Parameter kullanır.
- Jamde 1D ile yürüme ve koşmayı karıştırırsın. 2D ile ileri, geri, sağ ve sol hareketini karıştırırsın.

**Terimler**
- **Animator Controller** — state, transition ve Parameter akışını yöneten asset.
- **Parameter** — Animator davranışını oyun verisiyle kontrol eden değer.
- **Blend Tree** — birden çok animasyonu Parameter değerine göre karıştıran yapı.
- **Threshold** — her animasyonun, Parameter'ın hangi değerinde tam etkili olacağını belirleyen değer.

**Konuşmacı notu:**
Threshold değerlerinin Idle, Walk ve Run ağırlıklarını nasıl etkilediğini göster. Damping ile `Speed` değişimini yumuşat. 1D ve 2D yapıyı tek örnekle ayır. Compute Thresholds davranışını dersten önce editörde dene. Öğrenci sorarsa, script’in kurduğu Locomotion’un gizleme bayrağı kapalı olduğundan Project’te controller’ın oku altında göründüğünü söyle. Elle eklenen Blend Tree, state ve transition’lar gibi gizlidir; arayüzde görünürlük ayarı yoktur. Çalışma farkı yoktur; görünen blend tree’yi başka state’in Motion alanına sürükleyebilirsin.

---
## Demo: küpten karaktere animasyon
tür: demo
süre: 6

- `07_Animasyon` sahnesinde Animation penceresindeki keyframe'leri göster.
- Dönen küpte Dopesheet ile Curves görünümünü karşılaştır.
- Çekiç vuruşunda Event ile ses, parçacık ve kamera sarsıntısını tetikle.
- `08_Karakter` sahnesinde Idle ve Walk arasında geçiş yap.
- `08_Karakter` sahnesinde Blend Tree ile doğrudan geçişi karşılaştır.
- Aynı animasyonu ikinci Humanoid karakterde oynatarak retargeting'i göster.
- Generic modeli ve yürüyüşteki adım sesi Event'lerini karşılaştır.

**Demo:** `JamDemo/07_Animasyon` keyframe ve çekiç Event'i; ardından `JamDemo/08_Karakter` Humanoid, Generic, retargeting ve adım sesi akışı.

**Konuşmacı notu:**
Önce sonucu oynat, sonra Animation penceresini aç. Çekiç karesindeki Event'i kısa süre durdurup tepki zincirini göster. Karakter sahnesinde iki Humanoid modelin Avatar'larını karşılaştır. Generic modelde animasyon paylaşımının aynı biçimde çalışmadığını belirt.

---
## Scene: ortak dosya, ortak risk
tür: vaka
süre: 2

- Scene, menü ya da bölüm gibi GameObject düzenini tutan dosyadır.
- İki kişi aynı scene dosyasını değiştirirse Git ikisini birleştiremeyebilir. Buna çatışma denir.
- İşi prefab'lara böl. Kişileri farklı prefab'lara veya sahnelere ayır.
- Küçük değişiklikleri sık commit'le ve sık paylaş.
- Menü, oynanış ve test alanlarını ayrı scene'lerde tutmak çatışmayı azaltır.

**Terimler**
- **Scene** — oyunun belirli bir bölümündeki GameObject düzenini saklayan dosya.
- **Git çatışması** — iki değişikliğin aynı dosyanın aynı bölümünde otomatik birleşememesi.

**Vaka:** İki kişi aynı sahneyi düzenliyor; akşam değişiklikler Git'te çakışıyor. → **Çözüm:** İşi prefab'lara ve ayrı scene dosyalarına böl. Aynı dosyada aynı anda çalışma.

**Konuşmacı notu:**
Unity scene dosyası ekipte ortak bir darboğaz olabilir. Çözüm, hiç kimsenin scene'e dokunmaması değil; işi daha küçük asset'lere bölmektir. Sanatçı bir prefab üzerinde, programcı başka bir prefab veya test scene'i üzerinde çalışabilir. Sabah kimin hangi dosyaya sahip olduğunu söylemek, akşam zor bir birleştirmeden daha ucuzdur.

---
## Asset, ScriptableObject ve .meta
tür: anlatım
süre: 3

- Asset, Project penceresindeki model, doku, ses, prefab, script ve benzeri her dosyadır.
- ScriptableObject, sahnede nesne olmadan proje klasöründe duran bir veri dosyasıdır.
- Silah değerleri, bölüm ayarları veya ortak oyun durumu için kullanabilirsin.
- `.meta`, her asset'in yanında Unity'nin oluşturduğu dosyadır. İçinde asset'in kimlik numarası (GUID) ve import ayarları durur.
- Asset'i dosya gezgininden taşıma. Unity içinden taşı. `.meta` dosyalarını da Git'e ekle.
- Asset ile `.meta` ayrılırsa scene ve prefab'daki bağlantılar kopabilir.

**Terimler**
- **GUID** — Unity'nin bir asset'i yolu değişse bile tanımak için kullandığı benzersiz kimlik.
- **Import ayarı** — dışarıdan gelen asset'in Unity projesine nasıl dönüştürüleceğini belirleyen ayar.
- **Referans** — bir asset ya da component'in başka bir nesneyi işaret eden bağlantısı.

**Konuşmacı notu:**
Project penceresindeki her şey aynı tür değildir ama hepsi asset olarak yönetilir. ScriptableObject, aynı veriyi birçok scene ve prefab arasında paylaşmak için kullanışlıdır. Rebound geliştiricisi oyun durumu ve event yönetiminde ScriptableObject kullandığını yazmıştır. `.meta` dosyası görünmez bir ek değil; bağlantıların kimlik kartıdır.

---
## Paket nereden geliyor?
tür: karşılaştırma
süre: 2

| Kaynak | Ne bulursun? | Nasıl gelir? |
|---|---|---|
| Unity Registry | Unity'nin resmi paketleri | Package Manager içinden |
| Asset Store | Unity ve üçüncü taraf asset'ler | My Assets üzerinden |
| OpenUPM / Git adresi | Unity Registry'de olmayan topluluk paketleri | `+` menüsünden adresle |

- Package Manager, projedeki paketleri eklediğin, kaldırdığın ve incelediğin penceredir.
- Kaynağı bilmediğin paketi jam ortasında projeye ekleme.
- Paketin sürümünü ve render pipeline (çizim hattı) uyumunu başlamadan kontrol et.

**Terimler**
- **Package Manager** — Unity paketlerini yöneten editör penceresi.
- **Unity Registry** — Unity'nin resmi paket kayıt kaynağı.
- **Asset Store** — hazır asset ve araçların sunulduğu Unity mağazası.
- **OpenUPM** — topluluk Unity paketleri için kullanılan bağımsız kayıt kaynağı.

**Konuşmacı notu:**
“Paket” tek bir kaynaktan gelen tek bir ürün türü değildir. Input System gibi resmi paketler Unity Registry'de, DOTween gibi üçüncü taraf araçlar Asset Store'da bulunabilir. OpenUPM ve Git URL ile eklenen paketlerde bakım ve uyumluluk sorumluluğu daha çok ekibe kalır. Jam başlamadan temel paketleri kurup küçük bir build almak güvenli bir adımdır.

---
## Built-in, URP, HDRP
tür: karşılaştırma
süre: 2

| Render pipeline | Kısa tanım | Bu proje |
|---|---|---|
| Built-in | Unity'nin eski yerleşik çizim hattı | Kullanılmıyor |
| URP | Mobil, Web ve PC hedefli genel amaçlı hat | Unity 6.3 projesinin seçimi |
| HDRP (High Definition Render Pipeline, yüksek çözünürlüklü görüntü oluşturma hattı) | Yüksek görsel kaliteyi hedefleyen daha ağır hat | Jam kapsamı dışında |

- Render pipeline, sahnenin ekrana nasıl çizileceğini belirler.
- Başka pipeline için yapılmış material (yüzey görünümü) ve shader'lar (çizim programları) bu projede çalışmayabilir.

**Terimler**
- **Render pipeline** — sahnedeki veriyi ekrandaki kareye dönüştüren çizim sistemi.
- **URP** — Unity'nin genel amaçlı görüntü oluşturma hattı.
- **HDRP** — yüksek görsel kalite hedefleyen görüntü oluşturma hattı.
- **Built-in** — Unity'nin eski yerleşik render pipeline'ı.

**Konuşmacı notu:**
Pipeline seçimi yalnız görsel kalite düğmesi değildir; shader ve material uyumluluğunu etkiler. Bu demo Unity 6.3 ve URP kullanıyor. Jam ortasında pipeline değiştirmek geniş kapsamlı bir karar olur. Asset indirirken hangi pipeline için üretildiğine bakın.

---
## Vaka: Play Mode'da yaptım, kayboldu
tür: vaka
süre: 3

- Play Mode, oyunu editör içinde çalıştırdığın deneme durumudur.
- Play sırasında sahnede ve Inspector'da yaptığın değişiklikler, Stop'a basınca silinir.
- Denemek için değeri değiştir. Doğru değeri not al ve Stop'tan sonra uygula.
- Editörde Play Mode rengini belirgin yap. Play'de olduğunu hemen görürsün.
- Kalıcı düzenleme yapmadan önce Play düğmesinin açık olup olmadığını kontrol et.

**Terimler**
- **Play Mode** — oyunun Unity Editörü içinde çalıştırıldığı test durumu.
- **Inspector değeri** — seçili component'in Inspector üzerinden düzenlenen alanı.

**Vaka:** Hareket hızını Play sırasında ayarladın; Stop'a basınca eski değer geri geldi. → **Çözüm:** Play Mode'u deney alanı say, seçtiğin değeri Play sonrasında kalıcı olarak uygula.

**Konuşmacı notu:**
Bu tuzağı yalnız anlatma; hızı değiştirip Stop'a basarak canlı göster. Kaybolan değişiklik bir hata değil, Play Mode'un beklenen davranışıdır. Renk tonunu belirginleştirmek özellikle yorgun jam saatlerinde işe yarar. Bu slaytta genel bilgi olarak geçen kopyala-yapıştır kısayollarına güvenmeden temel alışkanlığı öğret.

---
# SÖZLÜK

- **Animation Event** — Animation Clip içinden belirli anda fonksiyon çağıran işaretçi.
- **Animator Controller** — Animation Clip'ler arasındaki durumları ve geçişleri yöneten asset.
- **Avatar** — Unity'nin animasyon sistemi için oluşturduğu iskelet eşlemesi.
- **bone** — iskeletin tek bir kemiği.
- **Curves** — animasyon değerlerinin zaman içindeki değişimini eğri olarak gösteren görünüm.
- **Dopesheet** — keyframe'leri zaman satırlarında gösteren görünüm.
- **Generic** — modelin kendi kemik yapısını olduğu gibi kullanan Unity animasyon türü.
- **Humanoid** — insansı iskeleti Avatar üzerinden eşleyen Unity animasyon türü.
- **keyframe** — bir özelliğin belirli andaki değerini saklayan anahtar kare.
- **retargeting** — bir animasyonu başka bir uyumlu karaktere aktarma işlemi.
- **rig** — bir modeli oynatmak için içine konan iskelet ve bağlantılar.
- **skeleton** — birbirine bağlı bone'lardan oluşan iskelet yapısı.
- **skinning** — modelin yüzeyini (mesh) iskelete bağlama işlemi.
- **SOLID** — yazılım tasarımında bilinen beş ilkenin baş harfleri; bu slaytta yalnız S, yani tek sorumluluk var.
- **weight** — yüzeydeki bir köşenin her kemikten ne kadar etkilendiğini gösteren oran.
