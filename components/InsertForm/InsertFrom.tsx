import { useState } from "react";
import styles from "./InsertForm.module.css";
import RangeSelector from "../RangeSelector/RangeSelector";
import { useRouter } from "next/router";
import { generateRange } from "@/utils/range";
import { insertBoardgame } from "@/pages/api/fetch";

const InsertFrom = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [playTimeMin, setPlayTimeMin] = useState("");
  const [bestStartPlayAtAge, setBestStartPlayAtAge] = useState("");
  const [rating, setRating] = useState("");
  const [dificulty, setDificulty] = useState("");
  const [boxSize, setBoxSize] = useState("");
  const [ratingCount, setRatingCount] = useState("");

  const [canPlayPersons, setCanPlayPersons] = useState<[number, number]>([
    5, 10,
  ]);
  const [bestPlayPersons, setBestPlayPersons] = useState<[number, number]>([
    5, 10,
  ]);

  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const router = useRouter();

  const onInsertBoardgame = async () => {
    if (success === true) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    try {
      const game = {
        title: title,
        description: description,
        imgUrl: imgUrl,
        releaseYear: Number(releaseYear),
        playTimeMin: Number(playTimeMin),
        bestStartPlayAtAge: Number(bestStartPlayAtAge),
        rating: Number(rating),
        dificulty: Number(dificulty),
        boxSize: boxSize,
        ratingCount: Number(ratingCount),
        canPlayPersons: generateRange(canPlayPersons),
        bestPlayPersons: generateRange(bestPlayPersons),
      };

      const response = await insertBoardgame(game);

      console.log(response);

      if (response.status === 201) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/");
        }, 1000);
        return;
      }
    } catch (err) {
      setError(true);
      console.log(err);
    }
  };

  return (
    <div className={styles.main}>
      {success && (
        <div className={styles.successBanner}>Added successfully!</div>
      )}
      <h1>Insert Boardgame</h1>
      <input
        placeholder="title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="description"
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="imgUrl"
        type="text"
        value={imgUrl}
        onChange={(e) => setImgUrl(e.target.value)}
      />
      <input
        placeholder="release year"
        type="text"
        value={releaseYear}
        onChange={(e) => setReleaseYear(e.target.value)}
      />
      <input
        placeholder="play time min"
        type="text"
        value={playTimeMin}
        onChange={(e) => setPlayTimeMin(e.target.value)}
      />
      <input
        placeholder="best start play at age"
        type="text"
        value={bestStartPlayAtAge}
        onChange={(e) => setBestStartPlayAtAge(e.target.value)}
      />
      <input
        placeholder="rating"
        min={1}
        max={10}
        step={0.1}
        type="text"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      <input
        min={1}
        max={5}
        step={0.1}
        placeholder="dificulty"
        type="text"
        value={dificulty}
        onChange={(e) => setDificulty(e.target.value)}
      />
      <input
        placeholder="box size"
        type="text"
        value={boxSize}
        onChange={(e) => setBoxSize(e.target.value)}
      />
      <input
        placeholder="rating count"
        type="text"
        value={ratingCount}
        onChange={(e) => setRatingCount(e.target.value)}
      />

      <RangeSelector
        values={canPlayPersons}
        setValues={setCanPlayPersons}
        label="Can Play"
      />
      <RangeSelector
        values={bestPlayPersons}
        setValues={setBestPlayPersons}
        label="Best to play"
      />
      <button onClick={onInsertBoardgame}>Insert</button>
      {error && <p className={styles.errorMessage}>Fill all boxes</p>}
    </div>
  );
};

export default InsertFrom;
