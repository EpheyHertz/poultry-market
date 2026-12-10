'use client';

import { useCallback, useEffect, useState } from 'react';
import HomePage from '@/components/home/home-page';
import Navbar from '@/components/home/navbar';

export default function Page() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('pmk-dark');
    if (stored === 'true') setDark(true);
  }, []);

  const toggleDark = useCallback(() => {
    setDark((previous) => {
      const next = !previous;
      localStorage.setItem('pmk-dark', String(next));
      return next;
    });
  }, []);

  return (
    <HomePage
      dark={dark}
      navbar={<Navbar dark={dark} toggleDark={toggleDark} />}
    />
  );
}
