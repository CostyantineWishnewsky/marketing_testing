
import Header from '../Sections/Header'
import Slidder from '../Sections/Slidder';
import InfoSection from '../Sections/InfoSection';
import Advantages from '../Sections/Advantages';
import FormSection from '../Sections/FormSection';
import Footer from '../Sections/Footer';
import './Home.css';

import slide1 from '../assets/hero-slidder-images/slide1.jpg'
import slide2 from '../assets/hero-slidder-images/slide2.jpg'
import slide3 from '../assets/hero-slidder-images/slide3.jpg'
import slide4 from '../assets/hero-slidder-images/slide4.jpg'

function Home() {
  return (
    <div className="wrapper">
      <section className="head-part" id="product">
        <Header />
        <Slidder images={
                          [
                          // "../assets/hero-slidder-images/slide1.jpg",
                          // "../assets/hero-slidder-images/slide2.jpg",
                          slide1,
                          slide2,
                          slide3,
                          slide4,
                          // "../assets/hero-slidder-images/slide3.jpg",
                          // "../assets/hero-slidder-images/slide4.jpg",
                          ]
                        } 
        />
      </section>
      <div className='id-container' id="description">
        <InfoSection 
                    title="TypeWise77" 
                    textChunk1="The TypeWise77 with Numpad is a specialized, full-sized keyboard designed for 3D and CAD professionals, creatives, and makers who require a high level of efficiency and ergonomic comfort during complex design workflows.4 Its unique design features a detached numeric keypad, which reduces the keyboard's overall width, allowing for a more natural and relaxed posture by enabling optimal placement of a mouse or pen." 
                    textChunk2="The keyboard and its detachable TypeWise77 connect wirelessly via a secure, encrypted 2.4GHz connection using the keyboard's integrated receiver or Bluetooth Low Energy, ensuring a clutter-free desk and reliable performance.4 The Numpad Pro is rechargeable, with a battery life of over six months under typical use, and can be charged while in use via a USB cable"
        />
      </div>
      
      <div className='id-container' id="advantages">
          <Advantages
            first={
                    {
                      "title":"Comfortable",
                      "text":"New materials make our product the most pleasant for touch"
                    }
                  }
            second={
                    {
                      "title":"Super Fast",
                      "text":"Our electronic parts are the fastes"
                    }
                  }
            third={
                    {
                      "title":"Customizable",
                      "text":"You can create own macroses for keyboard for each of 5 layers"
                    }
              }
          />
      </div>
      
      <div className='id-container' id="submit-form">
        <FormSection routeTo="http://localhost:8000/messages" csrfRoute="http://localhost:8000/csrf"/>
      </div>
      {/* <Footer /> */}
      <Footer first={
                  {
                    "href":"#product",
                    "text":"Product"
                  }
              }

              second={
                {
                  "href":"#description",
                  "text":"Description"
                }
              }

              third={
                {
                  "href":"#advatages",
                  "text":"Advantages"
                }
              }
              forth={
                {
                  "href":"#submit-form",
                  "text":"Submit-form"
                }
              }
      />
    </div>
  );
}

export default Home;
