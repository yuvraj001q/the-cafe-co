"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface CafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export function CafeImage({
  src,
  alt,
  className,
  fill = false,
  sizes,
  priority = false,
  width,
  height,
}: CafeImageProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        sizes={sizes || "(max-width: 768px) 100vw, 50vw"}
        priority={priority}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}
