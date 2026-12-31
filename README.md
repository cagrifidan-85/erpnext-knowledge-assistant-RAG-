# ERPNext Knowledge Assistant

ERPNext Knowledge Assistant için .NET 10 tabanlı API ve proje iskeleti. Mevcut API, sağlık kontrolü ve geliştirme ortamında OpenAPI belgesi sunar. RAG ve React akışı henüz geliştirme aşamasındadır.

## Proje yapısı

```text
src/
  Api/             ASP.NET Core API
  Application/     Uygulama katmanı
  Domain/          Alan modeli
  Infrastructure/  Altyapı ve veri erişimi
tests/
  UnitTests/
  IntegrationTests/
ErpKnowledgeAssistant.slnx
docker-compose.yml
```

## Gereksinimler

- Windows 10/11
- [.NET SDK 10.0.405 veya uyumlu bir sürüm](https://dotnet.microsoft.com/download/dotnet/10.0)
- Git
- PostgreSQL + pgvector için Docker Desktop

Kurulumları doğrulayın:

```powershell
dotnet --version
git --version
docker --version
```

## Derleme ve test

Komutları depo kök dizininde çalıştırın:

```powershell
dotnet restore .\ErpKnowledgeAssistant.slnx
dotnet build .\ErpKnowledgeAssistant.slnx
dotnet test .\ErpKnowledgeAssistant.slnx
```

Test projeleri şu anda başlangıç iskeletidir; uygulamanın gerçek davranışlarını kapsayan testler henüz eklenmemiştir.

## API'yi çalıştırma

HTTP profili:

```powershell
dotnet run --project .\src\Api\Api.csproj --launch-profile http
```

Varsayılan yerel adresler:

- Sağlık kontrolü: <http://localhost:5141/health>
- Geliştirme ortamında OpenAPI: <http://localhost:5141/openapi/v1.json>

Uygulamayı durdurmak için çalıştığı terminalde `Ctrl+C` tuşlarına basın. HTTPS profili için:

```powershell
dotnet run --project .\src\Api\Api.csproj --launch-profile https
```

## PostgreSQL ve pgvector

Docker Compose veritabanı için `POSTGRES_PASSWORD` ortam değişkeninin ayarlanmasını gerektirir. PowerShell oturumunda bir parola belirleyip veritabanını başlatın:

```powershell
$env:POSTGRES_PASSWORD = "<guclu-parola>"
docker compose up -d db
```

Veritabanı `127.0.0.1:5432` üzerinde dinler. Durdurmak için:

```powershell
docker compose down
```

## Çalışma önceliği

Önce Project 1 üzerinde çalışın. Project 2'nin dokümantasyonu hazır tutulabilir; ancak ilk projenin temel AI, RAG, API, React, veritabanı, test ve Docker akışı tamamlanmadan Project 2'ye geçmeyin.
