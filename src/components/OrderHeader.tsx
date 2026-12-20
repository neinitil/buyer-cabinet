import React from 'react';
import {
  FileDown,
  Eye,
  CreditCard,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Building2,
} from 'lucide-react';
import type { OrderData, PaymentStatusKey } from '../types/order';
import { formatKopecksToRub } from '../utils/format';

interface OrderHeaderProps {
  order: OrderData;
  onOpenPreview: () => void;
}

const PAYMENT_BADGE_MAP: Record<
  PaymentStatusKey,
  { label: string; classes: string; icon: React.ReactNode }
> = {
  not_issued: {
    label: 'Счёт формируется',
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: <Clock className="w-3.5 h-3.5 text-slate-500" />,
  },
  unpaid: {
    label: 'Оплата: не оплачено',
    classes: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: <CreditCard className="w-3.5 h-3.5 text-amber-600" />,
  },
  paid: {
    label: 'Оплата: оплачено',
    classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />,
  },
};

export const OrderHeader: React.FC<OrderHeaderProps> = ({
  order,
  onOpenPreview,
}) => {
  const paymentBadge = PAYMENT_BADGE_MAP[order.paymentStatus];
  const isPartial = order.processedCount < order.totalCount;

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="bg-amber-50/90 border-b border-amber-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            Учебный прототип кабинета покупателя. Все реквизиты, цены и счёт{' '}
            <strong>{order.invoice.number}</strong> вымышлены и не предназначены
            для реальных платежей.
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
                Кабинет покупателя
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium ${paymentBadge.classes}`}
              >
                {paymentBadge.icon}
                {paymentBadge.label}
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Заявка № {order.number}
              </h1>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                  <Building2 className="w-4 h-4 text-slate-400" />
                  {order.payer.name}
                </span>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <span>ИНН {order.payer.inn}</span>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <span>Создана {order.createdAt}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3 bg-slate-50 lg:bg-transparent p-4 lg:p-0 rounded-xl border border-slate-200 lg:border-0">
            <div className="lg:text-right">
              <div className="text-xs font-medium text-slate-500">
                {order.processedCount === 0
                  ? 'Оценка стоимости'
                  : isPartial
                    ? `Предварительный итог (${order.processedCount} из ${order.totalCount} поз.)`
                    : `Итого по счёту (${order.totalCount} из ${order.totalCount} поз.)`}
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums mt-0.5">
                {order.processedCount === 0
                  ? 'Ожидает расчёта'
                  : formatKopecksToRub(order.totalKopecks)}
              </div>
              {isPartial && order.processedCount > 0 && (
                <div className="text-xs text-amber-700 font-medium mt-0.5">
                  Сумма изменится после подбора 1 позиции
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {order.invoice.available ? (
                <>
                  <button
                    type="button"
                    onClick={onOpenPreview}
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-slate-500" />
                    <span>Открыть счёт</span>
                  </button>
                  <a
                    href={order.invoice.url}
                    download={order.invoice.filename}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Скачать счёт PDF</span>
                  </a>
                </>
              ) : (
                <div className="px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600">
                  Счёт станет доступен после подбора первых позиций
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
