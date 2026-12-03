import Link from "next/link";
import { CalendarRange, Check, Cpu, Wrench } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader/SectionHeader";
import { LINES } from "@/utils/format";
import styles from "./BusinessLines.module.scss";

const FRONTS = [
  {
    type: "product",
    title: "Venda",
    icon: Cpu,
    text: "Notebooks, computadores, componentes, periféricos e softwares originais, com nota fiscal e garantia.",
    scope: ["Loja de hardware", "Venda de softwares", "Redes, Wi-Fi e impressoras"],
    cta: "Ver produtos",
  },
  {
    type: "service",
    title: "Serviços",
    icon: Wrench,
    text: "Técnicos para consertar, configurar e manter a TI da sua casa ou da sua empresa.",
    scope: ["Assistência técnica", "Suporte remoto", "Consultoria em TI", "Hospedagem de sites"],
    cta: "Ver serviços",
  },
  {
    type: "rental",
    title: "Locação",
    icon: CalendarRange,
    text: "Equipamentos por diária para eventos, treinamentos e projetos com prazo para acabar.",
    scope: ["Locação de equipamentos", "Notebooks e servidores", "Projetores e roteadores", "De 1 a 90 dias"],
    cta: "Ver locação",
  },
] as const;

export function BusinessLines() {
  return (
    <section>
      <SectionHeader
        title="Compre, contrate ou alugue"
        text="Três frentes trabalhando juntas para resolver a sua TI, do primeiro equipamento ao suporte do dia a dia."
      />
      <div className={styles.grid}>
        {FRONTS.map(({ type, title, icon: Icon, text, scope, cta }) => (
          <article key={type} data-line={type} className={styles.card}>
            <span className={styles.icon}>
              <Icon aria-hidden size={20} />
            </span>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.text}>{text}</p>
            <ul className={styles.scope}>
              {scope.map((entry) => (
                <li key={entry} className={styles.entry}>
                  <Check aria-hidden size={16} className={styles.check} />
                  {entry}
                </li>
              ))}
            </ul>
            <Link href={LINES[type].href} className={styles.link}>
              {cta}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
