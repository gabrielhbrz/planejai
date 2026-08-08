import { SimulationForm } from '@/components/features/simulation/Form.tsx';
import { SimulationHero } from '@/components/features/simulation/Hero.tsx';

export function SimulationFormPage() {
  return (
    <main className="mx-auto max-w-xl px-4 py-10 sm:py-10">
      <SimulationHero />
      <SimulationForm />
    </main>
  );
}
