type Props = {
  href: string;
  children: React.ReactNode;
  small?: boolean;
};

export default function Button({ href, children, small }: Props) {
  const size = small ? "px-4 py-2 text-[0.95rem]" : "px-6 py-3.5";
  return (
    <a
      href={href}
      className={`inline-block rounded-sm bg-fjord font-medium text-birch no-underline hover:bg-lingon ${size}`}
    >
      {children}
    </a>
  );
}
