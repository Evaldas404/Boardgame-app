/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import styles from "./card.module.css";

type CardProprs = {
  id: string;
  imgUrl: string;
  title: string;
  description: string;
};

const Card = ({ id, imgUrl, title, description }: CardProprs) => {
  return (
    <Link href={`game/${id}`}>
      <div className={styles.main}>
        <div className={styles.imgWrapper}>
          <img src={imgUrl} />
        </div>
        <div className={styles.data}>
          <h2 className={styles.title}>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default Card;
