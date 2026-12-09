import Image from "next/image";

export default function BookCard({title, author, quantity, status}) {
  return (
    <div className="border border-gray-400 rounded-2xl w-48 pb-2 overflow-hidden shadow-xl">
        <Image 
        src='/assets/book-cover.jpg' 
        alt="book-cover" 
        width={365} 
        height={547} 
        loading="eager"
        />
        <div className="mt-4 pl-2 pr-2">
        <div className="flex gap-2">
            <span>Title: </span>
            <h3 className="truncate">{title}</h3>
        </div>
        <div className="flex gap-2">
            <span>Author: </span>
            <p className="truncate">{author}</p>
        </div>
        <div className="flex gap-2">
            <span>Quantity: </span>
            <p>{quantity}</p>
        </div>
        <div className="flex gap-2">
             <span>Status: </span>
             <p>{status}</p>
        </div>
       </div>
       <div className="flex w-full justify-center px-2">
        <button className="bg-violet-400 w-full p-2 rounded-lg text-white font-semibold shadow-lg hover:scale-105 ">Borrow Now</button>
       </div>
    </div>
  );
}
