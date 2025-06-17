import prisma from "@/lib/prisma";
import webPush from "@/lib/web-push-config";

export async function sendPushNotification(payload: { title: string; body: string; url?: string }) {
    try {
        const subscriptions = await prisma.pushSubscription.findMany();
        for (const sub of subscriptions) {
            try {
                await webPush.sendNotification(
                    { endpoint: sub.endpoint, keys: sub.keys },
                    JSON.stringify(payload)
                );
            } catch (error) {
                console.error('Erreur d’envoi:', error);
                await prisma.pushSubscription.delete({
                    where: { endpoint: sub.endpoint },
                });
            }
        }
    } catch (error) {
        console.error('Erreur notification:', error);
    }
}
