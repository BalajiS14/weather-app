function fetchData(){
return new Promise( resolve =>{


setTimeout(()=>{ resolve("Data successfully fetched")},2000)
})
}
async function processData(){
try{
    const data= await fetchData();
    console.log(data);
    console.log("completed task");

}
catch(error){
    console.log(error);
}
}