package com.nawaetu.app;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.ContentResolver;
import android.content.pm.PackageManager;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;

import androidx.annotation.RequiresApi;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Shows the web app's notifications on behalf of nawaetu.com. Prayer time alerts are moved onto an
 * "Adzan" channel that plays the full adhan of the muadzin the user chose, the same recording as the
 * web preview (public/audio/adzan-*.m4a); every other notification keeps the default channel.
 * Dismissing the notification or pressing a volume key stops the sound.
 */
public class DelegationService extends
        com.google.androidbrowserhelper.trusted.DelegationService {

    /** Muadzin ids from src/data/settings-data.ts (MUADZIN_OPTIONS), in the same order. The first is the default. */
    private static final String[] ADZAN_IDS = {"aaqib_azeez", "bagustris"};
    private static final int[] ADZAN_SOUNDS = {R.raw.adzan_aaqib_azeez, R.raw.adzan_bagustris};
    private static final String[] ADZAN_LABELS = {"Aaqib Azeez", "bagustris"};

    /**
     * Chrome builds the platform tag from the web notification's tag. The server tags prayer alerts
     * "prayer-<prayer>@<muadzin>" (src/lib/notifications/prayer-send.ts). The page's own in-app alert
     * ("prayer-Fajr") has no muadzin, because the page already plays the adhan itself.
     */
    private static final Pattern PRAYER_TAG = Pattern.compile("prayer-[a-z]+@([a-z0-9_]+)");

    @Override
    public boolean onNotifyNotificationWithChannel(String platformTag, int platformId,
            Notification notification, String channelName) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            return false;
        }
        Matcher match = platformTag == null ? null : PRAYER_TAG.matcher(platformTag);
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O || match == null || !match.find()) {
            return super.onNotifyNotificationWithChannel(platformTag, platformId, notification, channelName);
        }

        NotificationManager manager = getSystemService(NotificationManager.class);
        if (manager == null || !manager.areNotificationsEnabled()) return false;

        NotificationChannel channel = ensureAdzanChannel(manager, adzanIndex(match.group(1)));
        // The user can switch the channel off or change its sound in Android settings.
        if (channel.getImportance() == NotificationManager.IMPORTANCE_NONE) return false;

        Notification onAdzanChannel = Notification.Builder.recoverBuilder(this, notification)
                .setChannelId(channel.getId())
                .build();
        // Same tag and id as the default path, so Chrome can still cancel or replace it.
        manager.notify(platformTag, platformId, onAdzanChannel);
        return true;
    }

    static int adzanIndex(String muadzinId) {
        for (int i = 0; i < ADZAN_IDS.length; i++) {
            if (ADZAN_IDS[i].equals(muadzinId)) return i;
        }
        return 0;
    }

    /** A channel's sound cannot change after it is created, so a new recording needs a new channel id. */
    @RequiresApi(Build.VERSION_CODES.O)
    private NotificationChannel ensureAdzanChannel(NotificationManager manager, int index) {
        String channelId = "prayer_adzan_" + ADZAN_IDS[index] + "_v1";
        NotificationChannel existing = manager.getNotificationChannel(channelId);
        if (existing != null) return existing;

        NotificationChannel channel = new NotificationChannel(channelId,
                getString(R.string.adzanChannelName, ADZAN_LABELS[index]),
                NotificationManager.IMPORTANCE_HIGH);
        channel.setDescription(getString(R.string.adzanChannelDescription));
        Uri sound = Uri.parse(ContentResolver.SCHEME_ANDROID_RESOURCE + "://"
                + getPackageName() + "/" + ADZAN_SOUNDS[index]);
        channel.setSound(sound, new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build());
        channel.enableVibration(true);
        channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        manager.createNotificationChannel(channel);
        return channel;
    }
}
