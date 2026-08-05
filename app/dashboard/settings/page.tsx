
import ProfileCard from '@/components/settings/ProfileCard';
import NotificationToggles from '@/components/settings/NotificationToggles';

export default function SettingsPage() {
  return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
        <ProfileCard />
        <NotificationToggles />
    </div>
  );
}
