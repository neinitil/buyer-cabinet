import React from 'react';
import {
  Check,
  Loader2,
  FileCheck2,
  Truck,
  Info,
  AlertCircle,
} from 'lucide-react';
import type { OrderData, ProcessingStageKey } from '../types/order';

interface StatusPipelineProps {
  order: OrderData;
}

interface StageDefinition {
  key: ProcessingStageKey;
  title: string;
  subtitle: string;
}

const STAGES: StageDefinition[] = [
  {
    key: 'received',
    title: 'Заявка получена',
    subtitle: 'Зарегистрирована в учётной системе',
  },
  {
    key: 'matching',
    title: 'Подбор товаров',
    subtitle: 'Поиск позиций у поставщиков и расчёт цен',
  },
  {
    key: 'proposal_ready',
    title: 'Предложение готово',
    subtitle: 'Все позиции оценены, счёт сформирован',
  },
  {
    key: 'in_delivery',
    title: 'Передано в отгрузку',
    subtitle: 'Оплата получена, комплектация на складе',
  },
];

export const StatusPipeline: React.FC<StatusPipelineProps> = ({ order }) => {
  const currentIndex = STAGES.findIndex(
    (stage) => stage.key === order.processingStage
  );

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Статус обработки заявки
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Процесс подбора товаров отделён от статуса оплаты счёта • Обновлено{' '}
            {order.updatedAt}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-700">
          <span>
            Подобрано позиций:{' '}
            <strong className="text-slate-900">
              {order.processedCount} из {order.totalCount}
            </strong>
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {STAGES.map((stage, idx) => {
            const isCompleted = idx < currentIndex;
            const isCurrent = idx === currentIndex;

            let dynamicSubtitle = stage.subtitle;
            if (stage.key === 'matching' && isCurrent) {
              dynamicSubtitle = `Подобрано ${order.processedCount} из ${order.totalCount}, в работе ${
                order.totalCount - order.processedCount
              } поз.`;
            }

            return (
              <div
                key={stage.key}
                className={`relative rounded-xl p-4 border transition-all ${
                  isCurrent
                    ? 'bg-indigo-50/70 border-indigo-300 ring-1 ring-indigo-200'
                    : isCompleted
                      ? 'bg-emerald-50/40 border-emerald-200'
                      : 'bg-slate-50/60 border-slate-200 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                      isCompleted
                        ? 'bg-emerald-600 text-white'
                        : isCurrent
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="w-4 h-4" />
                    ) : isCurrent && stage.key === 'matching' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : isCurrent && stage.key === 'in_delivery' ? (
                      <Truck className="w-4 h-4" />
                    ) : isCurrent && stage.key === 'proposal_ready' ? (
                      <FileCheck2 className="w-4 h-4" />
                    ) : (
                      idx + 1
                    )}
                  </span>

                  <span
                    className={`text-[11px] font-semibold uppercase tracking-wide ${
                      isCompleted
                        ? 'text-emerald-700'
                        : isCurrent
                          ? 'text-indigo-700'
                          : 'text-slate-400'
                    }`}
                  >
                    {isCompleted
                      ? 'Пройдено'
                      : isCurrent
                        ? 'Текущий этап'
                        : 'Далее'}
                  </span>
                </div>

                <div className="font-semibold text-sm text-slate-900">
                  {stage.title}
                </div>
                <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {dynamicSubtitle}
                </div>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-5 rounded-xl p-4 border flex items-start gap-3.5 ${
            order.requiresCustomerAction
              ? 'bg-amber-50/80 border-amber-200 text-amber-950'
              : 'bg-slate-50 border-slate-200 text-slate-800'
          }`}
        >
          {order.requiresCustomerAction ? (
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          ) : (
            <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <div className="text-sm font-semibold">
              {order.customerActionTitle}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {order.customerActionDescription}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
