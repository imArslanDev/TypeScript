interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

async function dataFetch<T>(url: string): Promise<T[]> {
  try {
    const res = await fetch(url);
    const data: T[] = await res.json();
    return data;
  } catch (error: any) {
    throw new Error("Message", error.message);
  }
}

const url = "https://jsonplaceholder.typicode.com/todos";
dataFetch<Todo>(url).then((data) => {
  const titles = data.map((todo) => todo.title);
  console.log(titles);
});

const url2 = "https://jsonplaceholder.typicode.com/posts";
dataFetch<Post>(url2).then((data) => {
    const body = data.map(post => post.body);
    // console.log(body)
});
