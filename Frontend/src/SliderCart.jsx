import React from 'react'
//import slick slider and css files
//npm install react-slick slick-carousel
//slick slider ka use slider banane ke liye hota hai  
import Slider from "react-slick";
import 'slick-carousel/slick/slick.css'; 
import 'slick-carousel/slick/slick-theme.css';
import{ speed } from 'jquery';
import img1 from './src/op/opsa.png'
import img2 from './src/op/opsaini.png'

function SliderCart() {
    const settings = {
        dots: true,
        arrow: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        //responsive breakpoints for
        //different screen sizes(mobile,tablet,desktop)
        breakpoints: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
        ]
    }


  return (
<>
<div >
    <div className='container mt-5'>
    <Slider {...settings}>
    
        <div>
            <img src={img1} alt="image1" className='h-[20vh] w-[30vh] object-cover img-fluid rounded'/>
        </div>
        <div>
            <img src={img2} alt="image2" className='h-[20vh] w-[30vh] object-cover img-fluid rounded'/>

        </div>

        </Slider>
 </div>
</div>
</>
  )
}
export default SliderCart;