import { Component } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F7F8F5] px-4">
          <div className="w-full max-w-md rounded-lg border border-[#E6EAE5] bg-white p-8 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md border border-[#E7D0D0] bg-[#F8EFEF] text-[#783434]">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h1 className="mt-4 text-base font-semibold text-[#202923]">
              Unable to display this page
            </h1>
            <p className="mt-1.5 text-sm text-[#737D76]">
              An unexpected error occurred while rendering FileSure Company Search.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#173F35] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#285B4B]"
            >
              <RefreshCw className="h-4 w-4" />
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
