import Image from "next/image";
import { Award } from "lucide-react";

interface IssuerLogoProps {
  logo?: "nptel" | "aws" | "lt";
}

const logoConfig: Record<
  NonNullable<IssuerLogoProps["logo"]>,
  { src: string; alt: string; width: number; height: number; className: string }
> = {
  nptel: {
    src: "/images/logos/nptel.jpg",
    alt: "NPTEL logo",
    width: 40,
    height: 40,
    className: "h-9 w-9 object-contain",
  },
  aws: {
    src: "/images/logos/aws.png",
    alt: "AWS logo",
    width: 48,
    height: 48,
    className: "h-10 w-10 object-contain",
  },
  lt: {
    src: "/images/logos/lt-skill-trainers.png",
    alt: "L&T Skill Trainers Academy logo",
    width: 68,
    height: 40,
    className: "h-10 w-auto max-w-[68px] object-contain",
  },
};

export function IssuerLogo({ logo }: IssuerLogoProps) {
  if (!logo) {
    return <Award className="h-5 w-5 text-blue-600" aria-hidden="true" />;
  }

  const config = logoConfig[logo];

  return (
    <Image
      src={config.src}
      alt={config.alt}
      width={config.width}
      height={config.height}
      className={config.className}
    />
  );
}
