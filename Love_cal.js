var s1=prompt("Enter value 1");
var s2=prompt("Enter value 2");

function lc(m,n)
{
    var v1=Math.random()*100;
    
    v1=Math.floor(v1)+1;

    
    
    return v1;
}

var rs=lc(s1,s2);
console.log("Love Percentage generated is: "+rs+"%");

if(rs==100)
{
    alert("you are made for each other");
}

else if(rs>75)
{
    alert("You are good  for rach other");
}
else if(rs>50)
{
    alert("Things can work between you both");
}
else{
    alert("time will be Hard but stay strong");
}