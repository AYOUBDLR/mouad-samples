import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, PackageCheck, Trash2, X } from 'lucide-react';
import { SampleProduct } from '../data/samples';

interface SampleBagDrawerProps {
  isOpen: boolean;
  items: SampleProduct[];
  maxItems: number;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
}

interface ShippingDetails {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
}

interface ConfirmedClaim {
  claimCode: string;
  items: SampleProduct[];
  shipping: ShippingDetails;
  totalSaved: number;
}

export function SampleBagDrawer({
  isOpen,
  items,
  maxItems,
  onClose,
  onRemoveItem,
  onClearBag,
}: SampleBagDrawerProps) {
  const [form, setForm] = useState<ShippingDetails>({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<ConfirmedClaim | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalRetailValue = items.reduce((sum, item) => sum + item.retailPrice, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setError('Select at least one free sample first.');
      return;
    }
    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.postalCode.trim()
    ) {
      setError('Please complete all delivery fields to confirm your free shipment.');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Please enter a valid email address for shipment tracking.');
      return;
    }

    setError('');
    const randomNum = Math.floor(1000 + Math.random() * 8999);
    setConfirmed({
      claimCode: `GV-${randomNum}`,
      items: [...items],
      shipping: { ...form },
      totalSaved: totalRetailValue,
    });
    onClearBag();
  };

  const handleResetAndClose = () => {
    setConfirmed(null);
    setForm({ fullName: '', email: '', address: '', city: '', postalCode: '' });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Complimentary Sample Bag"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-md h-full flex flex-col border-l border-gray-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#111827]">
              {confirmed ? 'Claim Confirmed' : 'Your Sample Bag'}
            </h2>
            {!confirmed && (
              <p className="text-xs text-gray-500 mt-0.5">
                {items.length} of {maxItems} complimentary items selected
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={confirmed ? handleResetAndClose : onClose}
            className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 cursor-pointer"
            aria-label="Close sample bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {confirmed ? (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-pink-50 border border-pink-200 space-y-2.5">
                <div className="flex items-center gap-2.5 text-[#BE185D]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <span className="font-bold text-base">
                    Order #{confirmed.claimCode} Confirmed — Preparing Shipment
                  </span>
                </div>
                <p className="text-sm text-[#831843] leading-relaxed">
                  Tracking details will be sent to{' '}
                  <span className="font-semibold">{confirmed.shipping.email}</span> within 48 hours.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Complimentary Items Reserved
                </h3>
                <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl bg-gray-50">
                  {confirmed.items.map((item) => (
                    <div key={item.id} className="p-3.5 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold text-[#111827]">{item.title}</div>
                        <div className="text-xs text-gray-500">{item.size}</div>
                      </div>
                      <span className="font-mono-tabular text-xs font-bold text-[#10B981]">
                        $0.00
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl border border-gray-200 space-y-1 text-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                  Delivery Address
                </div>
                <div className="font-semibold text-[#111827]">{confirmed.shipping.fullName}</div>
                <div className="text-gray-600">{confirmed.shipping.address}</div>
                <div className="text-gray-600">
                  {confirmed.shipping.city}, {confirmed.shipping.postalCode}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 text-sm">
                <span className="text-gray-600">Total Retail Value Covered</span>
                <span className="font-mono-tabular font-bold text-[#DB2777]">
                  ${confirmed.totalSaved.toFixed(2)} Saved
                </span>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full min-h-[44px] py-3 px-4 rounded-xl bg-gradient-to-r from-[#DB2777] to-[#EC4899] text-white text-xs font-bold uppercase tracking-wider hover:from-[#BE185D] hover:to-[#DB2777] transition-all cursor-pointer"
              >
                Back to Catalog
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-50 text-[#DB2777] flex items-center justify-center mx-auto">
                <PackageCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-[#111827]">Your sample bag is empty</h3>
                <p className="text-sm text-gray-500 max-w-xs mx-auto">
                  Select any complimentary product from today&apos;s drop to claim free delivery.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-[#DB2777] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#BE185D] transition-colors cursor-pointer"
              >
                Browse Free Samples
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3.5 p-3 rounded-xl border border-gray-200 bg-gray-50"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-contain bg-[#F9F9FB] p-1 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-[#111827] truncate">{item.title}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{item.size}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono-tabular text-xs text-gray-400 line-through">
                          ${item.retailPrice.toFixed(2)}
                        </span>
                        <span className="text-xs font-bold text-[#EF4444]">FREE TODAY</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      className="p-2 rounded-lg text-gray-400 hover:text-[#EF4444] hover:bg-white transition-colors cursor-pointer"
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2 text-sm">
                <div className="flex items-center justify-between text-gray-600">
                  <span>Retail Value</span>
                  <span className="font-mono-tabular line-through">
                    ${totalRetailValue.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>Tracked Shipping</span>
                  <span className="font-mono-tabular font-bold text-[#10B981]">FREE</span>
                </div>
                <div className="pt-2 border-t border-gray-200 flex items-center justify-between font-bold text-[#111827]">
                  <span>Total Due Today</span>
                  <span className="font-mono-tabular text-base text-[#DB2777]">$0.00</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                <div className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Shipping Details (No Card Required)
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="claim-name" className="block text-xs font-semibold text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    id="claim-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                    placeholder="Aria Mercer"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#111827] focus:outline-none focus:border-[#DB2777]"
                  />
                </div>

                <div>
                  <label htmlFor="claim-email" className="block text-xs font-semibold text-gray-700 mb-1">
                    Email for Tracking
                  </label>
                  <input
                    id="claim-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="aria@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#111827] focus:outline-none focus:border-[#DB2777]"
                  />
                </div>

                <div>
                  <label htmlFor="claim-address" className="block text-xs font-semibold text-gray-700 mb-1">
                    Street Address
                  </label>
                  <input
                    id="claim-address"
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                    placeholder="742 Evergreen Terrace, Apt 4B"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#111827] focus:outline-none focus:border-[#DB2777]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="claim-city" className="block text-xs font-semibold text-gray-700 mb-1">
                      City
                    </label>
                    <input
                      id="claim-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                      placeholder="Seattle"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#111827] focus:outline-none focus:border-[#DB2777]"
                    />
                  </div>
                  <div>
                    <label htmlFor="claim-zip" className="block text-xs font-semibold text-gray-700 mb-1">
                      Postal Code
                    </label>
                    <input
                      id="claim-zip"
                      type="text"
                      value={form.postalCode}
                      onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))}
                      placeholder="98101"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#111827] focus:outline-none focus:border-[#DB2777]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[44px] py-3 px-4 rounded-xl bg-gradient-to-r from-[#DB2777] to-[#EC4899] hover:from-[#BE185D] hover:to-[#DB2777] text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer mt-2"
                >
                  COMPLETE FREE CLAIM ($0.00)
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
