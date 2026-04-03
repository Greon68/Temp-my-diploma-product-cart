import { useState } from "react";
import { Success } from "./Success";

const orderTest = {
  owner: {
    phone: "+7xxxxxxxxxxx",
    address: "Moscow City",
  },
  items: [
    {
      id: 11,
      price: 800,
      count: 3,
    },

    {
      id: 11,
      price: 345,
      count: 6,
    },
  ],
};

const orderList = [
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

export const OrderPostForm = () => {
  // Состояние для формы:
  const [form, setForm] = useState({
    phone: "",
    address: "",
    policy: false,
  });

  // Деструктурируем поля формы:
  const { phone, address, policy } = form;

  // Запуск сообщения об успешно загруженных на сервер данных:
  const [successMessage, setSuccessMessage] = useState(false);

//   // Данные для отправки POST-запроса (реальные):
//   const [postBody, setPostBody] = useState({
//     owner: {},
//     items: [],
//   });

 // Данные для отправки POST-запроса (тестовые):
//  const [postBody, setPostBody] = useState({});

  //Функция загрузки данных на сервер:
  const loaderOrders = async (orderObject) => {
    try {
      const response = await fetch("http://localhost:7070/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderObject),
      });

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      setSuccessMessage(true);
      console.log("Данные отправлены на сервер");
    } catch (error) {
      console.error("Ошибка:", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();      
    // console.log("submit target-", e.target);
    const { target } = e;

    // Если все поля формы заполнены ...
    if (phone && address && policy) {
      const formData = new FormData(target);
      const data = Object.fromEntries(formData);
      // формируем объект формы для отправки в POST-запросе
      const dataPost = {
        phone: data.phone,
        address: data.address,
      };

      console.log ('dataPost -', dataPost)
      // Формируем тело для POST-запроса
      const postBody = {
        owner:dataPost,
        item:orderList
      }      
    loaderOrders(postBody);
  }};

  // Обработчики onChange полей формы:
  const handleChange = (e) => {
    console.log("even:", e);
    console.log("event target :", e.target);
    const { name, value, type, checked } = e.target;
    console.log("value :", value);
    setForm((prevForm) => ({
      ...prevForm,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <section className="order">
      <h2 className="text-center">Оформить заказ</h2>
      {/* <div className="card" style="max-width: 30rem; margin: 0 auto;"> */}
      <div
        className="card card-form"
        style={{ maxWidth: "130rem", margin: " 0 auto" }}
      >
        <form className="card-body" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="phone">Телефон : </label>
            <input
              className="form-control"
              type="text"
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
              type="text"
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
              name="policy"
              checked={policy}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="agreement">
              Согласен с правилами доставки
            </label>
          </div>
          <button type="submit" className="btn btn-outline-secondary btn-form">
            Оформить
          </button>
        </form>
        {successMessage && <Success />}
      </div>
    </section>
  )
}
