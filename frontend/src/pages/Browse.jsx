import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import CartContext from '../context/CartContext';

export default function Browse() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios.get('http://localhost:8000/api/v1/product/getProducts')
      .then((response) => setProducts(response.data.products || []))
      .catch((error) => {
        console.error('Error fetching products:', error);
        toast.error('Unable to load products.',{
          id:"load-error"
        });
      });
  }, []);

  return (
    // <section className="mx-auto max-w-[1500px] px-3 py-4 sm:px-5 sm:py-6 lg:px-7">
    <section className="w-full px-3 py-4 sm:px-4 sm:py-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600 sm:text-xs">Discover</p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Browse Products</h1>
        </div>
        <p className="text-xs text-slate-500 sm:text-sm">{products.length} items</p>
      </div>
      {products.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 items-start gap-2.5 min-[560px]:grid-cols-3 min-[1200px]:grid-cols-4 sm:gap-4">
          {products.map((product) => (
            <article key={product._id} className="group min-w-0 self-start overflow-hidden rounded-xl border border-slate-200/80 bg-white p-2 shadow-sm transition duration-200 hover:shadow-md sm:rounded-2xl sm:p-3">
              <button className="w-full text-left" onClick={() => navigate(`/product/${product._id}`)}>
                <div className="flex h-28 items-center justify-center rounded-lg bg-slate-50 p-2 min-[400px]:h-36 sm:h-44 sm:rounded-xl sm:p-3">
                  <img src={product.image} alt={product.productName} className="h-full w-full object-contain transition duration-300 group-hover:scale-105" />
                </div>
                <h2 className="mt-2 line-clamp-2 min-h-10 text-xs font-semibold leading-5 text-slate-900 sm:text-sm">{product.productName}</h2>
                <p className="mt-1 text-sm font-bold text-emerald-700 sm:text-base">₹{Number(product.price).toLocaleString('en-IN')}</p>
              </button>
              <button disabled={product.stock <= 0} onClick={() => { addToCart(product); toast.success('Added to cart',{id:"cart"}); }} className="mt-2 min-h-9 w-full rounded-lg bg-blue-600 px-2 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[.99] disabled:cursor-not-allowed disabled:bg-slate-400 sm:mt-3 sm:min-h-10 sm:text-sm">
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
