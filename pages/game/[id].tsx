/* eslint-disable @typescript-eslint/no-unused-expressions */
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import DetailedGame from "@/components/DetailedGame/DetailedGame";
import { getBoardgameByID } from "../api/fetch";
import Template from "@/components/Template/Template";

const GamePage = () => {
  const router = useRouter();
  const [game, setGame] = useState(null);

  const getDetailedGame = async (id: string) => {
    const response = await getBoardgameByID(id);
    setGame(response.data.game);
  };

  useEffect(() => {
    router.query.id && getDetailedGame(router.query.id as string);
  }, [router.query.id]);
  return <Template>{game && <DetailedGame game={game} />}</Template>;
};

export default GamePage;
