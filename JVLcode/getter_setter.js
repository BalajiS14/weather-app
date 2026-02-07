const person={
    firstName:"Balaji",
    lastName:"Kumar",
    get fullName(){
        return `${this.firstName} ${this.lastName}`;

    },
    set fullName(value){
        const [first,last]=value.split(" ");
        this.firstName=first;
        this.lastName=last;
    }

};