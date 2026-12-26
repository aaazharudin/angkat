import Link from 'next/link';
export default function TidakAda() {
  return (
    <>
      <h1 className="wait">Halaman ini tidak ada</h1>
      <p style={{ margin: '16px 0' }}>
        <Link className="btn pri" href="/latihan">
          Cari gerakan
        </Link>
      </p>
    </>
  );
}
