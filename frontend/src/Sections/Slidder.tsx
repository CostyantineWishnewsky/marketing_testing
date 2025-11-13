import { useState } from 'react';
import './Slidder.css';

// import Slidder

import SlidderProps from '../Props/SlidderProps';


function Slidder(props:SlidderProps) {
  let [slidderId] = useState(0);

  const slidder_images=props.images

  const changeSlide = (newActiveSlideId:number) => {
    //  slidder 
    if(newActiveSlideId === slidderId){
      return;
    }

    let slidder=document.getElementsByClassName('slidder')[0] as HTMLElement
    let prevActiveButton=document.getElementsByClassName(`slidder-button${slidderId}`)[0] as HTMLElement
    let newActiveButton=document.getElementsByClassName(`slidder-button${newActiveSlideId}`)[0] as HTMLElement


    let prevSlideId=slidderId
    
    slidderId=newActiveSlideId
    slidder.style.background=`url('${slidder_images[slidderId]}')`
    // slidder.style.width='100%'
    // slidder.style.height='auto'
    // slidder.style.height='100%'
    // slidder.style.backgroundRepeat='no-repeat'
    slidder.style.backgroundRepeat='space'
    slidder.style.backgroundSize='contain'
    slidder.style.objectFit='contain'
    // slidder.style.backgroundSize='cover'
    slidder.style.backgroundSize='100% 100%'

    prevActiveButton.classList.remove('slidder-button-active')
    prevActiveButton.classList.add('slidder-button')

    newActiveButton.classList.add('slidder-button-active')
    newActiveButton.classList.remove('slidder-button')
 
    console.log(`url('${slidder_images[slidderId]}')`)
  }


  return (
    <section className="slidder">
    {/* // <section className={slidder}> */}
      <div className="slidder-buttons">
          <button className="slidder-button0 slidder-button-active" onClick={() => changeSlide(0)}>

          </button>
          <button className="slidder-button1 slidder-button" onClick={() =>changeSlide(1)}>
            
          </button>
          <button className="slidder-button2 slidder-button" onClick={() =>changeSlide(2)}>
            
          </button>
          <button className="slidder-button3 slidder-button" onClick={() =>changeSlide(3)}>
            
          </button>
      </div>
    </section>
  );
}

export default Slidder;
