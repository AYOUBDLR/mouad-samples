import { useEffect, useState } from 'react';
import { Package, Star, X } from 'lucide-react';
import { CLAIM_REDIRECT_URL, SampleProduct } from '../data/samples';

interface ProductModalProps {
  product: SampleProduct | null;
  isSelected: boolean;
  onClose: () => void;
  onClaim: (product: SampleProduct) => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [imgError, setImgError] = useState(false);
  const isEmbedded = typeof window !== 'undefined' && window.self !== window.top;

  useEffect(() => {
    setImgError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-gray-200 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-white border-b md:border-b-0 md:border-r border-gray-100 aspect-[4/3] md:aspect-auto md:min-h-full flex items-center justify-center p-5">
          {!imgError ? (
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full max-h-[340px] object-contain object-center"
            />
          ) : (
            <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-[#DB2777]">
              <Package className="w-10 h-10 mb-2 opacity-75" aria-hidden="true" />
              <span className="text-sm font-semibold text-center">{product.title}</span>
            </div>
          )}
          <span className="absolute top-3.5 left-3.5 bg-[#BE185D] text-white text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-md">
            {product.tag}
          </span>
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs text-gray-500 flex items-center gap-1.5">
                  <span>{product.brand}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.size}</span>
                </div>
                <h3
                  id="modal-product-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#111827] mt-1 leading-tight"
                >
                  {product.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 cursor-pointer shrink-0"
                aria-label="Close product preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" aria-hidden="true" />
                <span className="font-mono-tabular text-sm font-bold text-[#111827]">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-xs text-gray-500">({product.reviewCount})</span>
              </div>
              <span aria-hidden="true" className="text-gray-300">
                ·
              </span>
              <span className="text-xs font-semibold text-[#10B981] tabular-nums">
                {product.claimedCount} claimed
              </span>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>

            <div>
              <div className="text-xs font-semibold text-gray-500 mb-1">Highlights</div>
              <div className="text-sm text-[#111827] font-medium">
                {product.notes.join(' · ')}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100">
              <p className="text-xs text-gray-700 italic leading-relaxed">
                &ldquo;{product.featuredReview.quote}&rdquo;
              </p>
              <div className="text-xs font-semibold text-[#111827] mt-1.5">
                {product.featuredReview.author} · {product.featuredReview.location}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 space-y-3">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono-tabular text-sm text-gray-400 line-through">
                  ${product.retailPrice.toFixed(2)}
                </span>
                <span className="text-base font-bold text-[#EF4444]">FREE TODAY</span>
              </div>
              <span className="text-xs text-gray-500 tabular-nums">
                {product.remainingBoxes} left
              </span>
            </div>

            <a
              href={CLAIM_REDIRECT_URL}
              target={isEmbedded ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-5 py-3 rounded-xl bg-gradient-to-r from-[#DB2777] to-[#EC4899] hover:from-[#BE185D] hover:to-[#DB2777] text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>CLAIM SAMPLE</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
