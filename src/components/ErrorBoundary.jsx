import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    handleRestart = () => {
        window.location.href = '/';
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
                    <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center">
                        <div className="inline-flex items-center justify-center p-4 bg-rose-50 rounded-full mb-6 text-rose-600">
                            <AlertTriangle className="w-12 h-12" />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900 mb-4 font-heading">Something went wrong</h1>
                        <p className="text-slate-500 mb-8">
                            We encountered an unexpected error. Don't worry, your adventure hasn't ended.
                        </p>
                        <button
                            onClick={this.handleRestart}
                            className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white py-4 rounded-2xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/30"
                        >
                            <RotateCcw className="w-5 h-5" /> Return to Home
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
