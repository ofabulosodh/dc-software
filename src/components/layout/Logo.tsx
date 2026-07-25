import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  href?: string;
  priority?: boolean;
};

export function Logo({ href = "/", priority = false }: LogoProps) {
  return (
    <Link href={href} className="brand-logo" aria-label="DC Software — início">
      <Image
        src="/assets/img/logo.png"
        alt="DC Software"
        width={141}
        height={71}
        priority={priority}
        sizes="141px"
      />
    </Link>
  );
}
