import { Post } from "../types/post";
export async function getLastPost(): Promise<Post[]> {
  const result = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );
  const posts = await result.json();
  return posts;
}

export async function getAllPost(): Promise<Post[]> {
  const result = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await result.json();
  return posts;
}

export async function getLastComment() {
  const result = await fetch(
    "https://jsonplaceholder.typicode.com/comments?_limit=5",
  );
  const comments = await result.json();
  return comments;
}

export async function getDetailPost(id: number): Promise<Post> {
  const result = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  );
  const detailPost = await result.json();
  return detailPost;
}
