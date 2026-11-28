import newLogo from '../new.png'
import './App.css'
import About from './About'
import Gallery from './assets/Gallery'
import Manu from './Menu'
import Contect from './Contect'
function App() {
  return (
    <>
    <div id='new'>
    <div id='fast'>
    <img src={newLogo} alt='MY WORLD COFFEE logo'/>
    <h1> MY WORLD COFFEE </h1></div>
    <div id='srcound'>
      <a href='#'>HOME</a>
      <a href='#'>ABOUT</a>
      <a href='#'>GALLERY</a>
      <a href='#'>MANU</a>
      <a href='#'>CONTACT</a>
      <div id='third'>
        <h2> OUR DELICIOUS OFFER </h2>
        <div className='offer-lines'>
          <p className='line1'>"if its coffee beans,coffee pods, </p>
          <p id='nam'>chololates or other coffee things,berry</p>
          <p id='namn'> india has it,berry india is your coffee needs.</p>
          <p id='aman'> coffee is ubiquitous in our life."</p>
          <button> explore Menu </button>
        </div>

      </div>
    </div>
    </div>
  <About/>
  <Gallery/>
  <Manu/>
  <Contect/>
    </>
  )
}

export default App
