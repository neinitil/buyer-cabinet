import { useState } from 'react';
import { ORDER_SCENARIOS } from './data/orders';
import { DemoSwitcher } from './components/DemoSwitcher';
import { OrderHeader } from './components/OrderHeader';
import { StatusPipeline } from './components/StatusPipeline';
import { OrderItemsSection } from './components/OrderItemsSection';
import { OrderSummaryAndRequisites } from './components/OrderSummaryAndRequisites';
import { InvoicePreviewModal } from './components/InvoicePreviewModal';

export function App() {
  const [activeScenarioId, setActiveScenarioId] =
    useState<string>('matching_partial');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const currentOrder =
    ORDER_SCENARIOS.find((s) => s.scenarioId === activeScenarioId) ??
    ORDER_SCENARIOS[1];

  return (
    <div className="min-h-screen bg-slate-100/80 text-slate-900 flex flex-col">
      <DemoSwitcher
        scenarios={ORDER_SCENARIOS}
        activeId={currentOrder.scenarioId}
        onSelect={(id) => setActiveScenarioId(id)}
      />

      <OrderHeader
        order={currentOrder}
        onOpenPreview={() => setIsPreviewOpen(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <StatusPipeline order={currentOrder} />

        <OrderItemsSection items={currentOrder.items} />

        <OrderSummaryAndRequisites order={currentOrder} />
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Портал клиента • Заявка № {currentOrder.number} (Счёт{' '}
            {currentOrder.invoice.number})
          </span>
          <span>Учебный прототип • Вымышленные данные</span>
        </div>
      </footer>

      <InvoicePreviewModal
        invoice={currentOrder.invoice}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
      />
    </div>
  );
}

export default App;
