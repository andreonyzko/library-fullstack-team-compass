import "./style.css";

interface BookCardProps {
  title: string;
  author: string;
}

export default function BookCard({ title, author }: BookCardProps) {
  return (
    <div className="book-card">
      <div className="book-card-info">
        <h3 className="book-title">{title}</h3>
        <p className="book-author">{author}</p>
      </div>
      <div className="book-card-actions">
        <button>Emprestar</button>
      </div>
    </div>
  );
}
