import axios from "axios";

interface PartialPost {
  title: string;
  body: string;
}

interface Post extends PartialPost {
  userId: number;
  id: number;
}

const fetchPosts = async (): Promise<Post[]> => {
  const { data } = await axios.get<Post[]>(
    "https://jsonplaceholder.typicode.com/posts"
  );
  return data;
};

const logThreePosts = async (): Promise<void> => {
  const list: PartialPost[] = [];
  const firstThree: Post[] = (await fetchPosts()).slice(0, 3);
  firstThree.forEach(({ title, body }) => {
    list.push({ title, body });
  });
  console.log(list);
};

logThreePosts();
