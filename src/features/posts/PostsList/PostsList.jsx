import React, { useState } from "react";
import { useSelector } from "react-redux";
import { selectAllPosts } from "../postsSlice.js";
import "./PostsList.css";
import PostAuthor from "../PostAuthor/PostAuthor.jsx";
import TimeAgo from "../TimeAgo.jsx";
import ReactionButtons from "../ReactionButtons/ReactionButtons.jsx";

const PostsList = () => {
  const posts = useSelector(selectAllPosts);
  const [expandedPosts, setExpandedPosts] = useState({});

  const toggleExpand = (postId) => {
    setExpandedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const orderedPosts = posts
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));

  const renderedPosts = orderedPosts.map((post) => {
    const isExpanded = expandedPosts[post.id] || false;
    const isLong = post.content.length > 100;

    return (
      <article className="post" key={post.id}>
        <h3>{post.title}</h3>
        <p>
          {isExpanded || !isLong
            ? post.content
            : post.content.substring(0, 100) + "..."}
          {isLong && (
            <span
              onClick={() => toggleExpand(post.id)}
              style={{ color: "blue", cursor: "pointer", marginLeft: "5px" }}>
              {isExpanded ? "see less" : "see more"}
            </span>
          )}
        </p>
        <p className="postCredit">
          <PostAuthor userId={post.userId} />
          <TimeAgo timestamp={post.date} />
        </p>
        <ReactionButtons post={post} />
      </article>
    );
  });

  return (
    <section className="posts">
      <h2>Posts</h2>
      {renderedPosts}
    </section>
  );
};

export default PostsList;
