 # Halı Satış Uygulaması

  Halı satışı için geliştirilmiş full-stack web uygulaması. Spring Boot
  tabanlı REST API backend ve React/Vite tabanlı frontend'den oluşur.

  ## Teknoloji Yığını

  **Backend**
  - Java 21 + Spring Boot 3.5
  - Spring Security + JWT (kimlik doğrulama)
  - Spring Data JPA + MySQL (AWS RDS)
  - AWS S3 (resim yükleme)
  - Lombok, Maven

  **Frontend**
  - React 18
  - Vite
  - Axios

  ## Özellikler

  - Kullanıcı kaydı ve JWT tabanlı giriş
  - Halı listeleme, ekleme, güncelleme, silme (CRUD)
  - Sipariş oluşturma ve stok takibi
  - Resim yükleme (AWS S3)
  - Sipariş durum yönetimi

  ## Proje Yapısı

  halisatis/
  ├── hali-satis-backend/   # Spring Boot REST API
  └── hali-satis-frontend/  # React + Vite

  ## Kurulum

  ### Gereksinimler

  - Java 21+
  - Node.js 18+
  - MySQL veya AWS RDS bağlantısı
  - AWS hesabı (S3 bucket)

  ### Backend

  ```bash
  cd hali-satis-backend
  cp src/main/resources/application.properties.example
  src/main/resources/application.properties
  # application.properties içindeki ortam değişkenlerini doldurun
  ./mvnw spring-boot:run

  Frontend

  cd hali-satis-frontend
  npm install
  npm run dev

  API Endpoint'leri

  ┌────────┬────────────────────────────────┬──────────────────┬──────┐
  │ Method │            Endpoint            │     Açıklama     │ Auth │
  ├────────┼────────────────────────────────┼──────────────────┼──────┤
  │ POST   │ /api/auth/kayit                │ Kullanıcı kaydı  │ -    │
  ├────────┼────────────────────────────────┼──────────────────┼──────┤
  │ POST   │ /api/auth/giris                │ Giriş / JWT al   │ -    │
  ├────────┼────────────────────────────────┼──────────────────┼──────┤
  │ GET    │ /api/halilar                   │ Tüm halıları     │ -    │
  │        │                                │ listele          │      │
  ├────────┼────────────────────────────────┼──────────────────┼──────┤
  │ GET    │ /api/halilar/{id}              │ Halı detayı      │ -    │
  ├────────┼────────────────────────────────┼──────────────────┼──────┤
  │ POST   │ /api/halilar                   │ Halı ekle        │ JWT  │
  ├────────┼────────────────────────────────┼──────────────────┼──────┤
  │ PUT    │ /api/halilar/{id}              │ Halı güncelle    │ JWT  │
  ├────────┼────────────────────────────────┼──────────────────┼──────┤
  │ DELETE │ /api/halilar/{id}              │ Halı sil         │ JWT  │
  ├────────┼────────────────────────────────┼──────────────────┼──────┤
  │ POST   │ /api/siparisler                │ Sipariş oluştur  │ JWT  │
  ├────────┼────────────────────────────────┼──────────────────┼──────┤
  │ GET    │ /api/siparisler/kullanici/{id} │ Kullanıcı        │ JWT  │
  │        │                                │ siparişleri      │      │
  └────────┴────────────────────────────────┴──────────────────┴──────┘

  Ortam Değişkenleri

  application.properties dosyasını aşağıdaki şablona göre oluşturun:

  spring.datasource.url=jdbc:mysql://<HOST>:3306/<DB_NAME>
  spring.datasource.username=<DB_USER>
  spring.datasource.password=<DB_PASSWORD>

  aws.s3.bucket=<BUCKET_ADI>
  aws.s3.region=<REGION>
  aws.access-key=<AWS_ACCESS_KEY>
  aws.secret-key=<AWS_SECRET_KEY>
