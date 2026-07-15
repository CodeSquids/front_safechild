'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import asianFamilySvg from '@/components/image/Asian family-rafiki.svg';
import { Button } from '@/components/ui/button';
import { Mail, Check, ArrowLeft } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState<'email' | null>(null);

  const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
    email,
  );

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulation d'une requête d'envoi d'email
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <div className="flex min-h-screen w-full bg-white font-sans text-black selection:bg-zinc-100 selection:text-black">
      <div className="flex w-full flex-col lg:flex-row">
        {/* Panneau gauche : Illustration */}
        <div className="relative hidden flex-1 items-center justify-center bg-white p-10 lg:flex">
          <Image
            src={asianFamilySvg}
            alt="Illustration famille"
            className="h-auto w-full max-w-[900px]"
            priority
          />
        </div>

        {/* Panneau droit : Formulaire */}
        <div className="relative flex flex-1 flex-col justify-center px-8 py-12 sm:px-14 lg:px-24">
          <div className="mx-auto w-full max-w-[600px] mt-12 sm:mt-0">
            {/* Bouton retour */}
            <Link
              href="/login"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour à la connexion
            </Link>

            {isSuccess ? (
              <div className="flex flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
                  <Check
                    className="h-10 w-10 text-emerald-500"
                    strokeWidth={3}
                  />
                </div>
                <h1 className="mb-4 text-[32px] font-bold tracking-tight text-slate-900">
                  Vérifiez vos emails
                </h1>
                <p className="mb-8 text-base leading-relaxed text-slate-500">
                  Nous avons envoyé un lien de réinitialisation de mot de passe
                  à l&apos;adresse{' '}
                  <span className="font-semibold text-slate-800">{email}</span>.
                </p>
                <Link href="/login" className="w-full">
                  <Button
                    type="button"
                    className="w-full rounded-xl bg-blue-500 py-6 text-[15px] font-semibold text-white shadow-sm transition-all hover:bg-blue-600 hover:shadow-md active:scale-[0.98]"
                  >
                    Retour à la connexion
                  </Button>
                </Link>
              </div>
            ) : (
              <>
                {/* Titre */}
                <h1 className="mb-3 text-[32px] font-bold tracking-tight text-slate-900">
                  Mot de passe oublié ?
                </h1>
                <p className="mb-10 text-sm leading-relaxed text-slate-500">
                  Ne vous inquiétez pas, ça arrive. Entrez l&apos;adresse email
                  associée à votre compte et nous vous enverrons un lien pour
                  réinitialiser votre mot de passe.
                </p>

                {/* Formulaire */}
                <form onSubmit={handleSubmit} className="flex flex-col">
                  <div className="overflow-hidden rounded-xl bg-slate-50 border border-slate-100">
                    {/* Email */}
                    <div
                      className={`flex items-center gap-4 px-5 py-3 transition-colors ${
                        focusedField === 'email'
                          ? 'border-b-2 border-blue-500 bg-white'
                          : 'border-b border-transparent bg-slate-50'
                      }`}
                    >
                      <Mail
                        className={`h-5 w-5 flex-shrink-0 transition-colors ${focusedField === 'email' ? 'text-blue-500' : 'text-slate-400'}`}
                      />
                      <div className="flex-1">
                        <label
                          htmlFor="email"
                          className="block text-[11px] font-medium text-slate-400"
                        >
                          Adresse email
                        </label>
                        <input
                          id="email"
                          type="email"
                          placeholder="nom@exemple.com"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full border-none bg-transparent p-0 text-base font-semibold text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-300"
                        />
                      </div>
                      {isEmailValid && (
                        <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500">
                          <Check
                            className="h-3 w-3 text-white"
                            strokeWidth={3}
                          />
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bouton d'envoi */}
                  <div className="mt-8">
                    <Button
                      type="submit"
                      disabled={isLoading || !isEmailValid}
                      className="w-full rounded-xl bg-blue-500 py-6 text-[15px] font-semibold text-white shadow-sm transition-all hover:bg-blue-600 hover:shadow-md focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100"
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <svg
                            className="h-5 w-5 animate-spin text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Envoi en cours...
                        </span>
                      ) : (
                        'Envoyer le lien de réinitialisation'
                      )}
                    </Button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
