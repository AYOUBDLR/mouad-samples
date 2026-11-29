import { useState } from 'react';
import { Package, Star } from 'lucide-react';
import { CLAIM_REDIRECT_URL, SampleProduct } from '../data/samples';

interface ProductCardProps {
  product: SampleProduct;
  isSelected: boolean;
  onClaimToggle: (product: SampleProduct) => void;
  onInspect: (product: SampleProduct) => void;
}

export function ProductCard({
  product,
  isSelected,
  onInspect,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const isEmbedded = typeof window !== 'undefined' && window.self !== window.top;

  return (
    <article
      className={`group bg-white rounded-2xl border p-4 transition-all duration-150 flex flex-col justify-between ${
        isSelected
          ? 'border-[#EC4899] ring-2 ring-[#EC4899]/20 shadow-md'
          : 'border-gray-200/80 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[#EC4899] hover:shadow-md'
      }`}
    >
      <div>
        <div className="relative bg-white border border-gray-100 rounded-xl aspect-[4/3] overflow-hidden mb-4">
          <button
            type="button"
            onClick={() => onInspect(product)}
            className="w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#DB2777]"
            aria-label={`Inspect ${product.title}`}
          >
            {!imgError ? (
              <img
                src={product.image}
                alt={product.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-contain object-center p-2 transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 text-[#DB2777]">
                <Package className="w-8 h-8 mb-2 opacity-75" aria-hidden="true" />
                <span className="text-xs font-semibold text-center">{product.title}</span>
              </div>
            )}
          </button>

          <span className="absolute top-2.5 left-2.5 bg-[#BE185D] text-white text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-md shadow-xs pointer-events-none">
            {product.tag}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onInspect(product)}
          className="text-left w-full cursor-pointer"
        >
          <h2 className="text-[15px] font-bold text-[#111827] leading-snug mb-3 min-h-[2.6rem] line-clamp-2 group-hover:text-[#DB2777] transition-colors">
            {product.title}
          </h2>
        </button>

        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="font-mono-tabular text-xs font-bold text-[#111827]">
              {product.rating.toFixed(1)}
            </span>
            <div className="flex items-center" aria-label={`Rated ${product.rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.round(product.rating)
                      ? 'fill-[#FACC15] text-[#FACC15]'
                      : 'fill-gray-200 text-gray-200'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

          <span className="text-xs font-medium text-[#10B981] tabular-nums">
            {product.claimedCount} claimed
          </span>
        </div>

        <div className="flex items-baseline gap-2.5 mb-3.5">
          <span className="font-mono-tabular text-sm text-gray-400 line-through font-medium">
            ${product.retailPrice.toFixed(2)}
          </span>
          <span className="text-sm font-bold text-[#EF4444] tracking-wide">
            FREE TODAY
          </span>
        </div>
      </div>

      <a
        href={CLAIM_REDIRECT_URL}
        target={isEmbedded ? '_blank' : undefined}
        rel="noopener noreferrer"
        className="w-full min-h-[42px] py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#DB2777] to-[#EC4899] hover:from-[#BE185D] hover:to-[#DB2777] text-white shadow-xs"
      >
        <span>CLAIM SAMPLE</span>
      </a>
    </article>
  );
}
