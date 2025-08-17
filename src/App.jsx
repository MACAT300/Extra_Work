import React, { useState } from "react";

// 测试数据
const movies = [
  { id: 1, title: "盗梦空间", genre: "科幻" },
  { id: 2, title: "蝙蝠侠：黑暗骑士", genre: "动作" },
  { id: 3, title: "星际穿越", genre: "科幻" },
  { id: 4, title: "爱乐之城", genre: "音乐剧" },
  { id: 5, title: "寄生虫", genre: "惊悚" },
];

function App() {
  // Watchlist 状态
  const [watchlist, setWatchlist] = useState([]);

  // 加入 Watchlist（默认 watched: false）
  const addToWatchlist = (movie) => {
    const alreadyInList = watchlist.some((m) => m.id === movie.id);
    if (!alreadyInList) {
      setWatchlist([...watchlist, { ...movie, watched: false }]);
    }
  };

  // 切换 watched 状态
  const toggleWatched = (id) => {
    setWatchlist(
      watchlist.map((m) => (m.id === id ? { ...m, watched: !m.watched } : m))
    );
  };

  return (
    <div>
      <h1>电影清单</h1>

      {/* 全部电影 */}
      <section>
        <h2>全部电影</h2>
        <ul>
          {movies.map((m) => (
            <li key={m.id}>
              <strong>{m.title}</strong> — {m.genre}{" "}
              <button onClick={() => addToWatchlist(m)}>加入 Watchlist</button>
            </li>
          ))}
        </ul>
      </section>

      {/* Watchlist */}
      <section>
        <h2>你的 Watchlist</h2>
        {watchlist.length === 0 ? (
          <p>（现在是空的）</p>
        ) : (
          <ul>
            {watchlist.map((m) => (
              <li key={m.id}>
                <strong>{m.title}</strong> — {m.genre} —{" "}
                {m.watched ? "已观看 ✅" : "未观看 ❌"}{" "}
                <button onClick={() => toggleWatched(m.id)}>
                  {m.watched ? "标记为未观看" : "标记为已观看"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
