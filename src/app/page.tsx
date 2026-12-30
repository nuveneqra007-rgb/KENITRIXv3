import { CatalogClient } from '@/components/catalog/CatalogClient';
import { HeroLab } from '@/components/home/HeroLab';

export default function HomePage() {
  return (
    <>
      <HeroLab />

      <section id="catalogo" className="bg-[#FBFBF9] py-12 sm:py-16">
        <div className="kx-wrap">
          <CatalogClient />
        </div>
      </section>
    </>
  );
}
