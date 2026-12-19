import Comment from "./Comment.jsx";
import styles from "./CommentList.module.css";

export default function CommentList({ comments, user }) {
  return (
    <div className={styles.commentList}>
      {comments.map((comment) => {
        return <Comment key={comment.id} comment={comment} user={user} />;
      })}
    </div>
  );
}
