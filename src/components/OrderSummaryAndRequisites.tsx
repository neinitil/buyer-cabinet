import React from 'react';
import {
  FileDown,
  AlertCircle,
  Building,
  Mail,
  MapPin,
  ReceiptText,
} from 'lucide-react';
import type { OrderData } from '../types/order';
import { formatKopecksToRub } from '../utils/format';

interface OrderSummaryAndRequisitesProps {
  order: OrderData;
}

export const OrderSummaryAndRequisites: React.FC<
  OrderSummaryAndRequisitesProps
> = ({ order }) => {
  const pendingCount = order.totalCount - order.processedCount;
  const isPartial = pendingCount > 0 && order.processedCount > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">
            Реквизиты сторон
          </h2>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">
            Учебные данные
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          <div className="space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Покупатель / Плательщик
            </div>
            <div className="font-semibold text-slate-900 flex items-center gap-2">
              <Building className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>{order.payer.name}</span>
            </div>
            <dl className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between sm:justify-start sm:gap-2">
                <dt className="text-slate-400">ИНН / КПП:</dt>
                <dd className="font-mono text-slate-800">
                  {order.payer.inn} / {order.payer.kpp}
                </dd>
              </div>
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>{order.payer.address}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <a
                  href={`mailto:${order.payer.email}`}
                  className="text-indigo-600 hover:underline"
                >
                  {order.payer.email}
                </a>
              </div>
            </dl>
          </div>

          <div className="space-y-2.5 border-t sm:border-t-0 sm:border-l border-slate-100 pt-4 sm:pt-0 sm:pl-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Поставщик и документ
            </div>
            <div className="font-semibold text-slate-900 flex items-center gap-2">
              <ReceiptText className="w-4 h-4 text-slate-500 shrink-0" />
              <span>{order.supplier.name}</span>
            </div>
            <dl className="space-y-1.5 text-xs text-slate-600">
              <div>
                <span className="text-slate-400">Номер счёта: </span>
                <span className="font-mono font-medium text-slate-800">
                  {order.invoice.number}
                </span>
              </div>
              <div>
                <span className="text-slate-400">Налогообложение: </span>
                <span>Отдельное начисление НДС не предусмотрено</span>
              </div>
              <p className="text-[11px] text-slate-400 pt-1">
                {order.payer.note}
              </p>
            </dl>
          </div>
        </div>
      </section>

      <section className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900 border-b border-slate-100 pb-3">
            Итоговый расчёт по заявке
          </h2>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between text-slate-600">
              <span>Оценённые позиции:</span>
              <span className="font-medium text-slate-900">
                {order.processedCount} из {order.totalCount}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Позиций в подборе:</span>
              <span
                className={`font-medium ${
                  pendingCount > 0 ? 'text-amber-700' : 'text-slate-900'
                }`}
              >
                {pendingCount}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-baseline justify-between gap-4">
            <span className="text-sm font-medium text-slate-700">
              {isPartial ? 'Предварительный итог:' : 'Итого к оплате:'}
            </span>
            <span className="text-2xl font-bold text-slate-900 tabular-nums">
              {order.processedCount === 0
                ? '—'
                : formatKopecksToRub(order.totalKopecks)}
            </span>
          </div>

          {isPartial && (
            <div className="rounded-xl bg-amber-50 border border-amber-200/80 p-3 flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Почему сумма может измениться:</strong> в расчёт пока
                включены только {order.processedCount} подобранных позиций.
                После подбора позиции №10 («Тройник DN160/110 45°», 4 шт.) её
                стоимость будет добавлена к итогу и сформируется обновлённый
                счёт.
              </div>
            </div>
          )}
        </div>

        {order.invoice.available && (
          <a
            href={order.invoice.url}
            download={order.invoice.filename}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
          >
            <FileDown className="w-4 h-4" />
            <span>Скачать PDF-счёт ({order.invoice.filename})</span>
          </a>
        )}
      </section>
    </div>
  );
};
