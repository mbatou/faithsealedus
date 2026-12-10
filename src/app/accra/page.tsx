import { redirect } from 'next/navigation';

// The Accra-only edition is retired: after the wedding everyone sees the whole
// week. Old links land on the home page.
export default function AccraHome() {
  redirect('/');
}
