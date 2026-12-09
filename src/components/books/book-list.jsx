import BookCard from "./book-card";

export default function BookList({ Books, isLoading }) {
  if (isLoading) {
    return <p>Loading Books...</p>;
  }

  if (Books.length === 0) {
    return <p>No Books Found</p>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Books.map((book) => {
        return (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            quantity={book.quantity}
            category={book.category}
          />
        );
      })}
    </div>
  );
}