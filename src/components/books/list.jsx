import BookCard from './card';

export default function BookList({ Books }) {
  return (
     <section className="flex flex-col w-full p-4">
      <h2 className="text-3xl font-semibold mb-4"> Available Books </h2>
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {Books.map((book, index) => {
          return (
            <BookCard
              key={index}
              title={book.title}
              author={book.author}
              quantity={book.quantity}
              status={book.status}
            />
          );
        })}
      </section>
    </section>
  );
}