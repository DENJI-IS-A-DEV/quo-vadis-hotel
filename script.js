const t=document.querySelector('.menu-toggle'),n=document.querySelector('.nav');t&&t.addEventListener('click',()=>n.classList.toggle('open'));const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('show')),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>io.observe(e));document.querySelectorAll('[data-booking]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(f),m=`Hello Quo Vadis Hotel, I would like to make a booking enquiry.

Name: ${d.get('name')}
Phone: ${d.get('phone')}
Email: ${d.get('email')}
Check-in: ${d.get('checkin')}
Check-out: ${d.get('checkout')}
Guests: ${d.get('guests')}
Room: ${d.get('room')}
Request: ${d.get('request')||'None'}`;location.href='https://wa.me/2349038533901?text='+encodeURIComponent(m)}));