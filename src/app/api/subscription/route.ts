// src/app/api/subscription/route.ts
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { generatePolicyNumber } from '@/lib/utils';
import { sendPushNotification } from '@/hooks/notification-push';

export async function POST(req: NextRequest) {
    try {
        const { id_number, productType, startDate, endDate } = await req.json();

        if (!id_number || !productType || !startDate) {
            return NextResponse.json({ error: 'Champs requis manquants' }, { status: 400 });
        }

        const user = await prisma.extractedData.findUnique({
            where: { id_number },
        });

        if (!user) {
            return NextResponse.json({ error: 'Utilisateur non trouvé' }, { status: 404 });
        }

        const policyNumber = generatePolicyNumber();

        const subscription = await prisma.subscription.create({
            data: {
                userId: user.id,
                productType,
                startDate: new Date(startDate),
                endDate: endDate ? new Date(endDate) : null,
                status: 'active',
                policyNumber,
            },
        });

        await sendPushNotification({
            title: 'Souscription réussie',
            body: `Votre assurance ${productType} (Police: ${policyNumber}) est active !`,
            url: '/dashboard',
        });

        return NextResponse.json({
            message: 'Souscription enregistrée',
            subscription,
        });
    } catch (error) {
        console.error('Erreur:', error);
        return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
    }
}
