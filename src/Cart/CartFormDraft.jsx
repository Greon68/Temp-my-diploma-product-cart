/* Тренировочный файл для работы с курсовиком. Форма в корзине */

import { useState } from "react"
// {
//     "owner": {
//       "phone": "+7xxxxxxxxxxx",
//       "address": "Moscow City"
//     },
//     "items": [
//       {
//         "id": 1,
//         "price": 34000,
//         "count": 1
//       }
//     ]
//   }

const people = [
    {
        id:1,
        name:"Igor",
        age:23
    },
    {
        id:2,
        name:"Vasya",
        age:45
    },
    {
        id:3,
        name:"Lena",
        age:28
    },
]

export const CartFormDraft =()=>{
    const[form, setForm]= useState({
        phone:'',
        address:'',
        policy: false
    });

    const{phone, address, policy}= form;

      // Данные для отправки POST-запроса:
      const[ postBody, setPostBody] = useState({
        owner: {},
        items:[]
      })

    const handleChange =(e)=> {
        console.log(" Change e-",e)
        console.log(" Change e.target-",e.target);

        const{ name , value, type, checked } = e.target;
        console.log("value :", value);

        setForm ( (prev) =>({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }) )
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log('submit target-', e.target);
        const {target} = e;

        const formData = new FormData(target);
        const data = Object.fromEntries(formData);
        const dataPost= {
            phone:data.phone,
            address:data.address
        }
        console.log('submit data-', data);
        // Формируем тело для POST-запроса
        setPostBody(prev => ({
            ...prev,
            owner:dataPost,
            items:people


        }))
        // Обнуляем поля формы :
        // setForm({
        //     phone:'',
        //     address:'',
        //     policy: false
        // })


    }
    console.log('form -', form)
    console.log ('postBody -', postBody)
    console.log ('typeof postBody -',typeof postBody)
    return (
        <form className="form" onSubmit={handleSubmit}>
            <label htmlFor="phone"> Введите номер телефона</label>
            <input 
                type="text" 
                id='phone'
                name='phone'
                value={phone}
                onChange={handleChange}
            />
            <label htmlFor="adress">Введите адрес доставки</label>
            <input 
                type="text" 
                id="address"
                name="address"
                value={address}
                onChange={handleChange}
            />
            <div>
                <input 
                    type="checkbox" 
                    name="policy" 
                    id="policy"
                    checked={policy}
                    onChange={handleChange}                     
                />
                <label htmlFor="policy">Согласен на обработку данных</label>
            </div>
            
            <div>
                <button type="submit">Отправить</button>
            </div>

        </form>
    )
}


// {
//     "owner": {
//       "phone": "+7xxxxxxxxxxx",
//       "address": "Moscow City"
//     },
//     "items": [
//       {
//         "id": 1,
//         "price": 34000,
//         "count": 1
//       }
//     ]
//   }
