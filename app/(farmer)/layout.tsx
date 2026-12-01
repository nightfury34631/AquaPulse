import { PhoneFrame } from '@/components/PhoneFrame';

/** All farmer screens share the phone frame (desktop) / full-screen layout (mobile). */
export default function FarmerLayout({ children }: { children: React.ReactNode }) {
  return <PhoneFrame>{children}</PhoneFrame>;
}
