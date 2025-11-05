import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  phone: z
    .string()
    .regex(/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/, 'Numéro de téléphone invalide'),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Vous devez accepter la politique de confidentialité',
  }),
  honeypot: z.string().max(0, 'Champ invalide'),
});

export const devisFormStep1Schema = z.object({
  type: z.enum(['copropriete', 'bureaux', 'commerce'], {
    message: 'Veuillez sélectionner un type',
  }),
});

export const devisFormStep2Schema = z.object({
  surface: z.string().min(1, 'Veuillez indiquer la surface'),
  frequency: z.enum(['quotidien', 'hebdomadaire', 'mensuel'], {
    message: 'Veuillez sélectionner une fréquence',
  }),
});

export const devisFormStep3Schema = z.object({
  address: z.string().min(5, 'Adresse invalide'),
  city: z.string().min(2, 'Ville invalide'),
});

export const devisFormStep4Schema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  phone: z
    .string()
    .regex(/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/, 'Numéro de téléphone invalide'),
  message: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Vous devez accepter la politique de confidentialité',
  }),
  honeypot: z.string().max(0, 'Champ invalide'),
});

export const devisFormSchema = z.object({
  type: z.enum(['copropriete', 'bureaux', 'commerce']),
  surface: z.string(),
  frequency: z.enum(['quotidien', 'hebdomadaire', 'mensuel']),
  address: z.string(),
  city: z.string(),
  name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  message: z.string().optional(),
  consent: z.boolean(),
  honeypot: z.string().max(0),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type DevisFormData = z.infer<typeof devisFormSchema>;
