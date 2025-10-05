import React, { Suspense, useEffect, useState } from 'react';
import Book from './Book';

const Books = ({data}) => {
    //const [allBooks, setAllBooks] = useState([])

    // useEffect(()=> {
    //     fetch("/booksData.json")
    //     .then(res => res.json())
    //     .then(data => {setAllBooks(data)})
    // },[])
    // console.log(allBooks)

   // const bookPromise = fetch('/bookData.json').then(res => res.json())
    return (
        <div>
            <h1 className='text-3xl text-center p-6'>books</h1>
            <Suspense fallback={<span> Books are loading...</span>}>
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
             {
                data.map(book=> <Book book={book} key={book.id}></Book>)
            }
           </div>
            </Suspense>
        </div>
    );
};

export default Books;