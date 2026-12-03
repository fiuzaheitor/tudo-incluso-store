import { icons, Package } from "lucide-react";

const pascal = (name: string) => name.replace(/(^|-)([a-z0-9])/g, (_, __, char: string) => char.toUpperCase());

export function CategoryIcon({ name, size }: { name: string; size: number }) {
  const Icon = icons[pascal(name) as keyof typeof icons] ?? Package;
  return <Icon aria-hidden size={size} />;
}
