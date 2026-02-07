function fetchData(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
             const data={id :1,name:'Jan Doe'};
             resolvee(data);

        },2000);
       
    });
}
fetchData().then((result)=>{
    console.log(result);
});

function getUser(){
    console.log('Fetching data..');
    try{
        const data=fetchData();
        console.log('Data Fetched Data',data);

    }
    catch(error){
        console.log(error);
    }
}

getUser();

async function getAsyncUser(){
    console.log('Fetching data..');
    try{
        const data=await fetchData();
        console.log('Data Fetched Data',data);

    }
    catch(error){
        console.log(error);
    }
}

getAsyncUser();
