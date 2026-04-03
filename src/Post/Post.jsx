import { useState } from "react";
import { Success } from "./Success";

const data = {
  owner: {
    phone: "+7xxxxxxxxxxx",
    address: "Moscow City",
  },
  items: [
    {
      id: 24,
      price: 14000,
      count: 1,
    },

    {
      id: 41,
      price: 1200,
      count: 2,
    },
  ],
};

export const Post = () => {
  // запуск сообщения об успешно загруженных данных:
  const [loadSuccess, setLoadSuccess] = useState(false);

  const handleSubmit = (e) => {
    // e.preventDefault();
    try {
      fetch("http://localhost:7070/api/order", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-type": "application/json; charset=UTF-8",
        },
      });

      setLoadSuccess(true);
      console.log("Данные отправдены на сервер");
    } catch (error) {
      console.log("Ошибка загрузки данных");
    }
  };

  return (
    <>
      <button onClick={handleSubmit}> Загрузить </button>
      {loadSuccess && <Success />}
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

// *******************************************
// ПРИМЕР - "https://skillbox.ru/media/code/chto-takoe-funkciya-fetch-v-javascript-i-kak-ee-ispolzovat/"
// // GET-запрос — получаем существующий пост
// const getPost = async() => {
//     try {
//       const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');

//       if (!response.ok) {
//         throw new Error(`Ошибка HTTP: ${response.status}`);
//       }

//       const data = await response.json();
//       console.log('Получен пост:', data);
//     } catch (error) {
//       console.error('Ошибка:', error);
//     }
//   };

//   // POST-запрос — создаём новый пост
//   const createPost = async() => {
//     try {
//       const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//           title: 'Новый пост',
//           body: 'Какое-то содержание поста',
//           userId: 1
//         })
//       });

//       if (!response.ok) {
//         throw new Error(`Ошибка HTTP: ${response.status}`);
//       }

//       const data = await response.json();
//       console.log('Создан пост:', data);
//     } catch (error) {
//       console.error('Ошибка:', error);
//     }
//   };

//   // Запускаем оба запроса
//   getPost();
//   createPost();
