import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
  return (
    <article
      className={`group flex h-full min-h-72 min-w-0 flex-col items-center justify-center rounded-md border border-fjord/70 bg-birch p-5 text-center text-fjord transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-out md:hover:-translate-y-1 md:hover:scale-[1.025] hover:border-birch/40 hover:bg-fjord hover:text-birch hover:shadow-[0_18px_35px_rgba(20,48,74,0.16)] md:min-h-80 lg:min-h-96 ${className}`}
    >
      {children}
    </article>
  );
}
