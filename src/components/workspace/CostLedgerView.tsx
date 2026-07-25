import React from 'react';
import { CostEntry } from '../../types';
import { DollarSign, ShieldAlert, PieChart, TrendingUp } from 'lucide-react';

interface CostLedgerViewProps {
  costEntries: CostEntry[];
  totalCostUsd: number;
  costBudgetUsd: number;
}

export const CostLedgerView: React.FC<CostLedgerViewProps> = ({
  costEntries,
  totalCostUsd,
  costBudgetUsd
}) => {
  const percentUsed = Math.min(100, (totalCostUsd / (costBudgetUsd || 10)) * 100);

  return (
    <div id="cost-ledger-workspace" className="space-y-6">
      {/* Top Cost Budget Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <h2 className="text-base font-bold text-slate-900">Campaign Cost Attribution Ledger</h2>
            </div>
            <p className="text-xs text-slate-500">
              Itemized model generation, RAG search queries, image rendering, TTS speech synthesis, and video processing costs.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 p-3 rounded-xl">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Actual Spend</span>
              <span className="text-lg font-extrabold text-slate-900">${totalCostUsd.toFixed(2)}</span>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Budget Limit</span>
              <span className="text-lg font-extrabold text-indigo-700">${costBudgetUsd.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Budget Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-600">Budget Utilization ({percentUsed.toFixed(1)}%)</span>
            <span className="text-slate-500">${(costBudgetUsd - totalCostUsd).toFixed(2)} remaining</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                percentUsed > 80 ? 'bg-amber-500' : 'bg-emerald-600'
              }`}
              style={{ width: `${percentUsed}%` }}
            />
          </div>
        </div>
      </div>

      {/* Itemized Cost Breakdown Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 font-bold text-xs text-slate-700 uppercase tracking-wider">
          Itemized Operational Execution Ledger
        </div>

        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
            <tr>
              <th className="py-3 px-4">Task & Description</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Provider / Engine</th>
              <th className="py-3 px-4">Usage Quantity</th>
              <th className="py-3 px-4 text-right">Cost (USD)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(costEntries || []).map(ce => (
              <tr key={ce.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3.5 px-4 font-bold text-slate-900">{ce.task}</td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold border border-slate-200">
                    {ce.category}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-700 font-medium">{ce.provider}</td>
                <td className="py-3.5 px-4 text-slate-500 text-[11px] font-mono">{ce.units}</td>
                <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                  ${ce.amountUsd.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-slate-50 font-bold border-t border-slate-200 text-slate-900">
            <tr>
              <td colSpan={4} className="py-3 px-4 text-right uppercase text-[10px] tracking-wider text-slate-500">
                Total Incurred Campaign Spend
              </td>
              <td className="py-3 px-4 text-right font-mono text-sm font-extrabold text-indigo-900">
                ${totalCostUsd.toFixed(2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
