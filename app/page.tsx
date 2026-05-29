"use client";
import React, { useState } from 'react'

function Page() {
  const [title,setTitle]=useState("");
  const [amount,setAmount]=useState("");
  const [expenses,setExpenses]=useState([]);

  const expenseHandler = ()=>
  {
    if(!title || !amount) return;

    const newExpenses ={
      title,
      amount:Number(amount)
    }
    setExpenses([...expenses,newExpenses]);
    setTitle("");
    setAmount("");   
  }

  const deleteHandler = ()=>
  {

  }
  return (
    <>
    <div className='flex flex-col  justify-center items-center mx-auto py-20 gap-6'>
      <h1 className='text-2xl  '>Expense Tracker</h1>
      <p className='flex justify-center gap-2'>Enter title
      <input type='text' placeholder='here' onChange={(e)=>setTitle(e.target.value)} value={title} className='border rounded-xl pl-2 w-50'/></p>
      <p className='flex justify-center gap-2'>Enter amount
      <input type='number' placeholder='here' onChange={(e)=>setAmount(e.target.value)} value={amount} className='border rounded-xl pl-2 w-50'/></p>
      <div className='flex '>
      <button onClick={expenseHandler} className='flex border rounded-2xl px-2 hover:bg-black hover:text-white'>Add expense</button>
      <button onClick={deleteHandler} className='flex border rounded-2xl px-2 hover:bg-black hover:text-white'>Delete expense</button>
      </div>
      <div className='flex flex-col mx-auto mt-4'>
      {expenses.map((item,index)=>
      (
        <div key={index} className='flex  '>
          <p >{item.title}:₹{item.amount}</p>
          <p></p>
          

        </div>
      ))}
      
      </div>
    </div>
    </>
  )
}

export default Page