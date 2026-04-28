const btn = document.getElementById("btn")

function getLocation (position){
    console.log(position);
}

function failedToGet(){
    console.log("There was some issue");
}

btn.addEventListener('click', async () =>{
    const result = navigator.geolocation.getCurrentPosition((getLocation), (failedToGet))
})