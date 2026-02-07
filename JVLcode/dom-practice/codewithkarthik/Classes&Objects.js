let jane={
    firstname:'Jane',
    lastname:'Doe',
    dob:1998,
    phoneNo:123456789,
    isEmployed:false,
    getDetails : function(){
        const age=new Date().getFullYear().this.dob;
        console.log(
            `${this.firstname} ${this.lastname} is ${age} old & contact no is ${this.phoneNo}`
        );

    },
    getEmployementStatus:function(){
        console.log(
            `${this.firstname} is {this.employed ? 'employed' : 'unemployed'}`
            )
    }
}