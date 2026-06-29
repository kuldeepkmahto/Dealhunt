import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
          <div className="max-w-md rounded-lg border border-white/10 bg-white/10 p-6 text-center shadow-glass">
            <h1 className="text-2xl font-bold">Something went sideways.</h1>
            <p className="mt-3 text-sm text-slate-300">
              Refresh the page and DealHunt will reload the latest demo data.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
