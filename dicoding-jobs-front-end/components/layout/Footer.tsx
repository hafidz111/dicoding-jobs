export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-dicoding.svg"
          alt="dicoding"
          width={110}
          height={24}
          className="mb-3"
        />
        <address className="max-w-md text-sm leading-relaxed text-muted not-italic">
          <p>Dicoding Space</p>
          <p>Jl. Batik Kumeli No.50, Sukaluyu,</p>
          <p>Kec. Cibeunying Kaler, Kota Bandung Jawa Barat 40123</p>
        </address>
      </div>
    </footer>
  );
}
