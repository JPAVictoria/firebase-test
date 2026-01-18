'use client'

import { useState, useEffect } from 'react'
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../lib/firebase'

export default function Crud() {
  const [items, setItems] = useState([])
  const [newItem, setNewItem] = useState({ name: '', value: '' })
  const [loading, setLoading] = useState(true)

  // Fetch items function (separated so we can reuse it)
  const fetchItems = async () => {
    try {
      setLoading(true)
      const querySnapshot = await getDocs(collection(db, 'items'))
      const itemsList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }))
      setItems(itemsList)
    } catch (error) {
      console.error('Error fetching items:', error)
    } finally {
      setLoading(false)
    }
  }

  // Fetch items only once on component mount
  useEffect(() => {
    fetchItems()
  }, []) // Empty dependency array - runs once

  const addItem = async (e) => {
    e.preventDefault()
    if (newItem.name !== '' && newItem.value !== '') {
      try {
        await addDoc(collection(db, 'items'), {
          name: newItem.name.trim(),
          value: newItem.value.trim()
        })
        setNewItem({ name: '', value: '' })
        await fetchItems() // Refetch after adding
      } catch (error) {
        console.error('Error adding item:', error)
      }
    }
  }

  const deleteItem = async (id) => {
    try {
      await deleteDoc(doc(db, 'items', id))
      await fetchItems() // Refetch after deleting
    } catch (error) {
      console.error('Error deleting item:', error)
    }
  }

  return (
    <main className='flex min-h-screen flex-col items-center justify-between p-24 bg-gray-50'>
      <div className='z-10 w-full max-w-5xl items-center justify-between font-mono text-sm'>
        <h1 className='text-4xl p-4 text-center text-gray-800'>Firestore CRUD</h1>
        <div className='bg-white p-4 rounded-lg shadow-md'>
          <form onSubmit={addItem} className='grid grid-cols-6 items-center text-black'>
            <input
              value={newItem.name}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              className='col-span-2 p-3 border rounded-lg'
              type='text'
              placeholder='Enter Item'
            />
            <input
              value={newItem.value}
              onChange={(e) => setNewItem({ ...newItem, value: e.target.value })}
              className='col-span-2 p-3 border mx-3 rounded-lg'
              type='text'
              placeholder='Enter Value'
            />
            <button className='text-white bg-blue-600 hover:bg-blue-700 p-3 text-xl rounded-lg' type='submit'>
              +
            </button>
          </form>
          <ul>
            {loading ? (
              <p className='text-gray-600 p-4'>Loading...</p>
            ) : items.length < 1 ? (
              <p className='text-gray-600 p-4'>No items found. Add one above!</p>
            ) : (
              items.map((item) => (
                <li key={item.id} className='my-4 w-full flex justify-between bg-gray-100 rounded-lg shadow'>
                  <div className='p-4 w-full flex justify-between items-center'>
                    <span className='capitalize text-gray-800'>{item.name}</span>
                    <span className='text-gray-600'>{item.value}</span>
                  </div>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className='p-4 border-l-2 border-gray-200 hover:bg-red-500 hover:text-white w-16 rounded-r-lg transition-colors'
                  >
                    X
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </main>
  )
}
