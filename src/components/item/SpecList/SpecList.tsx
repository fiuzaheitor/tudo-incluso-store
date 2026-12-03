import styles from "./SpecList.module.scss";

const parseSpecs = (specs: string) =>
  specs
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const colon = line.indexOf(":");
      return colon > 0 ? [line.slice(0, colon).trim(), line.slice(colon + 1).trim()] : [line, ""];
    });

export function SpecList({ specs }: { specs: string }) {
  const rows = parseSpecs(specs);
  if (!rows.length) return null;

  return (
    <section>
      <h2 className={styles.title}>Especificações</h2>
      <dl className={styles.list}>
        {rows.map(([label, value], i) => (
          <div key={i} className={styles.row}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.value}>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
