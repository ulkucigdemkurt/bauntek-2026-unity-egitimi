# BÖLÜM: Kapanış

---
## Kapanış
tür: bölüm
süre: 1

- Son saatlerde yeni özellik eklemeyeceğiz. Oyunu, çıkacağı platformda sağlam çalışır hâle getireceğiz.
- Hedef: çalışan bir build, rahat okunan bir arayüz ve baştan sona oynanmış bir oyun döngüsü.

**Konuşmacı notu:**
Kapanışı yeni teknik ekleme zamanı değil, ürünü teslim edilebilir hâle getirme turu olarak çerçevele. Ekibin son enerjisini özellik çoğaltmaya değil, build ve oynanış kanıtına ayırmasını vurgula.

---
## Bir sonraki adım: küçük bir dikey dilim
tür: anlatım
süre: 2

- Oyundan tek bir döngü seç. Örnek: koş, topla, puan kazan.
- Ekrana bir bilgi koy. Örnek: can barı.
- Bir hareketi tween ile daha net göster.
- Önemli bir durumu shader ile vurgula. Örnek: hasar alan karakter kırmızı yansın.
- Bir Volume profiliyle sahnenin havasını kur.
- Build al ve başkasına oynat. Sonra oyunu genişlet.

**Terimler**
- **vertical slice** — oyunun temel oynanış, görsel, ses ve UI kalitesini küçük bir bölümde birlikte gösteren çalışır örnek.

**Konuşmacı notu:**
Kapanışı araç listesiyle değil, üretim sırasıyla yap. Öğrencilerden jam başlamadan önce hangi tek döngüyü kanıtlayacaklarını bir cümleyle yazmalarını iste. Son mesaj şu olsun: önce çalışan küçük dilim, sonra cila, sonra kapsam.

---
## Jam teknik kontrol paneli
tür: etkileşim
süre: 2

- Oynanacak sahneler Build Profile listesine eklendi.
- Oyun temiz açılıp baştan sona oynandı.
- Hedef platformda build alındı.
- UI farklı ekran oranlarında kontrol edildi.
- Efektler ve shader'lar build içinde görüldü.
- Bir yedek build teslim klasöründe duruyor.

**Etkileşim:** Tıklanabilir kutular: “Sahneler eklendi”, “Temiz açılış testi”, “Windows build”, “Web build”, “UI oran testi”, “Shader testi”, “Ses testi”, “Yedek build”. Üstte “Hazırlık: 0/8” sayacı ve “Tümünü sıfırla” düğmesi olsun. Son üç madde kalınca sarı “Teslimden önce tamamla”, hepsi bitince yeşil “Build hazır” mesajı gösterilsin.

**Terimler**
- **build** — Unity projesinin oyuncunun çalıştırabileceği çıktıya dönüştürülmüş hali.
- **Build Profile** — sahne listesi ve platform ayarlarını bir build hedefi için saklayan profil.

**Konuşmacı notu:**
Jamde build alma işinin son saate bırakılmaması gerektiğini vurgula. Listeyi “kanıt” olarak kullan: editörde çalışması, teslim edilebilir build olduğu anlamına gelmez. Her ekipten ilk çalışan build'i ne zaman alacağını netleştirmesini iste.

---
## En sık düşülen yedi hata
tür: kontrol-listesi
süre: 2

- Yalnız tek ekran boyutunda çalışan UI.
- Aynı nesneyi aynı anda oynatıp birbirini bozan tween'ler.
- Render pipeline uyumsuzluğu yüzünden pembe görünen material.
- Gereğinden fazla shader variant.
- Volume'da işaretlenmemiş override kutusu ya da yanlış mask. Efekt görünmez.
- Saydam yüzeylerde yanlış çizim sırası ve gereksiz üst üste çizim (overdraw).
- İlk build'i teslim saatinde almak.

**Konuşmacı notu:**
Her hatayı çözüm adıyla eşleştir: Flexbox, Kill/SetLink, URP shader, variant azaltma, Volume teşhis sırası, Sorting Priority/Alpha Clipping ve erken build. Ekiplerden kendilerine en yakın iki riski seçmelerini iste. Bu listeyi oyunun kapsamına göre küçültmeleri gerektiğini söyle.

---
## Sorular ve teşekkürler
tür: kapanış
süre: 2

- Sorularınızı alalım.
- Katkıları için Elbruz Nart Şuruh ve Hüseyin Güneş'e teşekkürler.
- Repo: https://github.com/Dioganos/bauntek-2026-unity-egitimi
- Jam teslimi 22 Aralık 2026.
- Takılırsanız grupta sorun.

**Konuşmacı notu:**
Sorular için kısa süre bırak. Repo bağlantısını ve grup desteğini tekrar göster.
