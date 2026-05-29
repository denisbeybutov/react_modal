import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Modal from './Modal/modal'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>      
      <p>hello world</p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, placeat. Enim impedit corrupti quae reprehenderit fuga assumenda officiis corporis deserunt sunt provident quod nam delectus suscipit nulla cupiditate temporibus nesciunt, porro error quam possimus qui minus, obcaecati quo architecto. Reprehenderit possimus deserunt ullam sed asperiores ex quisquam nesciunt unde sit omnis fugit magni, in praesentium, earum nobis error quas repellendus molestiae incidunt tenetur minima? Consequuntur non, tempore cumque obcaecati maiores saepe reprehenderit perspiciatis voluptatum ea vero dolor et totam cum dolore doloribus libero, aperiam eligendi! Sunt repellat delectus temporibus inventore aut consequatur nemo, rerum esse voluptates id unde voluptatum reprehenderit!</p>
      
      <Modal title="Подтверждение действия">
        <p>Вы уверены, что хотите удалить файл?</p>
        <button>Да</button>
        <button>Нет</button>
      </Modal>

     
    </>
  )
}

export default App
