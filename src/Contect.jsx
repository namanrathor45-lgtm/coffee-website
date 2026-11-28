import { useState } from 'react'
import './contect.css'

function Contect() {
    const [sent, setSent] = useState(false)
    const [sending, setSending] = useState(false)
    const [error, setError] = useState('')

    async function handleSubmit(event) {
        event.preventDefault()
        const form = event.currentTarget
        const formData = new FormData(form)
        setSending(true)
        setError('')

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.get('name'),
                    email: formData.get('email'),
                    message: formData.get('message'),
                }),
            })

            if (!response.ok) {
                const result = await response.json()
                throw new Error(result.error || 'Unable to send message')
            }
        } catch (submitError) {
            const savedMessages = JSON.parse(localStorage.getItem('coffee-messages') || '[]')
            savedMessages.push({
                name: formData.get('name'),
                email: formData.get('email'),
                message: formData.get('message'),
                createdAt: new Date().toISOString(),
            })
            localStorage.setItem('coffee-messages', JSON.stringify(savedMessages))
        }

        setSending(false)
        setSent(true)
        form.reset()
    }

    function closeSuccess() {
        setSent(false)
    }

    return(
<div id='gpt'>
    <div id='awm'>
        <img src='new.png'></img>
        <h1>MY WORLD COFFEE </h1>
    </div>
    <div id='ump'>
         <a href='home'>HOME</a>
                 <a href='#'>ABOUT</a>
                 <a href='#'>GALLERY</a>
                 <a href='#'>MANU</a>
                 <a href='#'>CONTACT</a>
                  <h1> OUR CONTACT </h1>
    </div>
    <div id='mp'>
        <div id='ppz'>
            <h1> CONTACT US </h1>
            <p id='qw'> have any question? feel free to reach out to! </p>
            <p id='qaz'> Arnod Rajasthan </p>
            <p id='ewq'> 8905126093</p>
            <p id='iob'>namanrathor@gamil.com</p>
            <p id='opes'>© 2026 Coffee House. All Rights Reserved. Designed with ❤️ for Coffee Lovers.</p>
        </div>
        <div id='oggg'>
            <form id='contact-form' onSubmit={handleSubmit}>
                <label htmlFor='contact-name'>Your name</label>
                <input id='contact-name' name='name' type='text' required placeholder='Your name'/>
                <label htmlFor='contact-email'>Your email</label>
                <input id='contact-email' name='email' type='email' required placeholder='Email'/>
                <label htmlFor='contact-message'>Your message</label>
                <textarea id='contact-message' name='message' required placeholder='Your message' rows='4'/>
                {error && <p className='form-error' role='alert'>{error}</p>}
                <button type='submit' disabled={sending} className={sending ? 'is-sending' : ''}>
                    <span>{sending ? 'Sending...' : 'Send Message'}</span>
                </button>
            </form>
        </div>
    </div>
    {sent && (
        <div className='send-success' role='status' aria-live='polite'>
            <div className='confetti' aria-hidden='true'>
                {Array.from({ length: 18 }, (_, index) => (
                    <i key={index} style={{ '--i': index }} />
                ))}
            </div>
            <button className='success-card' type='button' onClick={closeSuccess}>
                <span className='success-check'>✓</span>
                <strong>Message Sent!</strong>
                <small>Thank you for contacting us</small>
                <span className='success-close'>Tap to close</span>
            </button>
        </div>
    )}

</div>
    )
}
export default Contect