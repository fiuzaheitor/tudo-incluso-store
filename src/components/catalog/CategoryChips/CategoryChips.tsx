import { FilterChip } from "@/components/ui/FilterChip/FilterChip";
import type { Category } from "@/types/api";
import styles from "./CategoryChips.module.scss";

type Props = { categories: Category[]; active: string; href: (slug: string) => string };

export function CategoryChips({ categories, active, href }: Props) {
  return (
    <nav aria-label="Categorias" className={styles.nav}>
      <ul className={styles.list}>
        <li>
          <FilterChip href={href("")} active={!active}>
            Todas
          </FilterChip>
        </li>
        {categories.map((category) => (
          <li key={category.id}>
            <FilterChip href={href(category.slug)} active={active === category.slug} line={category.type}>
              {category.name}
            </FilterChip>
          </li>
        ))}
      </ul>
    </nav>
  );
}
