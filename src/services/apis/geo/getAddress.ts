import axios from "axios";
import { Position } from "@/types";

export const getAddress = async (position: Position): Promise<string> => {
  try {
    const res = await axios.get(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.lat}&lon=${position.lng}`,
    );

    return res.data.display_name;
  } catch (error) {
    console.error(error);
    return "Unable to get address";
  }
};