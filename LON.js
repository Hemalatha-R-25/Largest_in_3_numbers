let x=10;
let y=25;
let z=5;
var max;
if(x>y && x>z)
{
        max=x;
}
else if(y>x && y>z)
{
        max=y; 
}
else{
    max=z;
}
//console.log(max);

document.getElementById("demo").innerHTML=max;