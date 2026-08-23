import { CheckCircle2, Clock3, Goal, SquareArrowOutUpRight, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import { PageHero } from '@/components/shared/PageHero.tsx';
import type { SimulationRecord } from '@/data/simulation.ts';
import { useSimulationStorage } from '@/hooks/useSimulationStorage.tsx';
import { parseCurrency } from '@/utils/currency.ts';
import { calcMonthlySavings } from '@/utils/simulation.ts';

function formatMoney(value: string | number) {
  const amount = typeof value === 'number' ? value : parseCurrency(value);
  return `R$ ${amount.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatDate(date?: string) {
  if (!date) return 'Data não informada';

  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(date));
}

function SimulationHistoryCard({
  simulation,
  onDelete,
}: {
  simulation: SimulationRecord;
  onDelete: (id: string) => void;
}) {
  const monthlySavings = calcMonthlySavings(simulation);
  const monthlyGoal = parseCurrency(simulation.goalAmount) / Number(simulation.goalDeadline || 1);
  const isOnTrack = monthlySavings >= monthlyGoal;

  return (
    <article className="bg-card border-border grid gap-5 rounded-2xl border p-5 shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md sm:grid-cols-[auto_minmax(150px,1.3fr)_repeat(3,minmax(110px,1fr))_auto] sm:items-center sm:gap-6 sm:px-6">
      <div className="bg-muted-primary text-primary flex h-11 w-11 items-center justify-center rounded-xl">
        <Goal size={21} />
      </div>

      <div className="min-w-0">
        <h2 className="text-foreground truncate font-semibold">{simulation.goalName}</h2>
        <p className="text-muted-foreground mt-1 text-xs">{formatDate(simulation.createdAt)}</p>
      </div>

      <div>
        <p className="text-muted-foreground text-[10px] font-semibold uppercase tracking-wide">
          Custo da meta
        </p>
        <p className="text-foreground mt-1 text-sm font-semibold">
          {formatMoney(simulation.goalAmount)}
        </p>
      </div>

      <div>
        <p className="text-muted-foreground text-[10px] font-semibold uppercase tracking-wide">
          Prazo
        </p>
        <p className="text-foreground mt-1 text-sm font-semibold">
          {simulation.goalDeadline} meses
        </p>
      </div>

      <div>
        <p className="text-muted-foreground text-[10px] font-semibold uppercase tracking-wide">
          Economia mensal
        </p>
        <p className="text-foreground mt-1 text-sm font-semibold">{formatMoney(monthlySavings)}</p>
      </div>

      <div className="border-border flex items-center justify-between gap-3 border-t pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
        <span
          className={`flex items-center gap-1.5 text-xs font-medium ${isOnTrack ? 'text-emerald-500' : 'text-amber-500'}`}
        >
          <CheckCircle2 size={15} />
          {isOnTrack ? 'No caminho' : 'Atenção'}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={`Excluir simulação ${simulation.goalName}`}
            className="cursor-pointer rounded-lg p-2 text-red-500 transition-colors hover:bg-red-500/10"
            onClick={() => onDelete(simulation.id)}
          >
            <Trash2 size={17} />
          </button>
          <Link
            to={`/resultado/${simulation.id}`}
            className="border-border text-foreground hover:bg-secondary-button flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors"
          >
            <SquareArrowOutUpRight size={14} />
            Ver detalhes
          </Link>
        </div>
      </div>
    </article>
  );
}

function EmptyHistory() {
  return (
    <div className="bg-card border-border flex flex-col items-center rounded-2xl border px-6 py-16 text-center shadow-sm">
      <div className="bg-muted-primary text-primary mb-4 flex h-14 w-14 items-center justify-center rounded-2xl">
        <Clock3 size={26} />
      </div>
      <h2 className="text-foreground text-lg font-semibold">Nenhuma simulação encontrada</h2>
      <p className="text-muted-foreground mt-2 max-w-sm text-sm">
        Crie uma simulação para acompanhar seus planos financeiros e consultar os insights depois.
      </p>
      <Link
        to="/"
        className="bg-primary text-primary-foreground mt-6 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-80"
      >
        Criar simulação
      </Link>
    </div>
  );
}

export function SimulationHistoryPage() {
  const { getSimulations, deleteSimulation } = useSimulationStorage();
  const [simulations, setSimulations] = useState<SimulationRecord[]>(() => getSimulations());

  const handleDelete = (id: string) => {
    deleteSimulation(id);
    setSimulations((current) => current.filter((simulation) => simulation.id !== id));
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <PageHero
        title="Histórico de simulações"
        subtitle="Acompanhe o histórico de seus planos financeiros."
      />

      {simulations.length === 0 ? (
        <EmptyHistory />
      ) : (
        <section className="flex flex-col gap-4" aria-label="Lista de simulações">
          {simulations.map((simulation) => (
            <SimulationHistoryCard
              key={simulation.id}
              simulation={simulation}
              onDelete={handleDelete}
            />
          ))}
        </section>
      )}
    </main>
  );
}
