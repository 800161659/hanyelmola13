


// (function getApi(){
//     var xhttp = new XMLHttpRequest;
//     xhttp.onreadystatechange=function(){
//         if(this.readyState == 4 && this.status == 200){
//             var result = this.responseText;
//             var mohamed =JSON.parse(result)
//             var ali=mohamed.recipes;
//             var myText="";
//             for(var i=0;i<ali.length;i++){
//                 var cartoona = `
//                               <div class="col-md-4 ">
//                               <img src="${ali[i].image_url}" class='img-fluid' style='height:200px'>
//                               <h4>${ali[i].title}</h4>
//                               <h6>${ali[i].publisher}</h6>
//                              </div>
//                               `;
//                  myText=myText+cartoona;             

//             }

//         }

//         document.querySelector(".test").innerHTML=myText;
//     }




//     xhttp.open("GET","https://forkify-api.herokuapp.com/api/search?q=pizza",true);
//     xhttp.send();
// })();



// fetch then

// (function getApi(){
//     fetch("https://forkify-api.herokuapp.com/api/search?q=pizza")
//     .then(function(result){
//         return result.json()
//     })
    
//     .then(function(mohamed){
//         var ali =mohamed.recipes;
//         var myText="";
//                 for(var i=0;i<ali.length;i++){
//                     var cartoona = `
//                                   <div class="col-md-4 ">
//                                   <img src="${ali[i].image_url}" class='img-fluid' style='height:200px'>
//                                   <h4>${ali[i].title}</h4>
//                                   <h6>${ali[i].publisher}</h6>
//                                  </div>
//                                   `;
//                      myText=myText+cartoona;             
    
//                 }
    
            
    
//             document.querySelector(".test").innerHTML=myText;
    
//     })

// })();

//===========================================================================================

(async function getApi(){
    var result = await fetch("https://dummyjson.com/products");
    var mohamed = await result.json();
    var ali =mohamed.products;
    var myText="";
                for(var i=0;i<ali.length;i++){
                    var cartoona = `
                                  <div class="col-md-4 ">
                                  <img src="${ali[i].images}" class='img-fluid' style='height:200px'>
                                  <h4>${ali[i].title}</h4>
                                  <h6>${ali[i].id}</h6>
                                 </div>
                                  `;
                     myText=myText+cartoona;             
    
                }
    
            
    
            document.querySelector(".test").innerHTML=myText;

})();
