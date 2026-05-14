import { redirect } from 'next/navigation';

// Root redirects straight to the dashboard — no landing page needed
export default function RootPage() {
  redirect('/dashboard');
}
