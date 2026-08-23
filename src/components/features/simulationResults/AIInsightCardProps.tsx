import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

import { useInsight } from '@/hooks/useInsight';
import { useSimulationStorage } from '@/hooks/useSimulationStorage.tsx';
import { Content } from '../insights/Content';
import { Error } from '../insights/Error';
import { FinancialChat } from './FinancialChat';

interface AIInsightCardProps {
  simulationId: string;
}

export function AIInsightsCard({ simulationId }: AIInsightCardProps) {
  const { insight, isLoading, error, fetchInsight } = useInsight(simulationId);
  const { getFormData } = useSimulationStorage();
  const simulation = getFormData(simulationId);

  return (
    <div className="bg-card order-2 flex max-h-[calc(100dvh-2rem)] min-h-0 flex-col overflow-hidden rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] lg:order-1 lg:col-span-2">
      <div className="mb-3 flex shrink-0 items-center gap-1.5">
        <span>✨</span>
        <span className="text-primary text-xs font-semibold uppercase tracking-widest">
          Insight Financeiro Personalizado
        </span>
      </div>

      {isLoading && (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <Skeleton
            count={10.5}
            baseColor="var(--color-skeleton-base)"
            highlightColor="var(--color-skeleton-highlight)"
            className="mb-3 flex rounded-lg"
            containerClassName="flex-1"
            inline
          />
        </div>
      )}
      {!isLoading && error && (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <Error
            simulationId={simulationId}
            message={error}
            onRetry={() => {
              fetchInsight(simulationId);
            }}
          />
        </div>
      )}
      {!isLoading && insight && !error && (
        <div className="min-h-0 flex-1 overflow-y-auto pr-1 [scrollbar-color:var(--border)_transparent]">
          <Content insight={insight} />
          {simulation && <FinancialChat simulation={simulation} />}
        </div>
      )}
    </div>
  );
}
