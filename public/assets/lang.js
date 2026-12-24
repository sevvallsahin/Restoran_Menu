(() => {
  const translations = {
    'SOFRADA GÜZEL BİR MOLA':'A DELICIOUS BREAK AT THE TABLE', 'İyi yemek,':'Good food,', 'güzel anlar.':'good moments.',
    'Özenle hazırlanan lezzetleri keşfedin, siparişinizi masanızdan kolayca oluşturun.':'Discover thoughtfully prepared dishes and order easily from your table.',
    'Menüyü keşfet':'Explore the menu', 'BİRLİKTE DAHA LEZZETLİ':'BETTER TOGETHER', 'Menümüz':'Our menu',
    'Canınız ne çekiyorsa, burada bir şey var.':'Whatever you are craving, there is something here for you.',
    'Menüde ara':'Search the menu', 'Menüde ara...':'Search the menu...', 'Ara':'Search', 'Tümü':'All',
    'Başlangıçlar':'Starters', 'Ana yemekler':'Main courses', 'Tatlılar':'Desserts', 'İçecekler':'Drinks',
    'Günün çorbası':'Soup of the day', 'Mevsim sebzeleri ve taze otlarla.':'With seasonal vegetables and fresh herbs.',
    'Çıtır kabak':'Crispy courgette', 'Sarımsaklı yoğurt ve dereotu ile.':'With garlic yoghurt and dill.',
    'Izgara köfte':'Grilled meatballs', 'Fırın patates ve köz sebzelerle.':'With roasted potatoes and vegetables.',
    'Mantarlı makarna':'Mushroom pasta', 'Krema, parmesan ve taze mantar.':'Cream, parmesan and fresh mushrooms.',
    'Akdeniz salatası':'Mediterranean salad', 'Mevsim yeşillikleri, peynir ve zeytin.':'Seasonal greens, cheese and olives.',
    'San Sebastian':'Basque cheesecake', 'Ormanı meyveleri sosuyla.':'With forest berry sauce.', 'Sütlaç':'Baked rice pudding',
    'Fırında, tarçın dokunuşuyla.':'Oven baked with a touch of cinnamon.', 'Ev yapımı limonata':'Homemade lemonade',
    'Taze limon ve nane ile.':'With fresh lemon and mint.', 'Türk kahvesi':'Turkish coffee', 'Geleneksel sunumuyla.':'Served in the traditional style.',
    'Kremalı mantar çorbası':'Creamy mushroom soup', 'Taze mantar ve krema ile.':'With fresh mushrooms and cream.', 'Domatesli fesleğenli makarna':'Tomato basil pasta', 'Domates sosu ve taze fesleğenle.':'With tomato sauce and fresh basil.', 'Tavuklu Akdeniz salatası':'Mediterranean chicken salad', 'Izgara tavuk, yeşillikler, peynir ve zeytin.':'Grilled chicken, greens, cheese and olives.', 'Izgara tavuk':'Grilled chicken', 'Izgara sebzeler eşliğinde.':'With grilled vegetables.', 'Antep fıstıklı cheesecake':'Pistachio cheesecake', 'Antep fıstığı ile hazırlanan cheesecake.':'Cheesecake made with pistachios.',
    'Menü':'Menu', 'Siparişlerim':'My orders', 'Yönetim':'Admin', 'Siparişim':'My order', 'Giriş yap':'Sign in', 'Çıkış':'Sign out',
    'LOKMA\'YA HOŞ GELDİNİZ':'WELCOME TO LOKMA', 'Tekrar merhaba.':'Welcome back.', 'Birlikte başlayalım.':'Let’s get started.',
    'Siparişlerinize devam etmek için giriş yapın.':'Sign in to continue with your order.', 'Sipariş oluşturmak için hesabınızı açın.':'Create an account to place an order.',
    'Adınız':'Your name', 'E-posta veya kullanıcı adı':'Email or username', 'E-posta':'Email', 'Şifre':'Password', 'Hesap oluştur':'Create account', 'Hesabınız yok mu?':'Don’t have an account?',
    'Kayıt olun':'Sign up', 'Zaten hesabınız var mı?':'Already have an account?', 'Giriş yapın':'Sign in',
    'MASANIZA DOĞRU':'ON ITS WAY TO YOUR TABLE', 'Siparişiniz':'Your order', 'Henüz bir ürün seçmediniz.':'You have not selected any items yet.',
    'Menüye dön':'Back to menu', 'Adet':'Quantity', '/ adet':'/ each', 'Sepeti güncelle':'Update cart',
    'Bir ürünü çıkarmak için adedini 0 yapın.':'Set the quantity to 0 to remove an item.', 'Toplam':'Total', 'Masa numarası':'Table number',
    'Örn. 12':'e.g. 12', 'Siparişi gönder':'Place order', 'Bu proje için hazırlanmış örnek sipariştir; gerçek ödeme alınmaz.':'This is a project demonstration; no real payment is taken.',
    'SİZİN İÇİN HAZIRLANIYOR':'PREPARED FOR YOU', 'Henüz siparişiniz yok.':'You have no orders yet.', 'Menüyü keşfedin.':'Explore the menu.',
    'Sipariş':'Order', 'Masa':'Table', 'Alındı':'Received', 'Hazırlanıyor':'Preparing', 'Servis edildi':'Served',
    'YÖNETİM PANELİ':'ADMIN DASHBOARD', 'Merhaba,':'Hello,', 'Siparişler':'Orders', 'Ürünler':'Dishes', 'Yeni ürün':'New dish',
    'Ürünü düzenle':'Edit dish', 'Ürün adı':'Dish name', 'Açıklama':'Description', 'Kategori':'Category', 'Fiyat (₺)':'Price (₺)',
    'Ürün fotoğrafı (JPEG, PNG, WebP; en fazla 2 MB)':'Dish photo (JPEG, PNG, WebP; max 2 MB)', 'Menüde göster':'Show on menu',
    'Kaydet':'Save', 'Düzenle':'Edit', 'Yeni ürün ekle':'Add a dish', 'Menüde':'On menu', 'Gizli':'Hidden', 'Durum':'Status',
    'Güncelle':'Update', 'Henüz sipariş yok.':'There are no orders yet.', 'Sayfa bulunamadı.':'Page not found.',
    'Güzel yemek, güzel anlar.':'Good food, good moments.', 'Öğrenci projesi · Gerçek ödeme alınmaz':'Student project · No real payment is taken',
    'Hesabınız oluşturuldu. Giriş yapabilirsiniz.':'Your account is ready. You can sign in.', 'E-posta veya şifre hatalı.':'Incorrect email or password.',
    'Çıkış yapıldı.':'You have signed out.', 'Ürün siparişinize eklendi.':'Item added to your order.', 'Siparişiniz alındı!':'Your order has been received!',
    'Sipariş durumu güncellendi.':'Order status updated.', 'Ürün kaydedildi.':'Dish saved.', 'Devam etmek için giriş yapın.':'Please sign in to continue.',
    'Ad, geçerli e-posta ve en az 8 karakterli şifre girin.':'Enter your name, a valid email and a password of at least 8 characters.',
    'Ürün bulunamadı.':'Dish not found.', 'Masa numarası girin ve siparişinize ürün ekleyin.':'Enter a table number and add items to your order.',
    'Sepetteki bir ürün artık mevcut değil.':'An item in your cart is no longer available.', 'Geçersiz durum.':'Invalid status.',
    'Ürün bilgilerini kontrol edin.':'Please check the dish details.', 'Görsel en fazla 2 MB olmalı.':'The image must be no larger than 2 MB.',
    'Yalnızca JPEG, PNG veya WebP görsel yükleyin.':'Upload a JPEG, PNG or WebP image.', 'Görsel kaydedilemedi.':'The image could not be saved.',
    'İşlem tamamlanamadı. Bilgilerinizi kontrol edin.':'The operation could not be completed. Check your details.',
    'Bu aramaya uygun ürün bulunamadı.':'No dishes match your search.', 'adet':'items', 'siparişe ekle':'add to order'
  };
  const translate = s => {
    let out=s;
    for (const [tr,en] of Object.entries(translations).sort((a,b)=>b[0].length-a[0].length)) out=out.split(tr).join(en);
    return out;
  };
  let lang='tr'; try { lang=localStorage.getItem('lokma-language') === 'en' ? 'en' : 'tr'; } catch (_) {}
  const apply = () => {
    document.documentElement.lang=lang;
    if(lang==='en') {
      const walk=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const nodes=[]; while(walk.nextNode()) nodes.push(walk.currentNode);
      for(const node of nodes) if(!node.parentElement.closest('script,style,textarea,option[data-user-content]')) node.nodeValue=translate(node.nodeValue);
      document.querySelectorAll('[placeholder],[aria-label]').forEach(el=>['placeholder','aria-label'].forEach(a=>{ if(el.hasAttribute(a)) el.setAttribute(a,translate(el.getAttribute(a))); }));
      document.title='Lokma | Restaurant Menu';
    }
    document.querySelectorAll('[data-language]').forEach(b=>{const active=b.dataset.language===lang;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});
  };
  document.addEventListener('DOMContentLoaded',()=>{apply();document.querySelectorAll('[data-language]').forEach(b=>b.addEventListener('click',()=>{try {localStorage.setItem('lokma-language',b.dataset.language);}catch(_){} location.reload();}));});
})();
