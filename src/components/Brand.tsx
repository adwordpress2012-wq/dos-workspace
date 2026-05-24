import Image from "next/image";

type BrandProps = {
  size?: "nav" | "footer";
};

const sizeClasses = {
  nav: "h-11 w-auto sm:h-12 lg:h-14",
  footer: "h-10 w-auto sm:h-11",
};

export function Brand({ size = "nav" }: BrandProps) {
  return (
    <a href="#top" className="inline-flex items-center" aria-label="DOS Workspace home">
      <Image
        src="/dos-workspace-logo.png"
        alt="DOS Workspace"
        width={1774}
        height={887}
        priority={size === "nav"}
        quality={100}
        sizes={size === "nav" ? "(min-width: 1024px) 224px, (min-width: 640px) 192px, 176px" : "(min-width: 640px) 160px, 140px"}
        className={sizeClasses[size]}
      />
    </a>
  );
}
