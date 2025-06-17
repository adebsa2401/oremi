// src/utils/web-push-config.ts
import webPush from 'web-push';

webPush.setVapidDetails(
    '<mailto:ton-email@example.com>',
    process.env.VAPID_PUBLIC_KEY!,
    process.env.VAPID_PRIVATE_KEY!
);

export default webPush;
