/* eslint-disable react-hooks/exhaustive-deps */

import Wrapper from "@/components/Card/Wrapper/Wrapper";
import { Game } from "@/types/boardgame";
import axios from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { getAllBoardgames } from "./api/fetch";
import Template from "@/components/Template/Template";

const MainPage = () => {
  const [games, setGames] = useState<Game[]>([]);

  const router = useRouter();

  const fetchGames = async () => {
    try {
      const response = await getAllBoardgames();

      setGames(response.data.games);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        router.push("/login");
      }

      console.log(err);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);
  return (
    <Template>
      <Wrapper games={games} />
    </Template>
  );
};

export default MainPage;
