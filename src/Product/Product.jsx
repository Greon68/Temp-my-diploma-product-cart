import './style.scss'
import { useEffect, useState } from "react";
import { useLocalStorage } from "@uidotdev/usehooks";

import { SizesListPreview } from "./SizesListPreview";
import { Cart } from "../Cart/Cart";
import { OrderInfo } from './OrderInfo';

//Рабочий массив размеров, имеющихся в наличии для данного продукта:
const sizeListWorking =[];

export const Product = ()=>{
    // const{id} = useParams();

    // Объект товара:
    const [product, setProduct]= useState({});
    // Счётчик количества заказываемого товара:
    const [count , setCount]=useState(1)
    // Есть ли в наличии размеры для текущего товара:
    const [sizesAvailable, setSizesAvailable]= useState(true);
    // Массив размеров товара в наличии:
    const [sizeList , setSizeList]= useState([]);
    // Выбранный размер:
    const[selectedSize, setSelectedSize]=useState('');
    // Показать/скрыть карзину товаров:
    const [showCart, setShowCart]= useState(false);
    // Нажата ли кнопка "Заказать":
    const [orderActive , setOrderActive] = useState(false);

    // Подключаемся к локальному хранилищу браузера:
    // Состояние для массива объектов заказов:
    const[orders, setOrders]= useLocalStorage("orders", [])

    // Функция загрузки данных о текущем товарк по сети:
    const getProduct = async()=> {
        const resp = await fetch(`http://localhost:7070/api/items/53`);
        if(resp.ok){
            const data = await resp.json();
            setProduct(data);
            // console.log("Объект товара data -", data);

            // Проверка на наличие хотя бы одного размера для данного товара:
            const available = data.sizes.some((item) => item.available=== true);
            setSizesAvailable(available);

            // Если размеры для данного товара есть в наличии , то :
            if(available){
                // Берём массив доступных размеров
                data.sizes.map( item => {
                    if(item.available) {
                        // Заполняем список размеров товара значениями :
                         sizeListWorking.push(item.size)
                    }
                });
                // Фиксируем имеющийся список размеров товара:
                setSizeList(sizeListWorking)
            }
        }
    }

    // Загружаем данные о текущем товаре при загрузке страницы:
    useEffect(()=> {
        getProduct()
    },[]);

    // Функция добавления заказа в LocalStorage:
    const addToOrderInLocalStorage =()=>{

        // Фиксируем пару "товар-размер" для текущего заказа:
        const orderId = product.id + selectedSize;
        // console.log('orderId-',orderId , 'typeOf orderId- ', typeof orderId );

        // Определяем полную стоимость для текущего заказа:
        const priceTotal = product.price * count ;

        // Определяем , есть ли в хранилище заказ для данной пары:
        const result = orders.find( order => order.orderId === orderId);
        console.log('result -', result);

        // Если уже есть , то повторно заказ не сохраняем в хранилище
        if(result) { return }
        // Иначе, сохраняем объект заказа в localStorage и в переменной orders
        else {
            setOrders( 
                [ ...orders,
                 { 
                    orderId: orderId,
                    id:product.id ,
                    title:product.title, 
                    price: product.price, 
                    size: selectedSize, 
                    count:count,
                    priceTotal:priceTotal
                 } 
                ]
            );
            
        }
      
    }

    const add = ()=> {
        setCount( prev => prev + 1);
        if(count>=10){ setCount(10)}
        // устанавливаем ordreActiv в false
        setOrderActive(false)
    }

    const dec = ()=> {
        setCount(prev => prev -1);
        if(count<=1){setCount(1)};
        // устанавливаем ordreActiv в false
        setOrderActive(false)
}

    // Сохраняем выбранный размер товара:
    const onSelectedSize = (size)=> {
        setSelectedSize(size);
        // устанавливаем ordreActiv в false
        setOrderActive(false)
    }

    // *************************************************************
    // Обработчик клика на кнопку "Показать/скрыть корзину":
    const showOrHideCart =()=>{        
        setShowCart( prev => !prev) ;                
    }

    // Клик по кнопке "Заказать" устанавливаем ordreActiv в true
    const onOrder =()=>{
        addToOrderInLocalStorage();
        setOrderActive(prev=>!prev)
    }
 
    console.log("Имеются ли в наличии размеры для данного товара (sizesAvailable) -", sizesAvailable)
    console.log("Загружен продукт (product) -", product);
    console.log("Список доступных размеров (sizeList) -", sizeList);
    console.log("Выбран размер (selectedSize) - ", selectedSize );
    console.log("showCart - ", showCart);
    console.log("orderActive - ", orderActive);
    console.log("LocalStorage orders - ", orders);

    // *********** проба работы с localStorage *********************************
 
    // const onClickCart =()=> {
    //     console.log("Переход в корзину");
    //     localStorage.setItem('name',"Goga")
    //     localStorage.getItem('name');
    //     console.log("localStorage.getItem('name')-", localStorage.getItem('name'));     
    // }

    // ****************************************************************************

    return (
        <> 
        { product && 
            <section className="catalog-item">
                <h2 className="text-center">{product.title}</h2>
                <div className="row product-container">
                    <div className="col-5">
                       {product.images && 
                            <img src={product.images[0]} className="img-product" alt={product.title}/>} 
                    </div>
                    <div className="col-7">
                        <table className="table table-bordered">
                            <tbody>
                                <tr>
                                    <td>ID </td>
                                    <td> {product.id}</td>
                                </tr>
                                <tr>
                                    <td>Артикул </td>
                                    <td> {product.sku}</td>
                                </tr>
                                <tr>
                                    <td>Производитель </td>
                                    <td> {product.manufacturer}</td>
                                </tr>
                                <tr>
                                    <td>Цвет </td>
                                    <td>{product.color}</td>
                                </tr>
                                <tr>
                                    <td>Материалы </td>
                                    <td> {product.material}</td>
                                </tr>
                                <tr>
                                    <td>Сезон </td>
                                    <td> {product.season}</td>
                                </tr>
                                <tr>
                                    <td>Повод</td>
                                    <td>{product.reason}</td>
                                </tr>
                                <tr>
                                    <td>Цена </td>
                                    <td> {product.price}</td>
                                </tr>
                            </tbody>
                        </table>

                        {/* Если нет ни одного размера в наличии: */}
                        {!sizesAvailable && <h3 className="text-center">Товара нет в наличии</h3>}
                        
                        {/* Если есть размеры в наличии: */}
                        {/* Список имеющихся в наличии размеров */}
                        { sizesAvailable &&   <>
                            <SizesListPreview 
                                sizeList={sizeList} 
                                onSelectedSize={onSelectedSize}
                                selectedSize={selectedSize}
                            />
                            {/* Блок "Количество" */}
                            <div className="text-center product-info">Количество :
                                    <span className="btn-group btn-group-sm pl-2">
                                        <button 
                                            className="btn btn-secondary"
                                            onClick ={dec}
                                            >-</button>
                                        <span className="btn btn-outline-primary">{count}</span>
                                        <button 
                                            className="btn btn-secondary"
                                            onClick={add}
                                        >+</button>
                                    </span>
                            </div>
                            {/* Корзина */}
                            <div className="text-center btn-my">  
                                {/* { !selectedSize && <div className="btn btn-danger btn-block btn-lg">Заказать </div> }  */}
                                { selectedSize &&  
                                    <div className="button-block">
                                    
                                        <button onClick={onOrder} 
                                            className={orderActive ? "button-product" :"btn" }  > 
                                            Заказать 
                                        </button>
                                                                        
                                        <button onClick={showOrHideCart} 
                                            className={showCart ? "button-product" :"btn" }  >
                                             Показать/скрыть корзину
                                        </button>                                                               
                                    </div>
                                                                                                    
                                 }  
                            </div>
                         
                          </> 
                        }
                        {/* Если нажата кнопка "Заказать" показываем информацию о заказанном товаре */}
                        { orderActive &&  <OrderInfo selectedSize={selectedSize} />}
                    </div> 
          
                </div> 
           
                { showCart && <Cart/>}
            </section>
        }
        </>
    )
}




// {
//     "id": 33,
//     "category": 13,
//     "title": "Знаменитые лабутэны",
//     "images": [
//       "https://raw.githubusercontent.com/netology-code/ra16-diploma/master/html/img/products/tufli_labuten.jpg",
//       "https://raw.githubusercontent.com/netology-code/ra16-diploma/master/html/img/products/tufli_labuten_2.jpg"
//     ],
//     "sku": "1000013",
//     "manufacturer": "Christian Louboutin",
//     "color": "Черный",
//     "material": "Лак",
//     "reason": "Высокая мода",
//     "season": "Лето",
//     "heelSize": "9 см.",
//     "price": 56000,
//     "sizes": [
//       {
//         "size": "12 US",
//         "available": true
//       },
//       {
//         "size": "14 US",
//         "available": false
//       }
//     ]
//   }



{/* <section class="catalog-item">
        <h2 class="text-center">Босоножки 'MYER'</h2>
        <div class="row">
            <div class="col-5">
                <img src=".././img/products/sandals_myer.jpg"
                    class="img-fluid" alt="">
            </div>
            <div class="col-7">
                <table class="table table-bordered">
                    <tbody>
                        <tr>
                            <td>Артикул</td>
                            <td>1000046</td>
                        </tr>
                        <tr>
                            <td>Производитель</td>
                            <td>PAUL ANDREW</td>
                        </tr>
                        <tr>
                            <td>Цвет</td>
                            <td>Чёрный</td>
                        </tr>
                        <tr>
                            <td>Материалы</td>
                            <td>Кожа</td>
                        </tr>
                        <tr>
                            <td>Сезон</td>
                            <td>Лето</td>
                        </tr>
                        <tr>
                            <td>Повод</td>
                            <td>Прогулка</td>
                        </tr>
                    </tbody>
                </table>
                <div class="text-center">
                    <p>Размеры в наличии: <span class="catalog-item-size selected">18 US</span> <span class="catalog-item-size">20 US</span></p>
                    <p>Количество: <span class="btn-group btn-group-sm pl-2">
                            <button class="btn btn-secondary">-</button>
                            <span class="btn btn-outline-primary">1</span>
                            <button class="btn btn-secondary">+</button>
                        </span>
                    </p>
                </div>
                <button class="btn btn-danger btn-block btn-lg">В корзину</button>
            </div>
        </div>
    </section> */}