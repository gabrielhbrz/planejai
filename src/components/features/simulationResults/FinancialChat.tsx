import { Bot, RotateCcw, Send, User } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import type { SimulationRecord } from '@/data/simulation.ts';
import { useFinancialChat } from '@/hooks/useFinancialChat.tsx';

interface FinancialChatProps {
  simulation: SimulationRecord;
}

export function FinancialChat({ simulation }: FinancialChatProps) {
  const { messages, isLoading, error, sendMessage, retry } = useFinancialChat(simulation);
  const [question, setQuestion] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading, error]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submittedQuestion = question.trim();
    if (!submittedQuestion || isLoading) return;

    setQuestion('');
    await sendMessage(submittedQuestion);
  };

  return (
    <section className="border-border mt-6 border-t pt-6" aria-label="Conversando com o Educador Financeiro">
      <div className="mb-4 flex items-center gap-2">
        <Bot className="text-primary" size={18} />
        <h2 className="text-foreground text-sm font-semibold">Conversando com o Educador Financeiro</h2>
      </div>

      <div className="max-h-72 space-y-4 overflow-y-auto pr-1 lg:max-h-80" aria-live="polite">
        {messages.length === 0 && (
          <p className="text-muted-foreground rounded-xl border border-dashed border-border px-4 py-3 text-sm">
            Tire uma dúvida sobre sua meta, orçamento ou próximos passos.
          </p>
        )}

        {messages.map((message) => {
          const isUser = message.role === 'user';
          return (
            <div key={message.id} className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
              {!isUser && (
                <span className="bg-muted-primary text-primary mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                  <Bot size={15} />
                </span>
              )}
              <p
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  isUser
                    ? 'bg-primary text-primary-foreground rounded-br-sm'
                    : 'bg-secondary-button text-foreground rounded-bl-sm'
                }`}
              >
                {message.content}
              </p>
              {isUser && (
                <span className="bg-secondary-button text-muted-foreground mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                  <User size={15} />
                </span>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2.5">
            <span className="bg-muted-primary text-primary flex h-7 w-7 items-center justify-center rounded-full">
              <Bot size={15} />
            </span>
            <div className="bg-secondary-button text-muted-foreground rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm">
              Educador Financeiro digitando...
            </div>
          </div>
        )}

        {error && !isLoading && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/5 px-3.5 py-3">
            <p className="text-sm text-red-500">{error}</p>
            <button
              type="button"
              onClick={() => void retry()}
              className="text-primary flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold hover:opacity-80"
            >
              <RotateCcw size={14} />
              Tentar novamente
            </button>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={(event) => void handleSubmit(event)}
        className="bg-card sticky bottom-0 mt-5 flex items-end gap-2 pt-1"
      >
        <label htmlFor="financial-question" className="sr-only">
          Faça uma pergunta ao Educador Financeiro
        </label>
        <textarea
          id="financial-question"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          placeholder="Quais são os investimentos mais seguros para aumentar minha renda?"
          rows={1}
          disabled={isLoading}
          className="bg-input text-foreground placeholder:text-muted-foreground focus:border-primary min-h-11 max-h-28 flex-1 resize-none rounded-xl border border-border px-3.5 py-3 text-sm outline-none transition-colors focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
        />
        <button
          type="submit"
          aria-label="Enviar pergunta"
          disabled={!question.trim() || isLoading}
          className="bg-primary text-primary-foreground flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </form>
    </section>
  );
}
