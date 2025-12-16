import React, { useState, useEffect } from "react";
import Cloud from "./cloudy.png";
import Sunny from "./Sunny.png";
import Rainy from "./Rainy.png";

function WeatherMoodWidget(props) {
  console.log("pic is", props.image)
  const [image, setImage] = useState(Cloud)
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log("function called", props.image)

    if (props.image === "Sunny") {
      setImage(Sunny);
    } else if (props.image === "Rainy") {
      setImage(Rainy);
    } else if (props.image ==="Cloud") {
      setImage(Cloud);
    }
  })

  const handleClick = () => {
    setCount(count+1)
  };

  return (
    <div className="App">
      <p>{props.image} <span> </span>
      <button onClick={handleClick}>
        {count}
        <img src={image} alt="weather" style={{ width: "80px", height: "80px" }}/>

      </button>
      </p>
    </div>
  )
}

export default WeatherMoodWidget;