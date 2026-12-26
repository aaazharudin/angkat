'use client';
import { useEffect, useRef, useState } from 'react';

/** Gambar biasa dengan kedip halus selama belum selesai dimuat. */
export default function Foto({ src, utama }: { src: string; utama?: boolean }) {
  const ref = useRef<HTMLImageElement>(null),
    [muat, setMuat] = useState(true);
  useEffect(() => {
    if (ref.current?.complete) setMuat(false); // sudah selesai sebelum React siap
  }, []);
  return (
    <img
      ref={ref}
      src={src}
      alt=""
      data-muat={muat ? '' : undefined}
      loading={utama ? undefined : 'lazy'}
      fetchPriority={utama ? 'high' : undefined}
      onLoad={() => setMuat(false)}
      onError={() => setMuat(false)}
    />
  );
}
