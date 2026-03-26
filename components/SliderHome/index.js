import {SliderStyled , Image} from "./styled";
import React, {useState,useEffect} from "react";


    export default function SliderHome({ image, interval = 3000}){
        const [currentIndex, setCurrentIndex] = useState (0);
        useEffect(() =>{
            const sliderInterval = setInterval (() =>{
            setCurrentIndex((prevIndex) => (prevIndex + 1) %  image.length);
            }, interval);
            return () => {
                clearInterval(sliderInterval);
            };
        }, [image, interval]);
    return(
        <SliderStyled >
            <Image 
                src={image[currentIndex]}
                alt={`Image ${currentIndex + 1}`}
            />
        </SliderStyled>
    )
}

