// Demo JSX
  // let today = new Date().toDateString();
  // let time  = new Date().toLocaleTimeString();

  // function Header() {
  //   const name = "Kuno"
  //   const friends = ["Alice", "Bob", "John", "Joshua"];
  //   const isFriend = true;
  //   const person = {
  //     personName: 'Kimchi',
  //     age: 25,
  //     city: "USA"
  // };
    
  //   return (
  //     <>
  //       <h1>Welcone to my App</h1>
  //       <p>This is a simple <strong>React</strong> application</p> 
  //       <p>My name is <strong>{name}</strong></p>
  //       <p>My friends are {friends.join(", ")}</p>
  //       <p>Current date and time {today} {time}</p>
  //       {/* Sử dụng expression */}
  //       {/* Nhưng ko sử dụng statement */}
  //       <p>2 + 3 = {2 + 3}</p>
  //       <p>{isFriend ? "Is friend!" : "Fraud"}</p>
  //       <p>I am {person.personName}, {person.age} years old and live in {person.city}</p>
  //     </>
  //   )
  // }


// Assignment
import { useState } from "react";
import "./App.css"

const welcomeTitle = ["Welcome React", "My first app", "This is my JSX"];

function randomTitle() {
  const randomIndex = Math.floor(Math.random() * welcomeTitle.length)
  return welcomeTitle[randomIndex]
}

function WS1() {

  const info = {
    yourName: "Binh",
    age: 21,
    major: "Software Engineering"
  };
  const status = true;
  const hobbies = ["Drawing", "Play games", "Listen to Music"]
  const [followStatus, setFollowStatus] = useState(false);

  return (
    <>  
      <h1>{randomTitle()}</h1>
      <h2>My name is {info.yourName}, i am {info.age} years old and my major is {info.major} </h2>

      <p>Status: <strong>{status ? "Online": "Offline"}</strong></p>
      <p> My hobbies: </p>

      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>

      <img src="./src/assets/profile.png" alt="profileAvatar.png" className="pfpAvatar"/>
      <button onClick={() => setFollowStatus(!followStatus)} id="followBtn">
        {followStatus ? "Following" : "Follow"}
      </button>
    </>
  )
}

function App() {
  return (
    <> 
      <WS1 />
    </>
  )
}

export default App
