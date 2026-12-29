import { Component, type ErrorInfo, type ReactNode } from "react";

/** Shown instead of a blank page when something breaks, or won't download. */
export default class ErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="grid min-h-dvh place-content-center justify-items-center gap-4 p-6 text-center">
        <h1 className="text-4xl">This page didn't load</h1>
        <p className="text-muted max-w-md text-lg">
          Reloading usually fixes it. Everything you've saved is safe.
        </p>
        <button
          type="button"
          className="btn btn-brand mt-2"
          onClick={() => window.location.reload()}
        >
          Reload
        </button>
      </div>
    );
  }
}
