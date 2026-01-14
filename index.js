function convert(){
    let inval=Number(document.getElementById("input").value);
    let cmval=inval*2.54;
    document.getElementById("output").innerHTML="length in cm : " + cmval.toFixed(2) + "   centimeters";1
}