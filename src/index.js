let nextBtn = document.getElementById('next-btn')

if(nextBtn){
let vehicleInput = document.getElementById ('vehicle-input')
let serviceInput = document.getElementById('service-input')


let summaryVehicle = document.getElementById('summary-vehicle')
let summaryService = document.getElementById('summary-service')




vehicleInput.addEventListener('change', function(){
    // if a car was selected show it, if not show "not selected"
    summaryVehicle.textContent = this.value? this.value: "Not Selected"
    // summaryVehicle.classList.add('text-blue-600', 'font-bold')
})

serviceInput.addEventListener('change', function(){
    summaryService.textContent = this.value? this.value: "Not Selected"
})

nextBtn.addEventListener('click', function(){
    const vehicle = vehicleInput.value
    const service = serviceInput.value

vehicleInput.classList.remove('border-red-500', 'ring-2', 'ring-red-500')
serviceInput.classList.remove('border-red-500', 'ring-2', 'ring-red-500')

let hasError = false
// check if vehicle is selected 
if(!vehicle) {
    vehicleInput.classList.add('border-red-500', 'ring-2', 'ring-red-500')
    hasError = true
}

if(!service) {
    serviceInput.classList.add('border-red-500', 'ring-2', 'ring-red-500')
    hasError = true
}

//  stops the function if something is missing 
if (hasError) {
    return
}
// save data to browser 
localStorage.setItem('scouch_vehicle', vehicle)
localStorage.setItem('scouch_service', service)

// moves data to next page 
window.location.href = 'book2.html'
})
}

let confirmBtn = document.getElementById('confirm-btn')

if(confirmBtn) {
let dateInput = document.getElementById('date-input')
let timeInput = document.getElementById('time-input')

let summaryVehicle = document.getElementById('summary-vehicle')
let summaryService = document.getElementById('summary-service')
let summaryDate = document.getElementById('summary-date')
let summaryTime = document.getElementById('summary-time')

const savedVehicle = localStorage.getItem('scouch_vehicle')
const savedService = localStorage.getItem('scouch_service')

if (savedVehicle) {
    summaryVehicle.textContent = savedVehicle
}
if (savedService) {
    summaryService.textContent = savedService
}

dateInput.addEventListener('change', function(){
    summaryDate.textContent = this.value? this.value: "selected date"
})
timeInput.addEventListener('change', function(){
    summaryTime.textContent = this.value? this.value: "selected Time"
})

confirmBtn.addEventListener('click', function(){
    const date = dateInput.value
    const time = timeInput.value

    dateInput.classList.remove('border-red-500', 'ring-2', 'ring-red-500')
    timeInput.classList.remove('border-red-500', 'ring-2', 'ring-red-500')

    let hasError = false

    if(!date) {
        dateInput.classList.add('border-red-500', 'ring-2', 'ring-red-500')
        hasError = true
    }
    if(!time) {
        timeInput.classList.add('border-red-500', 'ring-2', 'ring-red-500')
        hasError = true
    }
    if(hasError) return

    localStorage.setItem('scouch_date', date)
    localStorage.setItem('scouch_time', time)
    window.location.href = 'confirm.html'
})
}


let displayVehicle = document.getElementById('display-vehicle')

if(displayVehicle){
    let vehicle = localStorage.getItem('scouch_vehicle')
    let service = localStorage.getItem('scouch_service')
    let date = localStorage.getItem('scouch_date')
    let time = localStorage.getItem('scouch_time')

    let formattedDate = "Date not selected"
    if(date){
        const dateObj = new Date(date)
        dateObj.setMinutes(dateObj.getMinutes() + dateObj.getTimezoneOffset())
        const options = {weekday:'long', year:'numeric', month:'long', day:'numeric'}
        formattedDate = dateObj.toLocaleDateString('en-US', options)
    }
    let formattedTime = 'Time not selected'
    if (time){
        const [hour, minute] = time.split(':')
        const dateObj = new Date()
        dateObj.setHours(hour, minute)
        formattedTime = dateObj.toLocaleTimeString('en-US', {hour:'numeric', minute:'2-digit'})
    }
    document.getElementById('display-vehicle').textContent = vehicle || "Not specified"
    document.getElementById('display-service').textContent = service || "Not specified"
    document.getElementById('display-date').textContent = formattedDate
    document.getElementById('display-time').textContent = formattedTime
    
}

// window.addEventListener('pageshow', (e) =>{
//     if (event.persisted) {
//         console.log('Page restored from bfcache, reconnecting webSockect...')
//     }
// })