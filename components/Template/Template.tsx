import { headerLinks } from "@/links/headerLinks";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import styles from "./template.module.css";

type TemplateProps = {
  children: React.ReactNode;
};

const Template = ({ children }: TemplateProps) => {
  return (
    <div className={styles.container}>
      <Header links={headerLinks} />
      <div className={styles.contentWrapper}>{children}</div>
      <Footer />
    </div>
  );
};

export default Template;
