import React from "react";
import Link from "next/link";
import { comment } from "../types/comment";

interface CommentListProps {
  comments: comment[];
}

function CommentList({ comments }: CommentListProps) {
  return (
    <div className="comment-list">
      {comments.map((comment) => (
        <div className="comment-email" key={comment.id}>
          <h1>
            <Link href="/">{comment.email}</Link>
          </h1>
          <p>
            <Link href="/">{comment.body}</Link>
          </p>
        </div>
      ))}
    </div>
  );
}

export default CommentList;
