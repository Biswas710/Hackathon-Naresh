
const doctors = {
  'Dr. Riya Sharma': {spec:'Cardiologist',fee:'₹800'},
  'Dr. Anil Kumar': {spec:'Neurologist',fee:'₹1,200'},
  'Dr. Priya Mehta': {spec:'Dermatologist',fee:'₹600'},
  'Dr. Suresh Rao': {spec:'Orthopedic Surgeon',fee:'₹1,500'},
};

const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function getDates(){
  const dates=[];
  for(let i=0;i<6;i++){
    const d=new Date();d.setDate(d.getDate()+i);
    dates.push(d);
  }
  return dates;
}

function openModal(docName){
  const doc = docName ? doctors[docName] : {spec:'Select a specialty',fee:'₹500–₹1,500'};
  const name = docName || 'Find a Doctor';
  const dates = getDates();

  document.getElementById('modal-content').innerHTML = `
    <h3>${name}</h3>
    <p class="modal-doc">${doc.spec}</p>
    <div class="modal-label">Select date</div>
    <div class="date-strip">
      ${dates.map((d,i)=>`<div class="date-chip ${i===0?'active':''}" onclick="selectDate(this)">
        <div class="dc-day">${days[d.getDay()]}</div>
        <div class="dc-num">${d.getDate()}</div>
        <div class="dc-day">${months[d.getMonth()]}</div>
      </div>`).join('')}
    </div>
    <div class="modal-label">Select time</div>
    <div class="time-grid">
      ${['9:00 AM','9:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','2:00 PM','2:30 PM','3:00 PM','4:00 PM','5:00 PM'].map((t,i)=>`
        <div class="time-chip ${i===3?'taken':''} ${i===1?'active':''}" onclick="${i===3?'':('selectTime(this)')}">${t}${i===3?' (Full)':''}</div>
      `).join('')}
    </div>
    <div class="modal-fee">
      <div>
        <div class="fee-label">Consultation fee</div>
      </div>
      <div class="fee-amount">${doc.fee}</div>
    </div>
    <button class="confirm-btn" onclick="confirmBooking('${name}')">Confirm Appointment →</button>
  `;
  document.getElementById('modal').classList.add('open');
}

function closeModal(){
  document.getElementById('modal').classList.remove('open');
}

function selectDate(el){
  el.parentElement.querySelectorAll('.date-chip').forEach(e=>e.classList.remove('active'));
  el.classList.add('active');
}

function selectTime(el){
  if(el.classList.contains('taken')) return;
  el.closest('.time-grid').querySelectorAll('.time-chip').forEach(e=>e.classList.remove('active'));
  el.classList.add('active');
}

function selectSlot(el){
  el.closest('.hc-slots').querySelectorAll('.slot').forEach(e=>e.classList.remove('active'));
  el.classList.add('active');
}

function confirmBooking(name){
  document.getElementById('modal-content').innerHTML = `
    <div class="success-state">
      <div class="s-icon">🎉</div>
      <h3>All booked!</h3>
      <p>Your appointment with <strong>${name}</strong> has been confirmed.<br>A confirmation has been sent to your email & SMS.</p>
      <button class="confirm-btn" style="margin-top:20px" onclick="closeModal()">Done</button>
    </div>
  `;
}

document.getElementById('modal').addEventListener('click',function(e){
  if(e.target===this) closeModal();
});

// Set today's date as default in search
document.querySelector('input[type=date]').valueAsDate = new Date();
