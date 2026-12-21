import { safeHttpsLink } from "../common/publicLinks";
import React, { useState, useEffect } from "react";
import $ from "jquery";
import "../static/styles/blog/blog.css";
import Title from "../common/title";
import Loading from "../common/loading";

const Blog = ({ username }) => {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const extractImageUrlFromContent = (content) => {
    const parser = new DOMParser();
    const htmlDoc = parser.parseFromString(content, "text/html");
    const imgTag = htmlDoc.querySelector("figure img");
    return imgTag ? safeHttpsLink(imgTag.src) : null; // Return the src if an img tag is found, otherwise null
  };

  useEffect(() => {
    const request = $.ajax({
      url: "https://api.rss2json.com/v1/api.json",
      method: "GET",
      dataType: "json",
      data: {
        rss_url: `https://medium.com/feed/@${username}`,
      },
    })
      .done(function (response) {
        if (response.status !== "ok") {
          setFailed(true);
          setIsLoading(false);
          return;
        }
        setPosts(Array.isArray(response.items) ? response.items : []);
        setIsLoading(false);
      })
      .fail(function (error) {
        if (error.statusText === "abort") return;
        setFailed(true);
        setIsLoading(false);
      });
    return () => request.abort();
  }, [username]);

  return (
    <div className="Blog-container section">
      <Title />
      <div className="container">
        <div className="heading">
          <h1>Recent Posts</h1>
        </div>
        <div className="Blog ">
          {failed && <p role="status">Articles are temporarily unavailable. <a href="https://himanshu-dev.medium.com/">Read on Medium</a></p>}
          {isLoading ? (
            <Loading />
          ) : (
            <div className="Blog-grid">
              {posts.map((post) => {
                const imageUrl = extractImageUrlFromContent(post.content);
                return (
                  <div
                    key={post.guid}
                    className="Blog-card"
                    onClick={() => setSelectedPost(post)}
                  >
                    {imageUrl && <img src={imageUrl} alt={post.title} loading="lazy" />}
                    <small>By:{post.author}</small>
                    <h3>{post.title}</h3>
                    <span className="Blog-card-bottom">
                      <button className="Blog-button">Read More</button>
                    </span>
                  </div>
                );
              })}
            </div>
          )}
          {selectedPost && (
            <div className="Blog-overlay" onClick={() => setSelectedPost(null)}>
              <div
                className="Blog-overlay-content"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="Blog-overlay-close"
                  onClick={() => setSelectedPost(null)}
                >
                  X
                </button>
                <h2>{selectedPost.title}</h2>
                <p style={{ whiteSpace: "pre-wrap" }}>
                  {new DOMParser().parseFromString(selectedPost.content || "", "text/html").body.textContent}
                </p>
                <a
                  href={safeHttpsLink(selectedPost.link) || "https://himanshu-dev.medium.com/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="Blog-overlay-button"
                >
                  Read on Medium
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Blog;
