import './style.scss'

export const OrderInfo =(props)=> {
    console.log("OrderInfo props-", props);

    const{selectedSize}= props;

    return (     
         <p className='order-info'> 
            Товар с размером <b>{selectedSize}</b> отправлен в корзину 
         </p>    
    )
}