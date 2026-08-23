import { useCallback, useEffect, useRef, useState } from 'react';

import type { SimulationRecord } from '@/data/simulation.ts';
import { getEducatorResponse } from '@/services/aiService.ts';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface UseFinancialChatResult {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  sendMessage: (question: string) => Promise<void>;
  retry: () => Promise<void>;
}

const getStorageKey = (simulationId: string) => `financial-chat:${simulationId}`;

export function useFinancialChat(simulation: SimulationRecord): UseFinancialChatResult {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem(getStorageKey(simulation.id));
    return saved ? (JSON.parse(saved) as ChatMessage[]) : [];
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pendingQuestion = useRef<string | null>(null);

  useEffect(() => {
    localStorage.setItem(getStorageKey(simulation.id), JSON.stringify(messages));
  }, [messages, simulation.id]);

  const askEducator = useCallback(
    async (question: string) => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getEducatorResponse(question, {
          goalName: simulation.goalName,
          goalAmount: simulation.goalAmount,
          goalDeadline: simulation.goalDeadline,
        });
        setMessages((current) => [
          ...current,
          { id: crypto.randomUUID(), role: 'assistant', content: response },
        ]);
        pendingQuestion.current = null;
      } catch {
        setError('Não consegui responder agora. Verifique sua conexão e tente novamente.');
      } finally {
        setIsLoading(false);
      }
    },
    [simulation],
  );

  const sendMessage = useCallback(
    async (question: string) => {
      const content = question.trim();
      if (!content || isLoading) return;

      pendingQuestion.current = content;
      setMessages((current) => [...current, { id: crypto.randomUUID(), role: 'user', content }]);
      await askEducator(content);
    },
    [askEducator, isLoading],
  );

  const retry = useCallback(async () => {
    if (pendingQuestion.current && !isLoading) {
      await askEducator(pendingQuestion.current);
    }
  }, [askEducator, isLoading]);

  return { messages, isLoading, error, sendMessage, retry };
}