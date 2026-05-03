import { useFetch } from '../hooks/useFetch'

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts'

export function ApiData() {
  const { data, loading, error } = useFetch(POSTS_URL)

  return (
    <div className="page">
      <h1>API data</h1>

      {loading && <p className="page-muted">Loading posts…</p>}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && Array.isArray(data) && (
        <ul className="posts-list">
          {data.slice(0, 20).map((post) => (
            <li key={post.id} className="card post-card">
              <h2 className="post-card__title">{post.title}</h2>
              <p className="post-card__body">{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
