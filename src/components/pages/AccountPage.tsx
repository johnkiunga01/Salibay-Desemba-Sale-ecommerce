import { useState } from 'react';
import { Check, Copy, MapPin, Package, ShieldCheck, User, Warehouse } from 'lucide-react';
import { VIRTUAL_LOCKERS } from '../../data/marketplaceData';
import type { CustomerOrderRecord, PageRouteId } from '../../types/marketplace';
import { formatKES } from '../../utils/marketplace';

interface AccountPageProps {
  orders: CustomerOrderRecord[];
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function AccountPage({ orders, onNavigate }: AccountPageProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'lockers'>('orders');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopyLocker = (idx: number, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedIdx(idx);
    window.setTimeout(() => setCopiedIdx(null), 1500);
  };

  return (
    <div className="bg-white pb-16">
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6">
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#047857] to-[#064E3B] text-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="salibay-pattern-bg absolute inset-0 pointer-events-none" aria-hidden="true" />
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/15 border border-white/25 flex items-center justify-center">
              <User className="w-7 h-7 text-[#6EE7B7]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
                Customer Account · Verified Kenya Shopper
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold mt-0.5">Wanjiku Kamau</h1>
              <p className="text-xs text-white/85 mt-0.5">
                wanjiku.kamau@salibay.co.ke · Locker ID: <strong>SB-KE-4092</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('collections')}
              className="px-5 py-2.5 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold cursor-pointer"
            >
              Shop New Drops
            </button>
            <button
              type="button"
              onClick={() => onNavigate('track')}
              className="px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer"
            >
              Track Parcel
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8">
        <div className="flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-4 mb-6">
          {(
            [
              { id: 'orders', label: `Order History (${orders.length})`, icon: Package },
              { id: 'addresses', label: 'Saved Kenya Addresses (2)', icon: MapPin },
              { id: 'lockers', label: 'Global Virtual Lockers (4)', icon: Warehouse },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#047857] text-white'
                    : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] hover:border-[#047857]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === 'orders' && (
          <div className="rounded-[16px] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#475569] uppercase tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4 font-semibold">Order</th>
                    <th className="py-3.5 px-4 font-semibold">Date</th>
                    <th className="py-3.5 px-4 font-semibold">Items</th>
                    <th className="py-3.5 px-4 font-semibold">Status</th>
                    <th className="py-3.5 px-4 font-semibold">Total</th>
                    <th className="py-3.5 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {orders.map((ord) => (
                    <tr key={ord.orderId} className="hover:bg-[#F8FAFC]/80">
                      <td className="py-4 px-4 font-bold text-[#0F172A] tabular-nums">
                        {ord.orderId}
                      </td>
                      <td className="py-4 px-4 text-[#475569]">{ord.date}</td>
                      <td className="py-4 px-4">
                        <p className="font-semibold text-[#0F172A]">{ord.summary}</p>
                        <p className="text-[11px] text-[#64748B]">{ord.paymentMethod}</p>
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#064E3B] font-semibold">
                          {ord.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-bold text-[#047857] tabular-nums">
                        {formatKES(ord.totalKES)}
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onNavigate('track')}
                          className="text-xs font-semibold text-[#C40074] hover:underline cursor-pointer"
                        >
                          Track Shipment
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'addresses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-[16px] border border-[#047857] bg-[#ECFDF5] p-5 space-y-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-[#047857]">
                <ShieldCheck className="w-3.5 h-3.5" /> Default Nairobi Address
              </span>
              <h3 className="text-base font-bold text-[#0F172A]">Wanjiku Kamau</h3>
              <p className="text-xs text-[#475569]">Argwings Kodhek Rd, Apt 4B, Kilimani</p>
              <p className="text-xs text-[#475569]">Nairobi Metro · +254 712 345 678</p>
            </div>
            <div className="rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-1.5">
              <span className="text-[11px] font-bold uppercase text-[#64748B]">Holiday Coast Drop</span>
              <h3 className="text-base font-bold text-[#0F172A]">Kamau Family Villa</h3>
              <p className="text-xs text-[#475569]">Links Rd, Nyali Beach Estate, Plot 18</p>
              <p className="text-xs text-[#475569]">Mombasa · +254 725 992 994</p>
            </div>
          </div>
        )}

        {activeTab === 'lockers' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {VIRTUAL_LOCKERS.map((locker, idx) => {
              const fullCopy = `${locker.addressLine1}, ${locker.addressLine2}`;
              const copied = copiedIdx === idx;
              return (
                <div
                  key={locker.country}
                  className="rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#0F172A]">
                        {locker.flag} {locker.hubName}
                      </span>
                      <span className="text-[11px] font-medium text-[#047857]">{locker.sla}</span>
                    </div>
                    <p className="text-xs text-[#475569] mt-2">{locker.addressLine1}</p>
                    <p className="text-xs text-[#475569]">{locker.addressLine2}</p>
                    <p className="text-xs text-[#64748B] mt-1">Tel: {locker.phone}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyLocker(idx, fullCopy)}
                    className="self-start px-4 py-2 rounded-full bg-white border border-[#CBD5E1] hover:border-[#047857] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#064E3B]" />
                        <span>Copied Address</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#047857]" />
                        <span>Copy Locker Address</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
