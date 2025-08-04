import { GameInsert } from "@/types/boardgame";
import axios from "axios";
import Cookies from "js-cookie";

const jwt = Cookies.get("@user_jwt");

const BASE_URL = "https://boardgame-api-ektx.onrender.com";

export const getAllBoardgames = async () => {
  const response = await axios.get(`${BASE_URL}/games`, {
    headers: {
      Authorization: jwt,
    },
  });
  return response;
};

export const login = async (loginData: { email: string; password: string }) => {
  const response = await axios.post(`${BASE_URL}/users/login`, loginData);
  return response;
};

export const getBoardgameByID = async (id: string) => {
  const response = await axios.get(`${BASE_URL}/games/${id}`, {
    headers: { Authorization: jwt },
  });
  return response;
};

export const deleteBoardgameById = async (id: string) => {
  const response = await axios.delete(`${BASE_URL}/games/${id}`, {
    headers: { Authorization: jwt },
  });

  return response;
};

export const insertBoardgame = async (game: GameInsert) => {
  const response = await axios.post(`${BASE_URL}/games`, game, {
    headers: { Authorization: jwt },
  });
  return response;
};
