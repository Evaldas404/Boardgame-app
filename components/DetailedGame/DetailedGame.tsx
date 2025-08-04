/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */


import { Game } from "@/types/boardgame";
import styles from "./DetailedGame.module.css";
import ConfirmModal from "../ConfirmModal/ConfirmModal";
import { useState } from "react";
import { useRouter } from "next/router";
import { deleteBoardgameById } from "@/pages/api/fetch";

type DetailedGameProps = {
  game: Game;
};

const DetailedGame = ({ game }: DetailedGameProps) => {
  const [deletedIniated, setDeletedIniated] = useState(false);

  const router = useRouter();

  const deleteHandle = async (id: string) => {
    try {
      const response = await deleteBoardgameById(id);

      if (response.status === 200) {
        setTimeout(() => {
          router.push("/");
        }, 500);
        return;
      }
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <>
      <div className={styles.main}>
        <div className={styles.left}>
          <img src={game.imgUrl} />
        </div>
        <div className={styles.right}>
          <h2>{game.title}</h2>
          <p>{game.description}</p>
          <h4>Rating: {game.rating}</h4>
          <h4>Release Year: {game.releaseYear}</h4>
          <h4>Dificulty: {game.dificulty}</h4>
        </div>
        <button
          className={styles.deleteBtn}
          onClick={() => {
            setDeletedIniated(true);
          }}
        >
          Delete
        </button>
        {deletedIniated && (
          <ConfirmModal
            title="Do you really want to delete ?"
            onCancel={() => setDeletedIniated(false)}
            onConfirm={() => deleteHandle(game.id)}
          />
        )}
      </div>
    </>
  );
};

export default DetailedGame;
