import { useEffect, useState } from "react";

type HealthState =
  | { status: "loading" }
  | { status: "healthy" }
  | { status: "error"; message: string };

function App() {
  const [health, setHealth] = useState<HealthState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/health", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Sunucu HTTP ${response.status} yanıtı verdi.`);
        }

        setHealth({ status: "healthy" });
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setHealth({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "Sağlık kontrolü sırasında beklenmeyen bir hata oluştu.",
        });
      });

    return () => controller.abort();
  }, [attempt]);

  const retryHealthCheck = () => {
    setHealth({ status: "loading" });
    setAttempt((currentAttempt) => currentAttempt + 1);
  };

  const statusContent = {
    loading: {
      label: "Kontrol ediliyor",
      description: "API sağlık durumu kontrol ediliyor...",
      indicator: "status-indicator--loading",
    },
    healthy: {
      label: "Sağlıklı",
      description: "API çalışıyor ve istekleri yanıtlıyor.",
      indicator: "status-indicator--healthy",
    },
    error: {
      label: "Bağlantı hatası",
      description: "API sağlık kontrolü başarısız oldu.",
      indicator: "status-indicator--error",
    },
  }[health.status];

  return (
    <main className="page">
      <section className="status-card" aria-labelledby="page-title">
        <div className="brand-mark" aria-hidden="true">
          E
        </div>
        <p className="eyebrow">ERPNext Knowledge Assistant</p>
        <h1 id="page-title">Hoş geldiniz</h1>
        <p className="intro">
          ERPNext bilgi asistanınızın servis durumunu buradan takip edin.
        </p>

        <div
          className={`status-panel status-panel--${health.status}`}
          role="status"
          aria-live="polite"
        >
          <span
            className={`status-indicator ${statusContent.indicator}`}
            aria-hidden="true"
          />
          <div>
            <p className="status-label">{statusContent.label}</p>
            <p className="status-description">{statusContent.description}</p>
          </div>
        </div>

        {health.status === "error" && (
          <div className="error-details" role="alert">
            <p>{health.message}</p>
            <button type="button" onClick={retryHealthCheck}>
              Yeniden dene
            </button>
          </div>
        )}

        <p className="endpoint">API sağlık kontrolü · /health</p>
      </section>
    </main>
  );
}

export default App;
