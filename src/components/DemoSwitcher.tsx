import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import type { OrderData } from '../types/order';


interface DemoSwitcherProps {
  scenarios: OrderData[];
  activeId: string;
  onSelect: (scenarioId: string) => void;
}

export const DemoSwitcher: React.FC<DemoSwitcherProps> = ({
  scenarios,
  activeId,
  onSelect,
}) => {
  const current = scenarios.find((s) => s.scenarioId === activeId);

  return (
    <div className="bg-slate-900 text-slate-100 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-medium shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Демо-режим
            </span>
            <p className="text-xs sm:text-sm text-slate-300">
              Переключайте состояние заявки, чтобы оценить работу статусов:{' '}
              <span className="text-slate-400 hidden sm:inline">
                {current?.scenarioShortHint}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {scenarios.map((scenario) => {
              const isActive = scenario.scenarioId === activeId;
              return (
                <button
                  key={scenario.scenarioId}
                  type="button"
                  onClick={() => onSelect(scenario.scenarioId)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-400'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {scenario.scenarioLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
