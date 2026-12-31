import { ProfileShell } from '@/components/profile/ProfileShell';

export default function MeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProfileShell>{children}</ProfileShell>;
}
