import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';
import { devisFormSchema } from '@/lib/validations';
import { checkRateLimit } from '@/lib/rate-limit';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validation = devisFormSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: 'Données invalides', errors: validation.error.issues },
        { status: 400 }
      );
    }

    const data = validation.data;

    if (data.honeypot && data.honeypot.length > 0) {
      return NextResponse.json({ message: 'Spam détecté' }, { status: 400 });
    }

    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { message: 'Trop de demandes. Veuillez réessayer plus tard.' },
        { status: 429 }
      );
    }

    const emailContent = `
Nouvelle demande de devis reçue

Type de prestation : ${data.type}
Surface : ${data.surface} m²
Fréquence : ${data.frequency}

Adresse : ${data.address}
Ville : ${data.city}

Coordonnées du client :
Nom : ${data.name}
Email : ${data.email}
Téléphone : ${data.phone}

${data.message ? `Message :\n${data.message}` : ''}

---
Demande reçue le ${new Date().toLocaleString('fr-FR')}
    `.trim();

    await resend.emails.send({
      from: 'Mixao Devis <noreply@mixao.fr>',
      to: process.env.LEADS_TO || 'joaquim@mixao.fr',
      subject: `Nouvelle demande de devis - ${data.type}`,
      text: emailContent,
    });

    return NextResponse.json({ message: 'Demande envoyée avec succès' }, { status: 200 });
  } catch (error) {
    console.error('Erreur envoi email:', error);
    return NextResponse.json(
      { message: 'Erreur lors de l\'envoi de la demande' },
      { status: 500 }
    );
  }
}
