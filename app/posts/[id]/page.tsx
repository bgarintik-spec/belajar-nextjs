import React from "react";
import { getDetailPost } from "@/app/lib/api";

interface PageProps {
  params: {
    id: number;
  };
}

async function page({ params }: PageProps) {
  const { id } = await params;
  const DetailPost = await getDetailPost(id);
  console.log(DetailPost);
  return (
    <div className="post-detail">
      <h1>{DetailPost.title}</h1>
      <div className="content">{DetailPost.body}</div>
    </div>
  );
}

export default page;
