import { useState} from "react";
import type { ShirtColor } from "../types/colors";
import "../styles/Gallery.css";
import CanvasWithResizableLogo from './Canvas.tsx'

import blackShirt from "../assets/black_front.png";
import charcoalShirt from "../assets/charcoal_front.png";
import graphiteHeatherShirt from "../assets/graphite_heather_front.png";
import heatherDarkGrayShirt from "../assets/heather_dark_grey_front.png";
import heatherIrishGreenShirt from "../assets/heather_irish_green_front.png";
//import heatherNavyShirt from "../assets/heather_navy_front.png";
//import heatherRedShirt from "../assets/heather_red_front.png";
import heatherRoyalShirt from "../assets/heather_royal_front.png";
import heatherSapphireShirt from "../assets/heather_sapphire_front.png";
import lightPinkShirt from "../assets/light_pink_front.png";
import maroonShirt from "../assets/maroon_front.png";
import militaryGreenShirt from "../assets/military_green_front.png";
import navyShirt from "../assets/navy_front.png";
import redShirt from "../assets/red_front.png";
import royalShirt from "../assets/royal_front.png";
import sandShirt from "../assets/sand_front.png";
//import sportGrayShirt from "../assets/sport_gray_front.png";
import whiteShirt from "../assets/white_front.png";


// --- UPDATED COLORS ARRAY ---
export const colors: ShirtColor[] = [
  // The 'url' property now holds the imported variable (the public URL string)
  {id: 1, name: "Black", colorId: 1832, colorHex: "#000000", url: blackShirt},
  {id: 2, name: "Charcoal", colorId: 1896, colorHex: "#36454F", url: charcoalShirt},
  {id: 3, name: "Graphite Heather", colorId: 3459, colorHex: "#53565A", url: graphiteHeatherShirt},
  {id: 4, name: "Heather Dark Gray", colorId: 3460, colorHex: "#A9A9A9", url: heatherDarkGrayShirt},
  {id: 5, name: "Heather Irish Green", colorId: 3461, colorHex: "#009A44", url: heatherIrishGreenShirt},
  //{id: 6, name: "Heather Navy", colorId: 2462, colorHex: "#1A2B49", url: heatherNavyShirt},
  //{id: 7, name: "Heather Red", colorId: 2463, colorHex: "#C24641", url: heatherRedShirt},
  {id: 8, name: "Heather Royal", colorId: 2464, colorHex: "#4169E1", url: heatherRoyalShirt},
  {id: 9, name: "Heather Sapphire", colorId: 2465, colorHex: "#0F9DE8", url: heatherSapphireShirt},
  {id: 10, name: "Light Pink", colorId: 2471, colorHex: "#FFB6C1", url: lightPinkShirt},
  {id: 11, name: "Maroon", colorId: 2473, colorHex: "#800000", url: maroonShirt},
  {id: 12, name: "Military Green", colorId: 2474, colorHex: "#4B5320", url: militaryGreenShirt},
  {id: 13, name: "Navy", colorId: 1897, colorHex: "#000080", url: navyShirt},
  {id: 14, name: "Red", colorId: 2311, colorHex: "#FF0000", url: redShirt},
  {id: 15, name: "Royal", colorId: 1899, colorHex: "#4169E1", url: royalShirt},
  {id: 16, name: "Sand", colorId: 1483, colorHex: "#C2B280", url: sandShirt},
  //{id: 17, name: "Sport Gray", colorId: 1901, colorHex: "#C0C0C0", url: sportGrayShirt},
  {id: 18, name: "White", colorId: 2527, colorHex: "#FFFFFF", url: whiteShirt},
];


interface CanvasProps {
  logo: string;
}

export default function Gallery({logo} : CanvasProps) {
    const [selectedColor, setSelectedColor] = useState<string>("White")
    const currentColor = colors.find((c) => c.name === selectedColor)
 
    return (
        <div className="page"> 
            <div className = "title"> {currentColor?.name ?? "Not working"} : {currentColor?.colorId} </div>
            <div className="buttonBar">
                {colors.map((btn) => (
                    <button 
                        key={btn.id}
                        onClick ={() => setSelectedColor(btn.name)}
                        style={{
                            background: btn.colorHex,
                            padding: "30px 30px",
                            marginLeft: "5px",
                            marginRight: "5px"
                        }}
                    />
                ))}
            </div>
            <div style = {{position: "relative", display: "inline-block"}}>
                <img src={currentColor?.url} width= "2000px" style={{display: "block", maxWidth: "100%"}}/>
                <div style={{
                    position: "absolute",
                    top: "0",
                    left: "0",
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                }}>
                <CanvasWithResizableLogo logo={logo}/>
                </div>
            </div>
        </div>
    )
}

