let x={};
console.log(typeof x);


// object explanation
//object -key value pairs of any data type
let engine_options='petrol,disel';
let car={ name:'nexon',
    brand:'tata',
    driveTrain:'ev,'+engine_options,
    price:15,
    onRoadprice(price){
        return this.price+2;
    }

};
car['ModelYear']=2024;
console.log(car);
console.log(car.driveTrain);
