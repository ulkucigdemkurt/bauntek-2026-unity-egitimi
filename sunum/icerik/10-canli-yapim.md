# BÖLÜM: Canlı yapım: adım adım örnekler

---
## Canlı yapım: boş sahneden çalışan örneğe
tür: bölüm
süre: 1

- Her mini yapım tek başına uygulanabilir.
- En kısa ve en görsel örneklerden başlayacağız.
- Hedef, aynı adımları jamde tekrar edebilmek.

**Konuşmacı notu:**
Beklenen sonuç öğrencilerin hazır demoların arkasındaki küçük yapım adımlarını görmesidir.

---
## Küpü döndür, doğru anda sesi çal
tür: demo
süre: 5
video: video/14-ses.mp4
video: video/14-ses-sonuc.mp4 | Sonuç | ses

1. GameObject > 3D Object > Cube ile küp ekle. Window > Animation penceresini aç. CubeSpin adlı animasyon klibini oluştur ve Record'u aç.
2. İlk karede Rotation Y = 0, son karede Rotation Y = 360 kaydet.
3. Ses için hazır Footstep Audio bileşenini küpe ekle.
4. Footstep Audio üzerindeki Audio Source alanına aynı objedeki Audio Source'u sürükle.
5. Clips listesini aç ve boyutu 1 yap. Assets/JamDemo/ThirdParty/KenneyImpactSounds içinden bir footstep sesi sürükle.
6. Animation Event satırına sağ tıkla ve Add Animation Event seç. Function olarak Footstep seç. Animation Event, animasyonun seçtiğin karesinde bir fonksiyon çalıştırır.
7. Event Data alanlarına dokunma. Footstep fonksiyonunun ihtiyacı olan bilgiyi Unity kendisi verir.
8. Play'e bas. Dönüşü ve event anındaki sesi izle.

- Sık hata: Ses gelmiyorsa Clips listesi veya Audio Source alanı boş olabilir. Script hiçbir uyarı vermeden sessizce durur.

**Demo:** Küp dönerken Animation Event anında footstep sesi çalar.

**Konuşmacı notu:**
Footstep için Animation Event parametresini Unity verir; Event Data alanlarını değiştirme. Ses gelmezse Clips listesini ve Audio Source alanını kontrol et. Bu alanlar boşsa script hiçbir uyarı vermeden sessizce durur.
Yapım videosunda Animation penceresinde küpün Y dönüşü kaydediliyor, Footstep Audio ve klip bağlanıp Animation Event üzerinden Footstep seçiliyor. Tıklayınca sesli sonuç klibi açılıyor; Play'de küp dönüyor, event anında adım sesi çalıyor.
Yapım videosu **Play**’e basılmadan biter; **Play** sonucu ve ses alttaki sonuç klibindedir.

---
## UI Builder'da kayan can barı
tür: demo
süre: 4
video: video/15-can-bari.mp4

1. Window > UI Toolkit > UI Builder aç. Viewport'un sol üstünde File > New seç. File > Save As ile UXML'i (arayüzün yapı dosyası) kaydet.
2. StyleSheets panelinde + yanındaki oka bas. Create New USS seç, kaydet. USS stil dosyasıdır. Olmazsa Add new selector çalışmaz.
3. Library > Standard > Containers'dan iki Visual Element'i Viewport'a sürükle. İkincisini Hierarchy'de birincinin üstüne bırak (iç içe). İkisinde de Flex Grow = 1 değerini kaldır: Grow'a sağ tıkla, Unset seç. Kalırsa dış öğe dikeyde bütün alanı doldurur.
4. Dış öğeyi seç. Inspector > StyleSheet > Style Class List'e health-bar yaz, Add Style Class to List'e bas. İç öğeye health-fill ekle.

- Sık hata: Bar görünmüyorsa sınıfın öğeye eklendiğini kontrol et. Sınıf listesine noktasız, seçiciye noktalı yaz. Noktasız yazarsan öğe türü seçicisi olur ve hiçbir şeyi etkilemez.

**Konuşmacı notu:**
Videoda UI Builder'da UXML, USS açılıyor; iç içe iki Visual Element'e health-bar, health-fill sınıfları atanıp hover seçicisi yazılıyor.

---
## UI Builder'da kayan can barı (devam)
tür: demo
süre: 3
video: video/15-can-bari-sonuc.mp4

1. Add new selector'a .health-bar yaz, Enter'a bas. Seçici, stilin uygulanacağı öğeyi seçer. Sonra .health-bar için Size > Width 300 px, Height 24 px, Background > Color koyu gri yap.
2. .health-fill: Width 100 %, Height 100 %, Background > Color kırmızı. Transition Animations'ta Property "all", Duration 0.3 s, Easing Ease.
3. Add new selector'a .health-bar:hover .health-fill yaz, Enter'a bas. Bu seçici fare üstündeyken çalışır. Yalnız Width 30 % olsun. Transition Animations'a dokunma.
4. Sağ üstteki Preview'a bas (kapalıysa fare etkisi çalışmaz). Fare barın üstündeyken dolgu 0.3 saniyede %30'a kısalır, çekilince aynı sürede uzar. Çıkmak için tekrar bas.

- Sık hata: Geçiş tek yönde oynuyorsa Duration hover seçicisindedir. .health-fill seçicisine taşı. Süre her zaman geçerli kuraldan okunur. Hover kuralı fare çekilince kalkar.

**Demo:** Fare barın üstündeyken kırmızı dolgu yumuşakça kısalır, fare çekilince yumuşakça uzar ve arkada koyu gri boşluk görünür.

**Konuşmacı notu:**
Yedek olarak 02_UIToolkit sahnesindeki HUD'un hazır stil dosyasında .health__fill can barı kuralını açıp göster.
Sonuç klibinde fare barın üstüne gelince kırmızı dolgu yumuşakça kısalıyor.

---
## DOTween ile vuruş hissi
tür: demo
süre: 3
video: video/16-vurus.mp4

1. Temiz sahneye Cube ekle. Tıklanacak alan (Collider) kendiliğinden gelir.
2. GameObject > UI > Event System ekle. Main Camera'ya Physics Raycaster ekle. İkisi küpe tıklamayı algılar. Gerekirse Replace with InputSystemUIInputModule düğmesine bas.
3. Project > Create > Scripting > MonoBehaviour Script ile HitFeel oluştur. Kodu yapıştır, küpe ekle.

```csharp
using DG.Tweening;
using UnityEngine;

public class HitFeel : MonoBehaviour
{
    public void Hit()
    {
        transform.DOKill(true);
        transform.DOPunchScale(Vector3.one * .2f, .15f, 8, .5f);

        var cam = Camera.main.transform;
        cam.DOKill(true);
        cam.DOShakePosition(.15f, .3f, 10);
    }
}
```

**Konuşmacı notu:**
DOKill(true) yarım kalan tween'i önce bitirir. Bu olmazsa hızlı tıklamada küp yanlış ölçekte kalır, kamera kayar. Hit fonksiyonu küpün ölçeğini DOPunchScale ile, kamerayı DOShakePosition ile sarsar.
Yapım videosunda küpe Event Trigger ve Hit script'i bağlanıyor; DOKill, DOPunchScale ve DOShakePosition satırları yazılıyor.
Videodaki `DOTween` script adı, kütüphanenin kendi sınıfıyla çakışır. Öğrencilere `HitFeel` gibi başka bir ad verdir.

---
## DOTween ile vuruş hissi (devam)
tür: demo
süre: 2
video: video/16-vurus-sonuc.mp4

1. Küpte Event Trigger > Add New Event Type > PointerClick > + yolunu izle. Küpü boş kutuya sürükle. HitFeel > Hit seç. Hit public olmalı, yoksa listede görünmez.
2. Play'e bas, küpe tıkla: küp büyür, kamera sarsılır. Hızlı tıkla: ikisi yerine dönmeli.

**Demo:** Küp tıklanınca kısa süre büyür, kamera hafif sarsılır ve hızlı tıklamada ikisi de yerine döner.

**Konuşmacı notu:**
Sonuç klibinde küpe tıklayınca küp büyüyüp geri dönüyor ve kamera sarsılıyor.

---
## Global Volume ile atmosfer kur
tür: demo
süre: 3
video: video/17-volume.mp4
video: video/17-volume-sonuc.mp4

1. **GameObject > Volume > Global Volume** ile Global Volume ekle. Bu nesne, efektleri bütün sahneye uygular.
2. **Volume > Profile > New** ile profil oluştur.
3. **Add Override** ile (her override bir efekti ayarlar) **Chromatic Aberration**, **Lens Distortion** ve **Shadows Midtones Highlights** ekle. **Chromatic Aberration > Intensity** değerini `0.589` yap.
4. **Film Grain** ekle. **Type** listesini aç. **Intensity** ve **Response** değerlerini ayarla.
5. **Vignette** ekle. **Color** siyah, **Intensity** `0.218` olsun. Değiştirdiğin tüm parametrelerin sol kutularını işaretle.
6. **Lighting > Environment** içinde ortam ve gölge rengini mavi tonuna çek. **Other Settings** içinde **Fog** aç. Modu **Exponential Squared** yap. **Density** değerini yaklaşık `0.01` değerinden `0.089` değerine çıkar.
7. **Main Camera** arka plan rengini siyah yap. **Post Processing** kutusu açık olsun. **Game view** karanlık görünür.
8. **GameObject > Light > Spot Light** ekle. Işığı bir küpün üstüne taşı. **Inner / Outer Spot Angle** yaklaşık `36.3 / 57.6` olsun. **Intensity** `5.44`, **Range** `7.37` olsun. **Spot Light** nesnesinin **Light** bileşeninde **Shadow Type** değerini `Soft Shadows` yap.

**Demo:** Aynı sahnenin karanlık, sisli, kenarları hafif bozuk ve spot ışıklı görünümünü sonuç klibinde göster.

**Konuşmacı notu:**
Unity 6.3 URP sahnesinde birkaç küp ve ışık var.
Global Volume efektleri, sis ve Spot Light birlikte ayarlanıyor.
Sonuç klibinde sahne karanlık, sisli, kenarları hafif bozuk ve spot ışıklı görünüyor.
Efekt görünmezse kameradaki **Post Processing** kutusunu ve değiştirilen parametrelerin override kutularını kontrol et.
Videoda gölge açılmıyor; öğrencilere Shadow Type değerini Soft Shadows yapmalarını ayrıca söyle.

---
## Hazır su shader'ını okuyup ayarla
tür: demo
süre: 4
video: video/18-su.mp4

1. Unity 6.3 URP’de boş sahneyle başla. **Window > Package Manager** aç. Soldan **Shader Graph** seç. **Samples** sekmesinde **Production Ready Shaders** için **Import** seç. İçe aktarma tamamlanana kadar bekle.
2. **Project** penceresinde `Assets > Samples > Shader Graph > 17.3.0 > Production Ready Shaders > Scenes` klasörüne git. `URPProductionReadyShaders` sahnesini aç. Kök obje `LevelContent` adındadır.
3. **Scene view**’da zemin, kaya, hava durumu ve su bölümlerini gez. `LevelContent` altındaki su yüzeyi olan bir `Plane` objesini seç.
4. **Mesh Renderer** bölümündeki `WaterLake` materyalini incele. Shader, **Shader Graphs** altındaki bir su shader’ıdır. **Surface Inputs** bölümünü aç.
5. **Color** rengini açık krem `E5E9CE` değerinden açık mavi-gri `D7E2EC` değerine değiştir.
6. **DepthColor** rengini koyu zeytin `292A20` değerinden koyu lacivert `151625` değerine değiştir.
7. **OpaqueDepth** değerini `4` değerinden `12.7` değerine çıkar.

**Demo:** Suyun koyu, derin ve mavi görünümünü **Scene view**’da aynı açıdan önceki haliyle karşılaştır.

**Konuşmacı notu:**
Örneği dersten önce içe aktar ya da içe aktarma süresini önceden ölç.
`URPProductionReadyShaders` sahnesini aç.
Videoda değişen üç ayarı söyle: **Color**, **DepthColor**, **OpaqueDepth**.
**RippleScale** ve **RippleSpeed** videoda değişmedi. İstenirse **RippleSpeed** ayarını canlı dene.
**Scene Depth** ve **Fresnel Effect** videoda gösterilmiyor. İstenirse `WaterStream` graph’ında göster.
**Game view**’da su görünmüyor; kamera başka yere bakıyor. Karşılaştırmayı **Scene view**’da yap.
Yedek olarak `04_Shader` sahnesindeki elle yazılmış HLSL suyu göster.
Bu slaytta ayrı sonuç klibi yok.

---
## Mixamo karakterinde Idle'dan Walk'a geç
tür: demo
süre: 5
ek: evet

1. Karakteri Mixamo'ya yükle. Mixamo, Adobe'nin ücretsiz karakter ve animasyon sitesidir.
2. Otomatik rig (karakterin kemik iskeleti) için çene, bilekler, dirsekler, dizler ve kasık işaretçilerini yerleştir.
3. Animasyonu seç ve FBX (Filmbox, 3B model ve animasyon dosya biçimi) for Unity olarak indir.
4. FBX'i **Assets** içine al ve **Rig > Animation Type > Humanoid** seç.
5. `Idle` (bekleme) ve `Walk` (yürüme) clip'lerini **Animator Controller** içine koy.
6. `Idle` durumundan `Walk` durumuna geçiş kur ve **Play** ile izle.

**Demo:** Aynı Humanoid karakter önce beklesin, sonra yürüyüş animasyonuna geçsin.

**Konuşmacı notu:**
Kaynakta [T] veya [D] işaretli Mixamo, indirme ve Unity adımlarını dersten önce dene. Mixamo çalışmazsa demo projedeki hazır Kenney karakterine geç.
Bu slaydı bu derste atlıyoruz. Süre kalırsa veya isterseniz sonda bakarız.

---
## Tek cümleyle sahneye nesne eklet
tür: demo
süre: 3
ek: evet

1. Unity Editor'ı ve MCP ile bağlı agent'ı yan yana aç.
2. Agent'a şu tek isteği gönder.
3. “Boş sahneye bir Plane, üstüne kırmızı bir Cube ve sahneyi gören bir Camera ekle.”
4. Agent'ın sahnede oluşturduğu nesneleri **Hierarchy** içinde kontrol et.
5. **Console** penceresinde hata olmadığını doğrula.
6. Sahneyi kaydet ve sonucu **Game** view'da göster.

**Demo:** Tek istek cümlesi sahnede görülebilir ve düzenlenebilir nesnelere dönüşsün.

**Konuşmacı notu:**
Beklenen sonuç ajanın Unity sahnesini MCP üzerinden değiştirmesidir; bağlantıyı dersten önce dene, koparsa aynı isteği elle uygulayıp ajanın yapacağı adımları anlat. Bu demonun yedek videosu AI bölümündeki "Demo: Unity MCP'yi canlı bağla" slaytında; yedek video orada.
