import { UserPayloadModel } from "@/models/User";
import axios from "axios";

export default async function createNewUser(
  user: UserPayloadModel,
): Promise<boolean> {
  try {
    const res = await axios.post(`http://localhost:8080/user/create`, user, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.status == 200) {
      return true;
    }
    return false;
  } catch (e) {
    console.log("error creating user:", e);
    return false;
  }
}
