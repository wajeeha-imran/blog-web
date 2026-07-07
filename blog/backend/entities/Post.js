import { EntitySchema } from "typeorm";

const Post = new EntitySchema({
  name: "Post",
  tableName: "posts",
  columns: {
    id: { primary: true, type: "int", generated: true },
    title: { type: "varchar" },
    content: { type: "text" },
    createdAt: { type: "timestamp", createDate: true },
  },
});

export default Post;
