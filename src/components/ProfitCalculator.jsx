import { useState } from 'preact/hooks';
import { BRAND } from '../constants';

const CPL_ESTIMATE = 5000;

export default function ProfitCalculator() {
  const [investment, setInvestment] = useState(5000000);
  const [avgSale, setAvgSale] = useState(850000);
  const [conversionRate, setConversionRate] = useState(2.5);

  // Business Logic
  const leads = Math.floor(investment / CPL_ESTIMATE);
  const sales = Math.floor(leads * (conversionRate / 100));
  const totalRevenue = sales * avgSale;
  const netProfit = Math.max(0, totalRevenue - investment);
  const clientShare = netProfit * BRAND.share.client;
  const kekiiwuaShare = netProfit * BRAND.share.agency;
  const isNegative = totalRevenue < investment;

  const formatCLP = (val) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div id="calculator" class="bg-white text-brand-blue p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100">
      <div class="grid md:grid-cols-2 gap-12">
        <div>
          <h3 class="text-3xl font-bold mb-8">Simulador de Alianza 60/40</h3>
          <p class="text-gray-600 mb-8">
            Ajusta los valores para ver cómo escalaría tu negocio bajo nuestro modelo de inversión compartida.
          </p>

          <div class="space-y-6">
            <div>
              <label class="block text-sm font-bold uppercase tracking-wider mb-2 text-gray-400">
                Inversión en Publicidad (Kekiiwua pone esto): {formatCLP(investment)}
              </label>
              <input 
                type="range" 
                min="500000" 
                max="50000000" 
                step="500000"
                value={investment}
                onInput={(e) => setInvestment(parseInt(e.currentTarget.value))}
                class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neon-growth"
              />
            </div>

            <div>
              <label class="block text-sm font-bold uppercase tracking-wider mb-2 text-gray-400">
                Valor Ticket Promedio: {formatCLP(avgSale)}
              </label>
              <input 
                type="range" 
                min="10000" 
                max="5000000" 
                step="10000"
                value={avgSale}
                onInput={(e) => setAvgSale(parseInt(e.currentTarget.value))}
                class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neon-growth"
              />
            </div>

            <div>
              <label class="block text-sm font-bold uppercase tracking-wider mb-2 text-gray-400">
                Tasa de Conversión (Cierre): {conversionRate}%
              </label>
              <input 
                type="range" 
                min="0.5" 
                max="10" 
                step="0.5"
                value={conversionRate}
                onInput={(e) => setConversionRate(parseFloat(e.currentTarget.value))}
                class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neon-growth"
              />
            </div>
          </div>
        </div>

        <div class="bg-gray-50 p-8 rounded-3xl border border-gray-100 flex flex-col justify-between relative overflow-hidden">
          {/* Badge de Escenario Real */}
          {!isNegative && (
            <div class="absolute top-4 right-4 bg-neon-growth/20 text-neon-growth text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-neon-growth/30">
              Escenario Típico
            </div>
          )}

          <div class="space-y-4">
            <div class="flex justify-between items-center pb-4 border-bottom border-gray-200">
              <span class="text-gray-500">Facturación Estimada</span>
              <span class="text-2xl font-bold">{formatCLP(totalRevenue)}</span>
            </div>
            <div class="flex justify-between items-center pb-4 border-bottom border-gray-200">
              <span class="text-gray-500">Utilidad Neta (post-ads)</span>
              <span class={`text-2xl font-bold ${isNegative ? 'text-red-500' : ''}`}>
                {formatCLP(netProfit)}
              </span>
            </div>
            
            <div class="mt-8 p-6 bg-brand-blue rounded-2xl text-white relative overflow-hidden ring-4 ring-neon-growth/10">
              {isNegative && (
                <div class="absolute inset-0 bg-brand-blue/90 backdrop-blur-sm flex items-center justify-center p-4 text-center z-10">
                  <p class="text-sm text-gray-300">
                    <span class="text-neon-growth font-bold block mb-1">Requiere Optimización</span>
                    Con estos números la alianza no es viable. Necesitamos un ticket más alto o mejor conversión.
                  </p>
                </div>
              )}
              <div class="mb-6">
                <span class="text-gray-400 text-sm block mb-1 uppercase tracking-widest">Tu Ganancia Neta (60%)</span>
                <span class="text-4xl md:text-5xl font-extrabold text-neon-growth">{formatCLP(clientShare)}</span>
                <p class="text-[10px] text-gray-400 mt-2 uppercase italic">* Dinero directo a tu empresa sin costo de pauta</p>
              </div>
              <div class="flex justify-between items-center pt-4 border-t border-white/10 opacity-60">
                <span class="text-gray-400 text-sm">Kekiiwua (40%)</span>
                <span class="text-xl font-bold">{formatCLP(kekiiwuaShare)}</span>
              </div>
            </div>
          </div>

          <p class="mt-6 text-xs text-gray-400 italic">
            * Estos números son proyecciones basadas en promedios de la industria. Cada negocio es evaluado individualmente antes de la alianza.
          </p>
        </div>
      </div>
    </div>
  );
}
