import { describe, it, expect } from 'vitest';
import { devisFormSchema, contactFormSchema } from '@/lib/validations';

describe('Form Validations', () => {
  describe('Devis Form', () => {
    it('should validate correct devis data', () => {
      const validData = {
        type: 'bureaux' as const,
        surface: '200',
        frequency: 'hebdomadaire' as const,
        address: '54 rue Senouque',
        city: 'Buc',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '0123456789',
        consent: true,
        honeypot: '',
      };

      const result = devisFormSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('should reject invalid email', () => {
      const invalidData = {
        type: 'bureaux' as const,
        surface: '200',
        frequency: 'hebdomadaire' as const,
        address: '54 rue Senouque',
        city: 'Buc',
        name: 'John Doe',
        email: 'invalid-email',
        phone: '0123456789',
        consent: true,
        honeypot: '',
      };

      const result = devisFormSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject spam (honeypot filled)', () => {
      const spamData = {
        type: 'bureaux' as const,
        surface: '200',
        frequency: 'hebdomadaire' as const,
        address: '54 rue Senouque',
        city: 'Buc',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '0123456789',
        consent: true,
        honeypot: 'spam',
      };

      const result = devisFormSchema.safeParse(spamData);
      expect(result.success).toBe(false);
    });
  });

  describe('Contact Form', () => {
    it('should validate correct contact data', () => {
      const validData = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '0123456789',
        message: 'Test message here',
        consent: true,
        honeypot: '',
      };

      const result = contactFormSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('should reject without consent', () => {
      const invalidData = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '0123456789',
        message: 'Test message',
        consent: false,
        honeypot: '',
      };

      const result = contactFormSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });
});
