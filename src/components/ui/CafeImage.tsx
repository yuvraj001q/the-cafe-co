"use client";

import Image from "next/image";
import { useState } from "react";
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
  placeholderColor?: string;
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
  placeholderColor = "from-cream-200 via-coffee-100 to-amber-50",
}: CafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={cn(
          "relative overflow-hidden bg-gradient-to-br flex items-center justify-center",
          placeholderColor,
          className
        )}
      >
        <div className="text-center p-4">
          <p className="text-coffee-300 font-body text-xs break-all">{src}</p>
        </div>
      </div>
    );
  }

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
        className="object-cover"
        onError={() => setHasError(true)}
      />
    </div>
  );
}
