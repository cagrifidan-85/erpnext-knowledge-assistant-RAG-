# ERPNext Knowledge Assistant

ERPNext Knowledge Assistant, ERPNext bilgilerine doğal dilde erişim sağlamayı hedefleyen bir projedir. Proje şu anda başlangıç aşamasındadır: .NET API sağlık kontrolü sunar, React arayüzü API bağlantı durumunu gösterir ve PostgreSQL/pgvector için Docker Compose yapılandırması bulunur. Belge işleme, embedding üretimi, vektör arama ve sohbet/RAG akışı henüz uygulanmamıştır.

## Mevcut durum

- **API:** .NET 10 ASP.NET Core uygulaması; `/health` endpoint'i ve geliştirme ortamında OpenAPI belgesi sunar.
- **Frontend:** React + TypeScript + Vite; yükleniyor, sağlıklı ve bağlantı hatası durumlarını gösterir. Hata durumunda sağlık kontrolü yeniden denenebilir.
- **API bağlantısı:** Vite geliştirme sunucusu `/health` isteklerini `http://localhost:5141` adresine proxy'ler.
- **Veritabanı:** Docker Compose ile PostgreSQL ve pgvector konteyneri başlatılabilir. API henüz veritabanına bağlanmaz.
- **Uygulama katmanları ve testler:** Domain, Application ve Infrastructure projeleri ile unit/integration test projeleri başlangıç iskeletidir; işlevsel RAG davranışını kapsayan testler henüz yoktur.

## Teknoloji ve proje yapısı

- .NET SDK 10 (`global.json` içinde `10.0.405`)
- React, TypeScript ve Vite
- PostgreSQL + pgvector (Docker Compose)

```text
src/
  Api/             ASP.NET Core API
  Application/     Uygulama katmanı iskeleti
  Domain/          Alan modeli iskeleti
  Infrastructure/  Altyapı katmanı iskeleti
  Frontend/        React + TypeScript + Vite arayüzü
tests/
  UnitTests/
  IntegrationTests/
ErpKnowledgeAssistant.slnx
docker-compose.yml
```

## Gereksinimler

- Windows 10/11
- .NET SDK 10.0.405 veya `global.json` ile uyumlu bir SDK
- Node.js ve npm (Vite'ın desteklediği bir Node.js sürümü)
- Git
- İsteğe bağlı: Docker Desktop (PostgreSQL/pgvector için)

Kurulumları doğrulayın:

```powershell
dotnet --version
node --version
npm --version
git --version
docker --version
```

## API'yi çalıştırma

Depo kök dizininde HTTP profilini başlatın:

```powershell
dotnet run --project .\src\Api\Api.csproj --launch-profile http
```

API çalışırken kullanılabilen adresler:

- Sağlık kontrolü: <http://localhost:5141/health>
- Geliştirme ortamında OpenAPI: <http://localhost:5141/openapi/v1.json>

API terminalini açık bırakın. Durdurmak için `Ctrl+C` tuşlarına basın. HTTPS profili için:

```powershell
dotnet run --project .\src\Api\Api.csproj --launch-profile https
```

## Frontend'i çalıştırma

API'nin `http://localhost:5141` adresinde çalıştığından emin olun. İkinci bir terminalde:

```powershell
cd .\src\Frontend
npm install
npm run dev
```

Vite'ın terminalde bildirdiği yerel adresi açın (varsayılan olarak <http://localhost:5173>). Arayüz API'ye `/health` üzerinden erişir; API çalışmıyorsa bağlantı hatası gösterir. API'yi başlattıktan sonra arayüzde **Yeniden dene** seçeneğini kullanın.

Üretim derlemesini doğrulamak için:

```powershell
npm run build
```

## Derleme ve test

Komutları depo kök dizininde çalıştırın:

```powershell
dotnet restore .\ErpKnowledgeAssistant.slnx
dotnet build .\ErpKnowledgeAssistant.slnx
dotnet test .\ErpKnowledgeAssistant.slnx
```

Test projeleri şu anda başlangıç şablonlarını içerir; test komutlarının başarılı olması henüz uygulama davranışlarının doğrulandığı anlamına gelmez.

## PostgreSQL ve pgvector (isteğe bağlı)

Docker Compose, `POSTGRES_PASSWORD` ortam değişkeni tanımlı olduğunda `db` servisini başlatır. Parolayı sürüm kontrolüne eklemeyin. PowerShell'de:

```powershell
$env:POSTGRES_PASSWORD = "<guclu-parola>"
docker compose up -d db
```

Veritabanı yalnızca yerel makinede `127.0.0.1:5432` üzerinden erişilebilir. API ile veritabanı bağlantısı henüz yapılandırılmamıştır. Konteyneri durdurmak için:

```powershell
docker compose down
```
