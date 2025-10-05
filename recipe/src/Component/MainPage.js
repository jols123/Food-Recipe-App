import React, { useState } from 'react'
import Mealcards from './Mealcards'

const MainPage = () => {  
  const [data,setData]  =useState();
  const [search, setSearch] = useState("");
  const [msg,setmsg]= useState("");

  const handleInput =(e)=>{
    setSearch(e.target.value);
  }

  const myFun = async()=> {
    if(search ===""){
      setmsg("Please Enter Something")
    }
    else{
      const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);      
      const jsonData = await get.json();
      //console.log(jsonData);
      setData(jsonData.meals)
      setmsg("")
    }
  }
  return (
    <>
    <h1 className='head'>FOOD RECIPE APP</h1>
    <div className='container'>
        <div className='searchBar'>
            <input type='text' placeholder='Enter Dishes' onChange={handleInput}/>
            <button onClick={myFun}>Search</button>
        </div>   
        <h4 className='msg'>{msg}</h4>  
        <div>
          <Mealcards detail={data}/>
        </div>
    </div>
    </>
  )
}

export default MainPage;
