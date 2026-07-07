import React, { useEffect, useState } from "react";
import { getPosts, deletePost, updatePost } from "../services/api";
import PostForm from "./PostForm";

export default function Dashboard({ token }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      setPosts(await getPosts());
    }
    fetchData();
  }, []);

  const handleAdd = (post) => {
    setPosts([post, ...posts]);
  };

  const handleDelete = async (id) => {
    await deletePost(id, token);
    setPosts(posts.filter((p) => p.id !== id));
  };

  const handleUpdate = async (id) => {
    const newTitle = prompt("Enter new title:");
    const newContent = prompt("Enter new content:");
    if (newTitle && newContent) {
      const updated = await updatePost(id, { title: newTitle, content: newContent }, token);
      setPosts(posts.map((p) => (p.id === id ? updated : p)));
    }
  };

  return (
    <div>
      <h2>Dashboard</h2>
      {token && <PostForm token={token} onAdd={handleAdd} />}
      <ul>
        {posts.map((p) => (
          <li key={p.id} className="post-card">
            <h3>{p.title}</h3>
            <p>{p.content}</p>
            {token && (
              <>
                <button onClick={() => handleUpdate(p.id)}>Update</button>
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
