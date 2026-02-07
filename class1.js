//Inheritence


class Animal{

    legs;
    tail;

    constructor(legs,tail){
        this.legs=legs;
        this.tail=tail;

    }
    display(){
        console.log(this.legs);
        console.log(this.tail);
    }

}

class human extends Animal{
       
    nationality;

    constructor(legs,tail,nationality){
        super(legs,tail);
        this.nationality=nationality;
    }
    display(){
        console.log(this.legs);
        console.log(this.tail);
        console.log(this.nationality);
    }

}
//let anime = new Animal(2,false);
//anime.display();

  //  let goms = new Human();
    //console.log(goms);

let goms = new human(4,false,'Indian');
console.log(goms);
