import Link from "next/link";
import { Logo } from "../Logo/Logo";
import styles from "./Footer.module.scss";

const COLUMNS = [
  {
    title: "Loja",
    links: [
      ["Produtos", "/produtos"],
      ["Serviços", "/servicos"],
      ["Locação", "/locacao"],
      ["Ofertas", "/ofertas"],
    ],
  },
  {
    title: "Sua conta",
    links: [
      ["Entrar", "/entrar"],
      ["Criar conta", "/cadastro"],
      ["Meus pedidos", "/conta/pedidos"],
      ["Carrinho", "/carrinho"],
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div>
          <Logo />
          <p className={styles.about}>Produtos, serviços e locação de TI. Tudo incluso: da compra do notebook à configuração da rede.</p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h2 className={styles.title}>{column.title}</h2>
            <ul className={styles.list}>
              {column.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className={styles.link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h2 className={styles.title}>Atendimento</h2>
          <ul className={styles.list}>
            <li>atendimento@tudoincluso.dev</li>
            <li>(63) 3214-0000</li>
            <li>Segunda a sábado, das 8h às 18h</li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p>Tudo Incluso Store, projeto acadêmico de web commerce de informática.</p>
          <p>Pix, cartão e boleto em modo de demonstração: nenhuma cobrança é feita.</p>
        </div>
      </div>
    </footer>
  );
}
