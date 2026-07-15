'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import asianFamilySvg from '@/components/image/Asian family-rafiki.svg';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, Mail, Lock, Check } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<'email' | 'password' | null>(
    null,
  );

  const isEmailValid = /\S+@\S+\.\S+/.test(email);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulation d'une requête de connexion
    setTimeout(() => {
      login('fake-jwt-token-12345', {
        id: '1',
        name: 'Administrateur',
        email,
        role: 'admin',
      });
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="flex min-h-screen w-full bg-white font-sans text-black selection:bg-zinc-100 selection:text-black">
      <div className="flex w-full flex-col lg:flex-row">
        {/* Panneau gauche : Illustration globale pour l'authentification */}
        <div className="relative hidden flex-1 items-center justify-end bg-white p-10 lg:flex lg:pr-4 xl:pr-8">
          <Image
            src={asianFamilySvg}
            alt="Illustration famille"
            className="h-auto w-full max-w-[700px]"
            priority
          />
        </div>

        {/* Panneau droit : Contenu dynamique (Login, Register, Forgot Password) */}
        <div className="relative flex flex-1 flex-col justify-center px-8 py-12 sm:px-14 lg:pl-4 xl:pl-8 lg:pr-10">
          <div className="mx-auto lg:mx-0 w-full max-w-[600px] mt-12 sm:mt-0">
            <h1 className="mb-3 text-[60px] font-bold tracking-tight text-slate-900 leading-none">
              LogIn
            </h1>

            <h2 className="mb-3 mt-4 text-[32px] font-bold tracking-tight text-slate-900">
              Bienvenue sur SafeChild
            </h2>
            <p className="mb-10 text-sm leading-relaxed text-slate-500">
              Un espace centralisé pour gérer et sécuriser l&apos;environnement
              de votre famille à travers le monde.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="overflow-hidden rounded-xl bg-slate-50 border border-slate-100">
                {/* Champ Email */}
                <div
                  className={`flex items-center gap-4 px-5 py-3 transition-colors ${
                    focusedField === 'email'
                      ? 'border-b-2 border-blue-500 bg-white'
                      : 'border-b border-slate-200 bg-slate-50'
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
                      <Check className="h-3 w-3 text-white" strokeWidth={3} />
                    </span>
                  )}
                </div>

                {/* Champ Mot de passe */}
                <div
                  className={`flex items-center gap-4 px-5 py-3 transition-colors ${
                    focusedField === 'password'
                      ? 'border-b-2 border-blue-500 bg-white'
                      : 'border-b border-transparent bg-slate-50'
                  }`}
                >
                  <Lock
                    className={`h-5 w-5 flex-shrink-0 transition-colors ${focusedField === 'password' ? 'text-blue-500' : 'text-slate-400'}`}
                  />
                  <div className="flex-1">
                    <label
                      htmlFor="password"
                      className="block text-[11px] font-medium text-slate-400"
                    >
                      Mot de passe
                    </label>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setFocusedField('password')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full border-none bg-transparent p-0 text-base font-semibold text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-300 ${!showPassword ? 'tracking-widest text-lg' : ''}`}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="flex-shrink-0 text-slate-400 transition-colors hover:text-slate-700 focus:outline-none"
                    aria-label={
                      showPassword
                        ? 'Masquer le mot de passe'
                        : 'Afficher le mot de passe'
                    }
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Liens annexes */}
              <div className="mt-3 flex justify-end">
                <Link
                  href="/login/forgot_password"
                  className="text-xs font-semibold text-blue-500 transition-colors hover:text-blue-700 hover:underline"
                >
                  Mot de passe oublié ?
                </Link>
              </div>

              {/* Boutons d'action */}
              <div className="mt-8 flex gap-4">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="h-12 w-[160px] rounded-lg bg-[#4385F5] font-medium text-white shadow-sm transition-all hover:bg-blue-600 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    </div>
                  ) : (
                    'Se connecter'
                  )}
                </Button>
                <Link href="/register" passHref>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-12 w-[160px] rounded-lg border-none bg-white font-medium text-slate-600 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-900"
                  >
                    Créer un compte
                  </Button>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// Composant local pour réduire le code répétitif des boutons sociaux
function SocialButton({
  icon,
  bg,
  fill = '',
  label,
}: Readonly<{
  icon: React.ReactNode;
  bg: string;
  fill?: string;
  label: string;
}>) {
  return (
    <button
      type="button"
      aria-label={`Continuer avec ${label}`}
      className={`flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-all hover:shadow-md ${bg}`}
    >
      <svg className={`h-4 w-4 ${fill}`} viewBox="0 0 24 24">
        {icon}
      </svg>
    </button>
  );
}
