/* Корзина товаров */

import "./style.scss";
import { useEffect, useState } from "react";
import { useLocalStorage } from "@uidotdev/usehooks";
import { CartTable } from "./CartTable";
import { CartForm } from "./CartForm";

// const order = { 
//   orderId: "2314 US",
//   id:23 ,
//   title:"Кеды с насекомыми", 
//   price:3500, 
//   size: "14 US", 
//   count:2,
//   priceTotal: 7000
// } 

// const orders = () => {
//   // массив cо списком заказов:
//   const [orders, setorders] = useState(data);
//   // Общее колличество товаров в корзине и общая стоимость заказа
//   const[total, setTotal] = useState({
//       countPoducts: orders.reduce((resultCount, order) => resultCount + order.count , 0),
//       priceAllorders: orders.reduce((resultPrice, order) => resultPrice + order.priceTotal , 0)
//     })

//     // Перерисовываем Footer при изменении количества товаров в корзине:
//     useEffect(()=>{
//       setTotal(
//         {
//           countPoducts: orders.reduce((resultCount, order) => resultCount + order.count , 0),
//           priceAllorders: orders.reduce((resultPrice, order) => resultPrice + order.priceTotal , 0)
//         }
//       )
//     },[orders] )


export const Cart = () => {
  // Достаём из localStorage массив заказов orders:
  const [orders, setOrders] = useLocalStorage("orders", []);

  // Общее колличество товаров в корзине и общая стоимость заказа через объект:
  // const[total, setTotal] = useState({
  //     countPoducts: orders.reduce((resultCount, order) => resultCount + order.count , 0),
  //     priceAllorders: orders.reduce((resultPrice, order) => resultPrice + order.priceTotal , 0)
  //   })

  //   // Перерисовываем таблицу при изменении количества товаров в корзине:
  //   useEffect(()=>{
  //     setTotal(
  //       {
  //         countPoducts: orders.reduce((resultCount, order) => resultCount + order.count , 0),
  //         priceAllorders: orders.reduce((resultPrice, order) => resultPrice + order.priceTotal , 0)
  //       }
  //     )
  //   // },[orders] )
  // },[] )

  // ********************************************
//   // ТАБЛИЦА:
//   // Общая цена товаров в корзине:
//   const[totalPrice, setTotalPrice] = useState(    
//     orders.reduce((resultPrice, order) => resultPrice + order.priceTotal , 0)
//  );
// // Общее количество товаров в корзине:
//  const[countProducts, setCountProducts] = useState (
//     orders.reduce((resultCount, order) => resultCount + order.count , 0)
//  )

//   // Перерисовываем таблицу при изменении количества товаров в корзине:
//   useEffect(()=>{
//     setTotalPrice(         
//         orders.reduce((resultPrice, order) => resultPrice + order.priceTotal , 0)   
//     );
//     setCountProducts(
//       orders.reduce((resultCount, order) => resultCount + order.count , 0)
//     )
//   },[orders] )

  // Удаляем заказ из таблицы:
  const onDeleteOrder = (id) => {
    setOrders((prev) => prev.filter((elem) => elem.orderId !== id));
  };

  // Функция очистки LocalStorage:
  const clearLocalStorage =()=>{
    localStorage.clear();
    // обнуляем список заказов:
    setOrders([])
  }
  // ***************************************************

  // // ФОРМА
  //   // Состояние для формы:
  //   const[form , setForm]= useState({
  //     phone:'',
  //     address:'',
  //     policy: false
  //   });
  
  //   // Деструктурируем поля формы:
  //   const { phone, address, policy }=form;
  // // Обработчик отправки формы:
  // const handleSubmit=(e)=>{
  //   e.preventDefault();
  //   console.log("Объект события формы:", e);
  //   console.log("Данные формы-form:", form);
  //   const { target } = e;
  //   console.log("target :", target);

  //   // Считываем данные с полей формы:
  //   const formData = new FormData(target);
  //   console.log("Данные формы -formData:", formData);
  //   const data = Object.fromEntries(formData);    
  //   console.log("Данные формы - data:", data);
  //   // Если все поля формы заполнены ...
  //   // if( phone && address && policy){
  //   //   console.log("SUBMIT !!!")
  //   // } else {
  //   //   console.log("Ошибка в заполнении формы")
  //   // }
    
  // }

  // // Обработчики onChange полей формы:
  // const handleChange = (e) => {
  //   console.log("even:", e);
  //   console.log("event target :", e.target);
    
  //   const { name, value, type, checked } = e.target;

  //   console.log("value :", value);
    
  //   setForm((prevForm) => ({
  //     ...prevForm,
  //     [name]: type === "checkbox" ? checked : value,
  //   }));   
  // };

    // *********************************

   console.log("Cart orders-", orders);

  return (
    <>
      {/* {orders.length < 1 && <p className="non-orders"> В корзине нет товаров </p>} */}
      {/* {orders.length >= 1 &&  */}
        {/* ( */}
        <>
          <section className="cart text-center">
            <h2 className="text-center">Корзина</h2>

            <CartTable orders={orders} onDeleteOrder = {onDeleteOrder}/>

            {/* <table className="table table-bordered ">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Название</th>
                  <th scope="col">Размер</th>
                  <th scope="col">Кол-во</th>
                  <th scope="col">Стоимость</th>
                  <th scope="col">Итого</th>
                  <th scope="col">Действия</th>
                </tr>
              </thead>
              <tbody>    
                {orders.map((order, index) => (
                  <tr key={order.orderId}>
                    <td scope="row">{index+1}</td>
                    <td> {order.title} </td>                                        
                    <td>{order.size}</td>
                    <td>{order.count}</td>
                    <td>{order.price}</td>
                    <td>{order.priceTotal}</td>
                    <td>
                      <button onClick={()=> onDeleteOrder(order.orderId)} className="btn btn-outline-danger btn-sm">
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}
                <tr>
                  <td colSpan="3" className="text-right">
                    Общее количество
                  </td>
                  <td>{countProducts} ед.</td> 
                </tr>
                <tr>
                  <td colSpan="5" className="text-right">
                    Общая стоимость
                  </td>
                  <td>{totalPrice} руб.</td>
                </tr>
              </tbody>
            </table> */}
          </section>

          {/* ФОРМА ОТПРАВКИ ЗАКАЗА */}
          <CartForm orders={orders} clearLocalStorage={clearLocalStorage}/>
          {/* <section className="order">
            <h2 className="text-center">Оформить заказ</h2>
            <div className="card" style="max-width: 30rem; margin: 0 auto;">
            <div
              className="card card-form"
              style={{ maxWidth: "130rem", margin: " 0 auto" }}
            >
              <form className="card-body">
                <div className="form-group">
                  <label htmlFor="phone">Телефон : </label>
                  <input
                    className="form-control"
                    id="phone"
                    name="phone"
                    onChange={handleChange}
                    value={phone}
                    placeholder="Ваш телефон"
                    
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="address">Адрес доставки : </label>
                  <input
                    className="form-control"
                    id="address"
                    name="address"
                    value={address}
                    onChange={handleChange}
                    placeholder="Адрес доставки"
                    
                  />
                </div>
                <div className="form-group form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="agreement"
                    name='policy'
                    checked={policy}
                    onChange={handleChange}
                    
                  />
                  <label className="form-check-label" htmlFor="agreement">
                    Согласен с правилами доставки
                  </label>
                </div>
                <button
                  type="submit"
                  className="btn btn-outline-secondary btn-form"
                  onClick={handleSubmit}
                >
                  Оформить
                </button>
              </form>
            </div>
          </section> */}
        </>
      {/* ) */}
      {/* } */}
    </>
  );
};

// Блок оформления заказа позволяет оформить заказ — POST http://localhost:7070/api/order.

// В теле — JSON:

// {
//   "owner": {
//     "phone": "+7xxxxxxxxxxx",
//     "address": "Moscow City"
//   },
//   "items": [
//     {
//       "id": 1,
//       "price": 34000,
//       "count": 1
//     }
//   ]
// }
