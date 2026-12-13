console.log("location file laoded")

function getLocation(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(showPosition);
    }else{
        x.innerHTML = "Geolocation is not supportedby this browser"
    }
}

function showPosition(position){
    console.log(position)
}

getLocation();