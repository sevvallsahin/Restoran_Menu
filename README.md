# Lokma — Restoran Menüsü

IMS207 / IMS301 C3: Müşteri menüyü arar, sepetine ürün ekler ve masa siparişi verir. Yönetici ürünleri ve fotoğraflarını yönetir, siparişlerin durumunu alındı, hazırlanıyor veya servis edildi olarak değiştirir. Siparişler örnektir; gerçek ödeme alınmaz.

## Yerel kurulum (Docker)

1. Docker Desktop'ı kurup çalıştırın.
2. Bu klasörde terminal açıp `docker compose up --build -d` çalıştırın.
3. Tarayıcıda http://localhost:8080 adresini açın ve bir kullanıcı hesabı oluşturun.
4. Yönetici yapmak için aşağıdaki komutta e-posta adresini kendi kayıtlı adresinizle değiştirin:

```sh
docker compose exec db mysql -urestoran -prestoran_local restoran_menu -e "UPDATE users SET role='admin' WHERE email='EMAIL_ADRESINIZ';"
```

Ardından çıkış yapıp yeniden giriş yapın. Kapatmak için `docker compose down`. Veritabanı Docker biriminde, yüklenen görseller `public/uploads` klasöründe tutulur. Verileri silmek için `docker compose down -v` kullanılır; bu işlem geri alınamaz. `schema.sql` sadece yeni veritabanı ilk oluşturulurken otomatik yüklenir.

## Hosting'e kurulum

PHP 8.1+, PDO MySQL, fileinfo ve MySQL 8 uyumlu bir sunucu gereklidir. `database/schema.sql` dosyasını boş veritabanına aktarın. Web kökünü `public/` olarak ayarlayın ve sunucu ortam değişkenlerinde `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` tanımlayın. Ortam değişkenleri kullanılamıyorsa `config.example.php` dosyasını web kökünün bir üst klasöründe `config.local.php` adıyla oluşturup veritabanı bilgilerini girin; bu dosyayı GitHub deposuna koymayın. Sunucu üst klasöre yazmaya izin vermiyorsa `public/private/config.local.php` konumu kullanılabilir; önce `private/.htaccess` korumasını test ederek web erişiminin 403 olduğunu doğrulayın. `public/uploads` yazılabilir ve kalıcı olmalıdır. HTTPS açın, oturum çerezi güvenliğini etkinleştirin ve `uploads` altında PHP çalıştırılmasını engelleyin. Kayıt oluşturup veritabanında ilgili kullanıcının rolünü `admin` yapın, yeniden giriş yapın. Sunucudaki gizli bilgileri GitHub'a yüklemeyin.

Projeyi başka bir bilgisayarda **kurulum yapmadan** kullanmak için çalışan bir sunucuya yayınlamak gerekir; sadece GitHub deposu PHP ve MySQL çalıştırmaz. Yerel Docker kurulumu, sunucu çalıştırılan bilgisayarda gereklidir.

## Tablolar

`users`, `categories`, `dishes`, `orders`, `order_items`. Sipariş kalemleri ürün adı ve fiyatını sipariş anındaki haliyle saklar. Ürünler silinmek yerine menüden gizlenebilir; böylece geçmiş siparişler korunur.
