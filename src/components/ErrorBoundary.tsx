import { Component, type ReactNode } from "react";

/** Si una pantalla falla, la barra sigue funcionando y se ofrece una salida. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="wrap page" role="alert">
        <h1 className="page-title">Algo ha fallado en esta pantalla</h1>
        <p style={{ color: "var(--text-muted)", marginBottom: 20 }}>
          Tu progreso sigue guardado. Vuelve a cargar la página o entra en otra sección.
        </p>
        <button type="button" className="btn primary" onClick={() => window.location.reload()}>
          Volver a cargar
        </button>
      </div>
    );
  }
}
