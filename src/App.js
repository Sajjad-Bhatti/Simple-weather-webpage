import logo from './logo.svg';
import './App.css';
import Category from './Category';
import axios from 'axios';
import { useEffect, useState } from 'react';

function App() {

  let [finalCategory, setFinalCategory] = useState([])
  let [finalProducts, setFinalProducts] = useState([]);
  let [catName, setCatName] = useState('');


  let getCategory = () => {
    axios.get('https://dummyjson.com/products/category-list')
      .then((res) => res.data)
      .then((finalRes) => {
        setFinalCategory(finalRes);
      })
  }

  let getProducts = () => {
    axios.get('https://dummyjson.com/products')
      .then((res) => res.data)
      .then((finalRes) => {
        setFinalProducts(finalRes.products);

      })
  }



  useEffect(() => {
    getCategory();
    getProducts();

  }, [])

  useEffect(() => {
    if (catName !== "") {
      axios.get(`https://dummyjson.com/products/category/${catName}`)
        .then((res) => res.data)
        .then((finalRes) => {
          setFinalProducts(finalRes.products);
        })
    }


  }, [catName])



  let pitems = finalProducts.map((value, index) => {
    return (
      <ProductsItems key={index} pdata={value} />
    )
  })

  return (
    <>
      <div className='py-[48p]'>
        <div className='max-w-[1320px] mx-auto'>
          <h2 className='text-center text-[40px]  font-serif mb-[30px]'>Our Products</h2>
          <div className='grid grid-cols-[30%_auto] gap-[20px]'>
            <div>
              <Category finalCategory={finalCategory} setCatName={setCatName} />
            </div>
            <div className='grid grid-cols-3 gap-4'>

              {
                setCatName.length >= 1 ?
                  pitems
                  :
                  'No Product Found'
              }

            </div>
          </div>
        </div>

      </div>


    </>
  );
}

export default App;

function ProductsItems({ pdata }) {
  return (
    <div className='shadow-lg text-center  cursor-pointer'>
      <img src={pdata.thumbnail} className='bg-slate-300 rounded-md w-[100%] h-[220px]' />
      <h4>{pdata.title}</h4>
      <b>${pdata.price}</b>
    </div>

  )
}



