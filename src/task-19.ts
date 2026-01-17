import axios from "axios";
import type { User } from "./task-17";

const fetchUser = async (userId: number): Promise<User> => {
  const response = await axios.get<User>(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );
  return response.data;
};

const getUserName = async (id: number): Promise<void> => {
  const user: User = await fetchUser(id);
  console.log(user.name);
};

getUserName(1);
