const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
const switchButtons=document.querySelectorAll('.switch-btn');
const demoPanels=document.querySelectorAll('.demo-panel');
const revealItems=document.querySelectorAll('.reveal');
const bookingForm=document.getElementById('bookingForm');
const bookingSummary=document.getElementById('bookingSummary');
const formMessage=document.getElementById('formMessage');
const dateInput=document.getElementById('date');

if(menuBtn){menuBtn.addEventListener('click',()=>navLinks.classList.toggle('mobile-open'));}

switchButtons.forEach(button=>{button.addEventListener('click',()=>{const target=button.dataset.target;switchButtons.forEach(btn=>btn.classList.remove('active'));demoPanels.forEach(panel=>panel.classList.remove('active'));button.classList.add('active');document.getElementById(target).classList.add('active');});});

if(dateInput){const today=new Date();dateInput.min=today.toISOString().split('T')[0];}

if(bookingForm){bookingForm.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('clientName').value.trim();const phone=document.getElementById('clientPhone').value.trim();const service=document.getElementById('service').value;const barber=document.getElementById('barber').value;const date=document.getElementById('date').value;const time=document.getElementById('time').value;const notes=document.getElementById('notes').value.trim();if(!name||!phone||!service||!barber||!date||!time){formMessage.className='message show error';formMessage.textContent='Please complete all required booking fields.';bookingSummary.textContent='Your booking summary will appear here.';return;}const formattedDate=new Date(date+'T00:00:00').toLocaleDateString('en-ZA',{weekday:'long',year:'numeric',month:'long',day:'numeric'});bookingSummary.innerHTML=`<strong>Booking Summary</strong><br>Client: ${name}<br>Phone: ${phone}<br>Service: ${service}<br>Barber: ${barber}<br>Date: ${formattedDate}<br>Time: ${time}<br>${notes?`Notes: ${notes}`:'Notes: None'}`;formMessage.className='message show success';formMessage.textContent='Booking request captured successfully. You can later connect this form to email, WhatsApp, or a backend.';bookingForm.reset();if(dateInput){const today=new Date();dateInput.min=today.toISOString().split('T')[0];}});}

const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('show');revealObserver.unobserve(entry.target);}})},{threshold:.12});
revealItems.forEach(item=>revealObserver.observe(item));

document.querySelectorAll('.nav-links a').forEach(anchor=>{anchor.addEventListener('click',()=>{document.querySelectorAll('.nav-links a').forEach(link=>link.classList.remove('active'));anchor.classList.add('active');navLinks.classList.remove('mobile-open');});});
