import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Button } from '../Button';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
          <h2 className="text-h3 text-brand-text-primary mb-4">Что-то пошло не так</h2>
          <p className="text-brand-text-secondary mb-6 max-w-md">Мы уже знаем о проблеме и работаем над ее устранением.</p>
          <Button onClick={() => window.location.reload()}>Перезагрузить страницу</Button>
          {process.env.NODE_ENV === 'development' && (
            <pre className="mt-8 p-4 bg-red-50 text-red-900 rounded text-left overflow-auto max-w-2xl text-xs">
              {this.state.error?.toString()}
            </pre>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
