// Второй вариант POST-запроса .
import { useState } from "react";
import { Success } from "./Success";

const order = {
    owner: {
      phone: "+7xxxxxxxxxxx",
      address: "Moscow City"
    },
    items: [
      {
        id: 32,
        price: 14000,
        count: 2
      },
  
      {
          id: 41,
          price: 1200,
          count: 2
        },
  
    ]
  };

  export const  OrderPost = ()=> {
    // запуск сообщения об успешно загруженных на сервер данных:
    const [ loadSuccess , setLoadloadSuccess] = useState(false)

        const createOrder = async() => {
            try {
                const response = await fetch('http://localhost:7070/api/order', {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json'
                    },
                    // body: JSON.stringify({
                    //     owner: {
                    //         phone: "+7xxxxxxxxxxx",
                    //         address: "Moscow City"
                    //       },
                    //       items: [
                    //         {
                    //           id: 32,
                    //           price: 14000,
                    //           count: 3
                    //         },
                        
                    //         {
                    //             id: 41,
                    //             price: 1200,
                    //             count: 3
                    //           },                       
                    //       ]
                    // })
                    // Или:
                     body: JSON.stringify(order)
                });
                
                if (!response.ok) {
                    throw new Error(`Ошибка HTTP: ${response.status}`);
                }

                setLoadloadSuccess(true);
                console.log("Данные отправлены на сервер");
                

            } catch (error) {
                console.error('Ошибка:', error);
            }
        };

        return (
            <>
                <button onClick={createOrder}> Загрузить заказ на сервер </button>
                {loadSuccess && <Success/>}
            </>
        )

}

