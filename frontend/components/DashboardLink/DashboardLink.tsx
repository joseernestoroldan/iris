import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./DashboardLink.module.css";

interface Props {
  href: string;
  label: string;
  children: ReactNode;
}

const DashboardLink = ({ href, label, children }: Props) => (
  <Link className={styles.link} href={href}>
    <div className={styles.card}>
      {children}
      <p>{label}</p>
    </div>
  </Link>
);

export default DashboardLink;
