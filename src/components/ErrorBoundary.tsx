import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Lỗi hiển thị giao diện:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white p-6 text-center text-[#111111]">
          <h1 className="font-display text-2xl font-bold">Đã có sự cố nhỏ khi tải trang</h1>
          <p className="mt-2 text-sm text-[#71717A]">
            Vui lòng tải lại trang để tiếp tục trải nghiệm.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-5 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white"
          >
            Thử lại
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
