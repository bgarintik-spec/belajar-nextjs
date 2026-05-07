import { get } from "http";
import Link from "next/link";
import { getLastComment, getLastPost } from "./lib/api";
import PostList from "./components/PostList";
import CommentList from "./components/CommentList";

export default async function home() {
  const posts = await getLastPost();
  const comments = await getLastComment();
  return (
    <>
      <div className="main-heading">
        <h1>Selamat Datang di NextJS News</h1>
        <p className="subtitle">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem optio
          autem corporis at velit aliquid ratione odit deserunt pariatur, vitae
          sequi! Minima aliquid quaerat ex, harum perspiciatis iure consequatur
          molestias dolorem corporis facilis possimus nihil, molestiae quae
          nostrum obcaecati fugiat officia magni suscipit minus accusantium
          necessitatibus dolore consequuntur maiores!
        </p>
      </div>
      <PostList posts={posts} />
    </>
  );
}
