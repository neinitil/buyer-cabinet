import React, { useMemo, useState } from 'react';
import {
  Search,
  CheckCircle2,
  Clock,
  Truck,
  ArrowRight,
  PackageSearch,
} from 'lucide-react';
import type { OrderItem } from '../types/order';
import { formatKopecksToRub } from '../utils/format';

interface OrderItemsSectionProps {
  items: OrderItem[];
}

type FilterType = 'all' | 'matched' | 'pending';

export const OrderItemsSection: React.FC<OrderItemsSectionProps> = ({
  items,
}) => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const matchedCount = useMemo(
    () => items.filter((i) => i.status === 'matched').length,
    [items]
  );
  const pendingCount = items.length - matchedCount;

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (filter !== 'all' && item.status !== filter) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.clientName.toLowerCase().includes(q) ||
        (item.supplierName && item.supplierName.toLowerCase().includes(q)) ||
        (item.supplierSku && item.supplierSku.toLowerCase().includes(q))
      );
    });
  }, [items, filter, searchQuery]);

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Товарные позиции заявки
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Сопоставление исходных наименований вашей заявки с подобранным
            ассортиментом поставщика
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Все ({items.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('matched')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                filter === 'matched'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Подобрано ({matchedCount})
            </button>
            {pendingCount > 0 && (
              <button
                type="button"
                onClick={() => setFilter('pending')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  filter === 'pending'
                    ? 'bg-amber-500 text-white shadow-2xs'
                    : 'text-amber-800 hover:bg-amber-100/60'
                }`}
              >
                В подборе ({pendingCount})
              </button>
            )}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по названию или артикулу..."
              className="w-full sm:w-60 pl-9 pr-3 py-1.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
            />
          </div>
        </div>
      </div>

      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 pl-6 pr-3 w-12">№</th>
              <th className="py-3.5 px-3">
                Ваша заявка → Предложение поставщика
              </th>
              <th className="py-3.5 px-3 w-28 text-right">Кол-во</th>
              <th className="py-3.5 px-3 w-36 text-right">Цена за ед.</th>
              <th className="py-3.5 px-3 w-36 text-right">Сумма</th>
              <th className="py-3.5 pl-3 pr-6 w-52">Срок отгрузки</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filteredItems.map((item) => {
              const isPending = item.status === 'pending';

              return (
                <tr
                  key={item.id}
                  className={
                    isPending
                      ? 'bg-amber-50/50 hover:bg-amber-50/80 transition-colors'
                      : 'hover:bg-slate-50/80 transition-colors'
                  }
                >
                  <td className="py-4 pl-6 pr-3 align-top font-medium text-slate-500 tabular-nums">
                    {item.id}
                  </td>

                  <td className="py-4 px-3 align-top">
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <span className="inline-block shrink-0 mt-0.5 px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-medium">
                          Запрос
                        </span>
                        <span className="text-slate-600 text-xs leading-relaxed">
                          {item.clientName}
                        </span>
                      </div>

                      {isPending ? (
                        <div className="flex items-start gap-2 pl-1 border-l-2 border-amber-400">
                          <PackageSearch className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-xs font-semibold text-amber-900">
                              Ожидает подбора поставщика
                            </div>
                            <p className="text-xs text-amber-800/90 mt-0.5">
                              Менеджер уточняет наличие и стоимость. Позиция не
                              включена в текущий расчёт.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start gap-2 pl-1 border-l-2 border-indigo-500">
                          <ArrowRight className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-1" />
                          <div>
                            <div className="font-medium text-slate-900 leading-snug">
                              {item.supplierName}
                            </div>
                            <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                              <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-700">
                                {item.supplierSku}
                              </span>
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Подобрано
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </td>

                  <td className="py-4 px-3 align-top text-right font-medium text-slate-800 tabular-nums whitespace-nowrap">
                    {item.quantity} {item.unit}
                  </td>

                  <td className="py-4 px-3 align-top text-right tabular-nums whitespace-nowrap">
                    {isPending ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-amber-100/80 text-amber-900 text-xs font-medium">
                        Уточняется
                      </span>
                    ) : (
                      <span className="text-slate-700">
                        {formatKopecksToRub(item.unitPriceKopecks)}
                      </span>
                    )}
                  </td>

                  <td className="py-4 px-3 align-top text-right tabular-nums whitespace-nowrap">
                    {isPending ? (
                      <span
                        className="text-slate-400 text-xs font-medium"
                        title="Сумма будет добавлена после оценки позиции"
                      >
                        Не учтено
                      </span>
                    ) : (
                      <span className="font-semibold text-slate-900">
                        {formatKopecksToRub(item.lineTotalKopecks)}
                      </span>
                    )}
                  </td>

                  <td className="py-4 pl-3 pr-6 align-top text-xs">
                    {isPending ? (
                      <span className="inline-flex items-center gap-1.5 text-amber-800">
                        <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>После подбора</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-start gap-1.5 text-slate-600">
                        <Truck className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{item.shippingEta}</span>
                      </span>
                    )}
                  ) : (
                      <span className="inline-flex items-start gap-1.5 text-slate-600">
                        <Truck className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{item.shippingEta}</span>
                      </span>
                    )
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Мобильная и планшетная версия: карточки */}
      <div className="lg:hidden divide-y divide-slate-200">
        {filteredItems.map((item) => {
          const isPending = item.status === 'pending';

          return (
            <div
              key={item.id}
              className={`p-4 sm:p-5 space-y-3 ${
                isPending ? 'bg-amber-50/50' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-500">
                  Позиция №{item.id}
                </span>
                {isPending ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-medium">
                    <Clock className="w-3 h-3" />
                    Ожидает подбора
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    {item.supplierSku}
                  </span>
                )}
              </div>

              {/* Исходный запрос */}
              <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100">
                <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                  Ваш запрос
                </div>
                <div className="text-xs text-slate-700 mt-0.5">
                  {item.clientName}
                </div>
              </div>

              {/* Предложение поставщика */}
              {isPending ? (
                <div className="rounded-lg p-3 bg-amber-100/60 border border-amber-200 text-xs text-amber-950">
                  <strong>Товар ещё не подобран.</strong> Менеджер уточняет
                  наличие и цену у поставщика — позиция пока не входит в общую
                  сумму.
                </div>
              ) : (
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-wide text-indigo-600">
                    Подобрано поставщиком
                  </div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5">
                    {item.supplierName}
                  </div>
                </div>
              )}

              {/* Количество, цена, сумма, срок */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <div className="text-slate-400">Кол-во</div>
                  <div className="font-semibold text-slate-800 mt-0.5">
                    {item.quantity} {item.unit}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Цена</div>
                  <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                    {isPending
                      ? 'Уточняется'
                      : formatKopecksToRub(item.unitPriceKopecks)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-slate-400">Сумма</div>
                  <div className="font-bold text-slate-900 mt-0.5 tabular-nums">
                    {isPending
                      ? 'Не учтено'
                      : formatKopecksToRub(item.lineTotalKopecks)}
                  </div>
                </div>
              </div>

              {!isPending && item.shippingEta && (
                <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-1">
                  <Truck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Срок отгрузки: {item.shippingEta}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredItems.length === 0 && (
        <div className="py-12 text-center text-sm text-slate-500">
          По вашему запросу товарные позиции не найдены.
        </div>
      )}
    </section>
  );
};
