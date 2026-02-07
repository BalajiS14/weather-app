let x=10;
if(x>0){
    console.log('positive');
}
if(x<0){
    console.log('Negative');
}
if(x==0){
    console.log('Zero');
}

//Leap year

let year=2004;
if(year%4==0){
    if(year%100==0){
        if(year%400==0){
        console.log('Leap Year');
    }
    else{
        console.log('Not a leap year');
    }
}

else{
    console.log('Leap Year');
}
}