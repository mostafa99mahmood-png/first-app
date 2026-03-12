import Image from "next/image";
import Player from "./Components/Player";
import Descreption from "./Components/Descreption";
import Header from "./Components/Header";
import FootBall from "./Components/Players";

 function Home() {
  return (
    <main>
      <p>Hello Man</p>
      <Header text="Hello from main" />
      <Player goal="Hello from mostafa" />
      <Descreption/ >
      <FootBall goall= "mostafa mahmood" />
    </main>
  )
}


export default Home ;