import Link from 'next/link';
import { LogoMark } from '@/components/Logo';

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-page p-6 text-center">
      <LogoMark className="h-16 w-16" />
      <h1 className="text-2xl font-bold text-ink">পাতাটি পাওয়া যায়নি · Page not found</h1>
      <Link
        href="/home"
        className="inline-flex min-h-[52px] items-center rounded-2xl bg-primary px-6 text-lg font-bold text-white hover:bg-primary-dark"
      >
        হোমে যান · Go home
      </Link>
    </main>
  );
}
