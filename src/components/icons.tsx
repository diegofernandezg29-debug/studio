import type { SVGProps } from 'react';
import Image from 'next/image';

export function Logo(props: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="Logo"
      width={256}
      height={256}
      className={props.className}
    />
  );
}
