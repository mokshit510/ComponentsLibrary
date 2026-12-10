import React from "react"
//import Banners from "./assets/banners/Banners"
//import Badge from "./assets/badges/Badges"
//import Cards from "./assets/cards/Cards"
import Tertimonial from "./assets/tertimonials/Tertimonial"
import pfp from "./image/pfp.jpg"
//import Toast from "./assets/toast/Toast"
//import Tooltips from "./assets/tooltips/Tooltip"
export default function App() {
  return (
    <>
      <Tertimonial imgSrc={pfp} authDes={{ name: "May Andersons", role: "CTO" }} campanyName="Workcation">Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Nemo expedita voluptas culpa sapiente alias molestiae.
        Numquam corrupti in laborum sed rerum et corporis.</Tertimonial>
    </>
  )
}
