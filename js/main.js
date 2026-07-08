fetch("https://forkify-api.jonas.io/api/v2/recipes?search=pizza")
.then(function(result){
    return result.json();
}).then(function(element){
    var data = element.data.recipes;

   var basket =""; 
    for(i=0; i<data.length; i++){

      var cartoona =` 
                     <div class="col-md-4" class='mb-5 text-center'>
                        <img src="${data[i].image_url}" class='img-fluid' style="height:350px">
                         <h2>${data[i].title}</h2>
                         <h5>${data[i].publisher}</h5>
                     </div>`;
     basket =basket +cartoona;
    } 
    document.querySelector(".test").innerHTML =basket;
})




