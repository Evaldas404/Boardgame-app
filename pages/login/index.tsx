import styles from "./loginPage.module.css";
import LoginForm from "@/components/LoginForm/LoginForm";
import Template from "@/components/Template/Template";

const loginPage = () => {
  return (
    <Template>
        <h1 className={styles.title}>BoardGames</h1>
        <LoginForm />
    </Template>
  );
};

export default loginPage;
