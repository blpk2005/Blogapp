import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg overflow-hidden">
      {post.imageURL && (
        <img src={post.imageURL} alt={post.title} className="h-48 w-full object-cover" />
      )}
      <div className="p-4">
        <h2 className="text-xl font-bold">{post.title}</h2>
        <p className="text-gray-500 text-sm mb-2">By {post.username}</p>
        <Link to={`/post/${post._id}`} className="text-blue-500 hover:underline">
          Read more →
        </Link>
      </div>
    </div>
  );
}
