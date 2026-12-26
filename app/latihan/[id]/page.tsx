import T from '@/components/T';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Detail from '@/components/Detail';
import { Kartu } from '@/components/Kartu';
import { OTOT } from '@/lib/data';
import { by, L, pengganti } from '@/lib/katalog';

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => L.map(({ id }) => ({ id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params,
    e = by[id];
  if (!e) return {};
  const title = `Cara ${e.name} yang benar`,
    otot = e.m
      .slice(0, 3)
      .map(m => OTOT[m[0]].toLowerCase())
      .join(', ');
  const description = `Lihat cara ${e.name} yang benar dalam 3D. Melatih ${otot}. Hindari: ${e.x.map(x => x[2].toLowerCase()).join(', ')}.`;
  return {
    title,
    description,
    alternates: { canonical: `/latihan/${id}` },
    openGraph: {
      title,
      description,
      url: `/latihan/${id}`,
      siteName: 'Angkat',
      locale: 'id_ID',
      type: 'article',
    },
  };
}
export default async function Halaman({ params }: Props) {
  const e = by[(await params).id];
  if (!e) notFound();
  const lain = pengganti(e);
  return (
    <>
      <Detail key={e.id} e={e} />
      {lain.length > 0 && (
        <section>
          <h2 className="sh">
            <T k="Alatnya dipakai? Coba ini" />
          </h2>
          <div className="cards">
            {lain.map(x => (
              <Kartu key={x.id} e={x} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
