

/*let user={
    display : function(){

    }
};
*/

class User{
    #name;
    constructor(name,age){
    this.#name=name;
    this.age=age;

}
    name = 'goms';
    age = 23;
    display(){
        console.log('Name: ',this.#name);
        console.log('Age: ', this.age);
        return true;
    }


    get name(){
        return this.#name;
    }


}
let goms = new User('goms',23);
console.log(typeof(goms));

console.log(goms.name);