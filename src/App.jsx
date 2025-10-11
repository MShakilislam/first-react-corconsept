
import Users from './users';
import Counter from './count';
import Batsman from './batsman';
import Friends from './friends';
import './App.css';
import { Suspense } from 'react';
import Friend from './friend';
import Postes from './summary'



//  const fetchUser = fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res => res.json())

// const fetchFriends = async() =>{
//   const res = await fetch("https://jsonplaceholder.typicode.com/users")
//   return res.json()
// }
const featchPost = async() => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts")
  return res.json()
}
 

function App() {
  // const friendsPromiss = fetchFriends()
  const fetchPromis = featchPost();

  function handler() {
    alert("I am clicke")
  }

  const handaleClick3 = () => {
    alert("clicke me 3")
  }

  return (
    <>

      <h3>Vite + React</h3>
      <Suspense fallback={<h3>Post Loading..........</h3>}>
        <Postes fetchPromis={fetchPromis}></Postes>
      </Suspense>

      {/* <Suspense fallback={<h2>Loading......</h2>}>
        <Users fatchUser={fetchUser}></Users>
      </Suspense> */}
      {/* <Suspense fallback={<h3>Frineds are comming for treat</h3>}>
        <Friends friendsPromiss={friendsPromiss}></Friends>
      </Suspense> */}

      <Batsman></Batsman>
      <Counter></Counter>

      <button onClick={handler}>Clicke me</button>
      <button onClick={function rander() {
        alert("clicke me 2")
      }}>Clicke me-2</button>

      <button onClick={handaleClick3}>Clicke me 3</button>

    </>
  )
}

export default App
