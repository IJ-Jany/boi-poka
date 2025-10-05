import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../utility/addToDb';
import Book from '../books/Book';

const ReadList = () => {

    const data = useLoaderData();
    const [readList,setReadList] = useState([])
    const [sort,setSort] = useState("")

useEffect(()=> {
    const storedBookData  = getStoredBook() ;
    const convertStoredBook = storedBookData.map(id=>parseInt(id))
    const myReadList = data.filter(book=> convertStoredBook.includes(book.bookId))
    setReadList(myReadList)
},[])

const handleSort=(type)=>{
setSort(type)
if(type == "pages"){
const sortedByPage = [...readList].sort((a,b)=>a.totalPages - b.totalPages)
setReadList(sortedByPage)
}
if(type == "ratings"){
  const sortedByrating = [...readList].sort((a,b)=>a.rating - b.rating)
setReadList(sortedByrating)  
}
}


    return (
        <div>
            <details className="dropdown">
  <summary className="btn m-1">sort by:{sort?sort:""} </summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a onClick={()=>handleSort("pages")}>Pages</a></li>
    <li><a onClick={()=>handleSort("ratings")}>Ratings</a></li>
  </ul>
</details>
       
         <Tabs>
    <TabList>
      <Tab>My Read List</Tab>
      <Tab>WishList</Tab>
    </TabList>

    <TabPanel>
      <h2>Book i Read {readList.length}</h2>
      {
        readList.map(b=><Book key={b.bookId} singleBook={b}></Book>)
      }
    </TabPanel>
    <TabPanel>
      <h2>WishList</h2>
    </TabPanel>
  </Tabs>
   </div>
    );
};

export default ReadList;