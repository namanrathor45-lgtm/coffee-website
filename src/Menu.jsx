import './Manu.css'
import logo from '../new.png'
import firstMenuImage from '../dr.jpeg'
import secondMenuImage from '../tim.jpeg'
import featuredMenuImage from '../spt.png'
import fourthMenuImage from '../sim.jpeg'
import { useState } from 'react'
function Manu(){
    const [ show, setShow]= useState(false);
    const [success, setSuccess] = useState(false);
    return(
        <div id='Manu'> 
        <div id='uu'>
                <img src={logo} alt='MY WORLD COFFEE logo'/>
                <h1>MY WORLD COFFEE </h1>
        </div>
        <div id='ss'>
            
                 <a href='#'>HOME</a>
                 <a href='#'>ABOUT</a>
                 <a href='#'>GALLERY</a>
                 <a href='#'>MANU</a>
                 <a href='#'>CONTACT</a>
                  <h1> OUR MANU </h1>
        </div>
        <div id='qq'>
            <div className='menu-item'>
                <img src='fogo.png' alt='Hot coffee'/>
                <h3>hot coffee</h3>
                <p className='menu-price'>₹120</p>
                <button id='ppf' onClick={() => {
                     setShow(true);
                      setSuccess(false);
                            }}>
                           Oder Now
                           </button>
            </div>
            <div className='menu-item'>
                <img src={secondMenuImage} alt='Cold coffee'/>
                <h3>cold coffee</h3>
                <p className='menu-price'>₹150</p>
                                          <button id='ppf' onClick={() => {
  setShow(true);
  setSuccess(false);
}}>
  Oder Now
</button>
            </div>
            <div className='menu-item'>
                <img src='cold.png' alt='Cappuccino'/>
                <h3>capichino</h3>
                <p className='menu-price'>₹180</p>
                <button id='ppf' onClick={() => {
  setShow(true);
  setSuccess(false);
}}>
  Oder Now
</button>

            </div>
            <div className='menu-item'>
                <img src='hot.png' alt='Espresso'/>
                <h3>expresoo</h3>
                <p className='menu-price'>₹200</p>
            <button id='ppf' onClick={() => {
  setShow(true);
  setSuccess(false);
}}>
  Oder Now
</button>
            </div>
        </div>
        {show && (
            <div className="order-backdrop" onClick={(event) => {
                if (event.target === event.currentTarget) setShow(false)
            }}>
                <div className="popup" role="dialog" aria-modal="true" aria-labelledby="order-title">
                    <button className="order-close" type="button" aria-label="Close order form" onClick={() => setShow(false)}>
                        ×
                    </button>
                    {success ? (
                        <div className="success">
                            <span className="order-success-icon" aria-hidden="true">✓</span>
                            <h2 id="order-title">Order Received!</h2>
                            <p>Thank you! We will contact you shortly.</p>
                            <button className="order-submit" type="button" onClick={() => setShow(false)}>
                                Done
                            </button>
                        </div>
                    ) : (
                        <>
                            <span className="order-eyebrow">A LITTLE TREAT FOR YOU</span>
                            <h2 id="order-title">Place Your Order</h2>
                            <p className="order-description">Share your details and we’ll be in touch.</p>
                            <form className="order-form" onSubmit={(event) => {
                                event.preventDefault()
                                setSuccess(true)
                            }}>
                                <label htmlFor="order-mobile">Mobile number</label>
                                <input
                                    id="order-mobile"
                                    name="mobile"
                                    type="tel"
                                    inputMode="numeric"
                                    autoComplete="tel-national"
                                    pattern="[0-9]{10}"
                                    maxLength="10"
                                    placeholder="10-digit mobile number"
                                    title="Enter a 10-digit mobile number"
                                    required
                                />
                                <label htmlFor="order-email">Gmail / email address</label>
                                <input
                                    id="order-email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    required
                                />
                                <button className="order-submit" type="submit">Confirm Order</button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        )}
        </div>
    )
}
export default Manu