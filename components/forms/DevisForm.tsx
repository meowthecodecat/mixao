'use client';

import { useState } from 'react';
import { z } from 'zod';
import {
  devisFormStep1Schema,
  devisFormStep2Schema,
  devisFormStep3Schema,
  devisFormStep4Schema,
  type DevisFormData,
} from '@/lib/validations';

type Step = 1 | 2 | 3 | 4;

export function DevisForm() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<Partial<DevisFormData>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [startTime] = useState(Date.now());

  const updateFormData = (data: Partial<DevisFormData>): void => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const validateStep = (stepNumber: Step): boolean => {
    setErrors({});
    try {
      if (stepNumber === 1) {
        devisFormStep1Schema.parse({ type: formData.type });
      } else if (stepNumber === 2) {
        devisFormStep2Schema.parse({ surface: formData.surface, frequency: formData.frequency });
      } else if (stepNumber === 3) {
        devisFormStep3Schema.parse({ address: formData.address, city: formData.city });
      } else if (stepNumber === 4) {
        devisFormStep4Schema.parse({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          consent: formData.consent,
          honeypot: formData.honeypot || '',
        });
      }
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const nextStep = (): void => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(prev + 1, 4) as Step);
    }
  };

  const prevStep = (): void => {
    setStep((prev) => Math.max(prev - 1, 1) as Step);
  };

  const handleSubmit = async (): Promise<void> => {
    if (!validateStep(4)) {
      return;
    }

    const timeSpent = (Date.now() - startTime) / 1000;
    if (timeSpent < 2) {
      setErrors({ general: 'Soumission trop rapide. Veuillez réessayer.' });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch('/api/devis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Erreur lors de l\'envoi');
      }

      setSubmitSuccess(true);
    } catch (error) {
      setErrors({
        general: error instanceof Error ? error.message : 'Une erreur est survenue',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
        <svg
          className="w-16 h-16 text-green-500 mx-auto mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="text-2xl font-heading font-semibold text-green-900 mb-2">
          Demande envoyée avec succès !
        </h3>
        <p className="text-green-700">
          Nous vous contacterons dans les 24 heures pour discuter de votre projet.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  s <= step ? 'bg-accent-500 text-white' : 'bg-gray-200 text-gray-600'
                }`}
              >
                {s}
              </div>
              {s < 4 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    s < step ? 'bg-accent-500' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-gray-600">
          Étape {step} sur 4
        </p>
      </div>

      <div className="surface rounded-lg shadow-sm p-8">
        {step === 1 && (
          <Step1
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
            onNext={nextStep}
          />
        )}
        {step === 2 && (
          <Step2
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
            onNext={nextStep}
            onPrev={prevStep}
          />
        )}
        {step === 3 && (
          <Step3
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
            onNext={nextStep}
            onPrev={prevStep}
          />
        )}
        {step === 4 && (
          <Step4
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
            onSubmit={handleSubmit}
            onPrev={prevStep}
            isSubmitting={isSubmitting}
          />
        )}
      </div>
    </div>
  );
}

function Step1({
  formData,
  updateFormData,
  errors,
  onNext,
}: {
  formData: Partial<DevisFormData>;
  updateFormData: (data: Partial<DevisFormData>) => void;
  errors: Record<string, string>;
  onNext: () => void;
}) {
  const types = [
    { value: 'copropriete', label: 'Copropriété' },
    { value: 'bureaux', label: 'Bureaux' },
    { value: 'commerce', label: 'Commerce' },
  ] as const;

  return (
    <div>
      <h2 className="text-2xl font-heading font-semibold mb-6">Type de prestation</h2>
      <div className="space-y-3 mb-6">
        {types.map((type) => (
          <label
            key={type.value}
            className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
              formData.type === type.value
                ? 'border-accent-500 bg-accent-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <input
              type="radio"
              name="type"
              value={type.value}
              checked={formData.type === type.value}
              onChange={(e) => updateFormData({ type: e.target.value as DevisFormData['type'] })}
              className="mr-3 accent-accent-500"
            />
            <span className="text-lg font-medium">{type.label}</span>
          </label>
        ))}
      </div>
      {errors.type && <p className="text-red-600 mb-4">{errors.type}</p>}
      <button onClick={onNext} className="btn btn-primary w-full">
        Suivant
      </button>
    </div>
  );
}

function Step2({
  formData,
  updateFormData,
  errors,
  onNext,
  onPrev,
}: {
  formData: Partial<DevisFormData>;
  updateFormData: (data: Partial<DevisFormData>) => void;
  errors: Record<string, string>;
  onNext: () => void;
  onPrev: () => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-heading font-semibold mb-6">Surface et fréquence</h2>
      <div className="space-y-4 mb-6">
        <div>
          <label htmlFor="surface" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Surface approximative (m²)
          </label>
          <input
            type="text"
            id="surface"
            value={formData.surface || ''}
            onChange={(e) => updateFormData({ surface: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
            placeholder="Ex: 200"
          />
          {errors.surface && <p className="text-red-600 text-sm mt-1">{errors.surface}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Fréquence souhaitée
          </label>
          <div className="space-y-2">
            {[
              { value: 'quotidien', label: 'Quotidien' },
              { value: 'hebdomadaire', label: 'Hebdomadaire' },
              { value: 'mensuel', label: 'Mensuel' },
            ].map((freq) => (
              <label key={freq.value} className="flex items-center">
                <input
                  type="radio"
                  name="frequency"
                  value={freq.value}
                  checked={formData.frequency === freq.value}
                  onChange={(e) =>
                    updateFormData({ frequency: e.target.value as DevisFormData['frequency'] })
                  }
                  className="mr-2 accent-accent-500"
                />
                <span>{freq.label}</span>
              </label>
            ))}
          </div>
          {errors.frequency && <p className="text-red-600 text-sm mt-1">{errors.frequency}</p>}
        </div>
      </div>
      <div className="flex gap-4">
        <button onClick={onPrev} className="btn btn-outline flex-1">
          Précédent
        </button>
        <button onClick={onNext} className="btn btn-primary flex-1">
          Suivant
        </button>
      </div>
    </div>
  );
}

function Step3({
  formData,
  updateFormData,
  errors,
  onNext,
  onPrev,
}: {
  formData: Partial<DevisFormData>;
  updateFormData: (data: Partial<DevisFormData>) => void;
  errors: Record<string, string>;
  onNext: () => void;
  onPrev: () => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-heading font-semibold mb-6">Adresse</h2>
      <div className="space-y-4 mb-6">
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Adresse
          </label>
          <input
            type="text"
            id="address"
            value={formData.address || ''}
            onChange={(e) => updateFormData({ address: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
            placeholder="Ex: 54 rue Senouque"
          />
          {errors.address && <p className="text-red-600 text-sm mt-1">{errors.address}</p>}
        </div>
        <div>
          <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Ville
          </label>
          <input
            type="text"
            id="city"
            value={formData.city || ''}
            onChange={(e) => updateFormData({ city: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
            placeholder="Ex: Buc"
          />
          {errors.city && <p className="text-red-600 text-sm mt-1">{errors.city}</p>}
        </div>
      </div>
      <div className="flex gap-4">
        <button onClick={onPrev} className="btn btn-outline flex-1">
          Précédent
        </button>
        <button onClick={onNext} className="btn btn-primary flex-1">
          Suivant
        </button>
      </div>
    </div>
  );
}

function Step4({
  formData,
  updateFormData,
  errors,
  onSubmit,
  onPrev,
  isSubmitting,
}: {
  formData: Partial<DevisFormData>;
  updateFormData: (data: Partial<DevisFormData>) => void;
  errors: Record<string, string>;
  onSubmit: () => void;
  onPrev: () => void;
  isSubmitting: boolean;
}) {
  return (
    <div>
      <h2 className="text-2xl font-heading font-semibold mb-6">Vos coordonnées</h2>
      <div className="space-y-4 mb-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Nom complet *
          </label>
          <input
            type="text"
            id="name"
            value={formData.name || ''}
            onChange={(e) => updateFormData({ name: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
          />
          {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            value={formData.email || ''}
            onChange={(e) => updateFormData({ email: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
          />
          {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Téléphone *
          </label>
          <input
            type="tel"
            id="phone"
            value={formData.phone || ''}
            onChange={(e) => updateFormData({ phone: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
          />
          {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Message (optionnel)
          </label>
          <textarea
            id="message"
            rows={4}
            value={formData.message || ''}
            onChange={(e) => updateFormData({ message: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
          />
        </div>
        <div className="hidden">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.honeypot || ''}
            onChange={(e) => updateFormData({ honeypot: e.target.value })}
          />
        </div>
        <div>
          <label className="flex items-start">
            <input
              type="checkbox"
              checked={formData.consent || false}
              onChange={(e) => updateFormData({ consent: e.target.checked })}
              className="mt-1 mr-2 accent-accent-500"
            />
            <span className="text-sm text-gray-700">
              J&apos;accepte que mes données soient utilisées pour traiter ma demande de devis
              conformément à la{' '}
              <a href="/rgpd" className="text-brand-900 underline">
                politique de confidentialité
              </a>
              . *
            </span>
          </label>
          {errors.consent && <p className="text-red-600 text-sm mt-1">{errors.consent}</p>}
        </div>
      </div>
      {errors.general && (
        <p className="text-red-600 mb-4 p-4 bg-red-50 rounded-lg">{errors.general}</p>
      )}
      <div className="flex gap-4">
        <button onClick={onPrev} className="btn btn-outline flex-1" disabled={isSubmitting}>
          Précédent
        </button>
        <button
          onClick={onSubmit}
          className="btn btn-primary flex-1"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma demande'}
        </button>
      </div>
    </div>
  );
}
