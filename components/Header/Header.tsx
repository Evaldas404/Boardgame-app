import Link from "next/link";
import styles from "./header.module.css";

type HeaderProps = {
  links: {
    title: string;
    link: string;
  }[];
};

const Header = ({ links }: HeaderProps) => {
  return (
    <div className={styles.main}>
      <h1><Link href="/">BoardGames</Link></h1>
      <div className={styles.links}>
        <nav>
          <ul>
            {links.map((link, i) => (
              <li key={i}>
                <Link href={link.link}>{link.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Header;
