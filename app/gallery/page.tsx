import GalleryGrid from "@/components/GalleryGrid";
import SectionTitle from "@/components/SectionTitle";
import { galleryImages } from "@/lib/data";

export default function GalleryPage() {
  return (
    <main>
      <section className="bg-white/55 py-24">
        <div className="container-soft">
          <SectionTitle
            eyebrow="Gallery"
            title="Recent salon work"
            description="Browse examples of hair styling, nails, brows, lashes and aesthetics work from 6th Avenue Hair & Beauty."
          />
        </div>
      </section>

      <section className="py-24">
        <div className="container-soft">
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
    </main>
  );
}