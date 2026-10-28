import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, ArrowLeft, Info, Mail } from 'lucide-react';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-slate-200/80 p-8 sm:p-10">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-navy-900 rounded-2xl flex items-center justify-center mx-auto text-teal-400 mb-4 shadow-md">
            <KeyRound className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">Password Recovery</h2>
          <p className="text-slate-500 text-sm mt-1">
            LifeBridge Secure Account Recovery Protocol
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Registered Email Address
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-slate-800 text-sm"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs leading-relaxed flex items-start gap-2.5">
              <Info className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
              <div>
                <strong>Design Thinking Lab Note:</strong> Automated outbound SMTP email delivery (e.g. SendGrid/Resend) requires third-party API credentials. In this local demonstration deployment, you can also change your password directly inside your Profile settings while logged in.
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm transition-colors shadow-md"
            >
              Verify Recovery Instructions
            </button>
          </form>
        ) : (
          <div className="text-center space-y-4">
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-800 text-sm">
              <p className="font-semibold">Recovery flow registered for {email}</p>
              <p className="text-xs text-teal-700 mt-1">
                If an account exists with this address, password reset tokens can be dispatched once an SMTP gateway is integrated in production.
              </p>
            </div>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-slate-500 hover:text-slate-800 underline"
            >
              Enter a different email
            </button>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <Link to="/login" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700">
            <ArrowLeft className="w-4 h-4" /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
