class Bank{
    users=[
        {accountNo:44301,balance:12000,username:'Jackie',password:'1234'},
        { accountNo:443302,balance:35000,username:'Julie',password:'1234'},
        {accountNo:443303,balance:15000,username:'Bheema',password:'1234'},
    ];
    getBalanceWithoutErrorHandling(accountNo){
        const result=this.users.find((x)=>x.accountNo===accountNo);

        console.log(`Balance:${result.balance},Account Holder:${result.username}`);

    }

    getBalance(accountNo,password){
        try{
            const result = this.users.find((x)=> x.accountN)
        }
    }
}