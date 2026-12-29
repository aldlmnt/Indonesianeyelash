import React from 'react';
import { CLUSTER_TYPE_PRODUCTS } from '../../data/clusterTypes';
import { getLocalizedProduct } from '../../data/products';
import { useLanguage } from '../../i18n/LanguageContext';
import { optimizedImage } from '../../utils/image';
import { NavLink } from '../common/NavLink';

interface ClusterTypeTableProps {
  onSelectProduct: (productId: string) => void;
}

/** Side-by-side comparison of the 11 catalog cluster types. */
export const ClusterTypeTable: React.FC<ClusterTypeTableProps> = ({ onSelectProduct }) => {
  const { language, t } = useLanguage();

  return (
    <section className="border-t border-stone-200 pt-10 sm:pt-12 space-y-6">
      <div className="max-w-3xl space-y-2">
        <h2 className="font-sans text-xl sm:text-2xl text-stone-900 font-bold">{t('clusterTypes.title')}</h2>
        <p className="text-xs sm:text-base text-stone-600 leading-relaxed">{t('clusterTypes.intro')}</p>
      </div>

      <div className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-stone-100/70 text-stone-600">
            <tr>
              <th scope="col" className="font-medium px-3 sm:px-5 py-3">{t('clusterTypes.type')}</th>
              <th scope="col" className="font-medium px-3 sm:px-5 py-3">{t('detail.density')}</th>
              <th scope="col" className="font-medium px-3 sm:px-5 py-3">{t('detail.shape')}</th>
            </tr>
          </thead>
          <tbody>
            {CLUSTER_TYPE_PRODUCTS.map((raw) => {
              const product = getLocalizedProduct(raw, language);
              return (
                <tr key={product.id} className="border-t border-stone-100">
                  <th scope="row" className="font-medium px-3 sm:px-5 py-2">
                    <NavLink
                      page="product-detail" extra={product.id} onNavigate={() => onSelectProduct(product.id)}
                      className="min-h-[44px] flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-5 text-stone-900 hover:text-stone-600 underline underline-offset-4 transition-colors"
                    >
                      <img
                        src={optimizedImage(product.galleryImages[1], 600)}
                        alt=""
                        loading="lazy"
                        className="w-24 sm:w-36 h-10 sm:h-14 object-cover rounded-md shrink-0"
                      />
                      <span className="whitespace-nowrap">{product.code}</span>
                    </NavLink>
                  </th>
                  <td className="px-3 sm:px-5 py-2 text-stone-700">{product.density}</td>
                  <td className="px-3 sm:px-5 py-2 text-stone-700">{product.shape}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="max-w-3xl text-xs text-stone-500 leading-relaxed">{t('clusterTypes.note')}</p>
    </section>
  );
};
