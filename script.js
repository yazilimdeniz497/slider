let models=[{
    name:"bmw",
    image:"img/bmw.jpg",

},
{
    name:"honda",
    image:"img/honda.jpg",

},
{
    name:"mazda",
    image:"img/mazda.jpg"

},
{
    name:"skoda",
    image:"img/skoda.jpg"

},
{
    name:"volvo",
    image:"img/volvo.jpg"

},


];

var index=0;
var slaytCount=models.length;
// document.querySelector(".card-title").textContent=models[index].name;
// document.querySelector(".card-img-top").setAttribute("src",models[1].image);

document.querySelector(".fa-circle-left").addEventListener("click",function(){
index--;
showslide(index)


})
document.querySelector(".fa-circle-right").addEventListener("click",function(){
    index++;

    showslide(index);
})
function showslide(i){
    index=i;
    if (i<0) {
        index = slaytCount - 1;
    }
    if(i >= slaytCount){
        index =0;
    }
    document.querySelector(".card-title").textContent=models[index].name;
    document.querySelector(".card-img-top").setAttribute("src",models[index].image);

}var settings={
    "duration":2000,
    "random":true,
}
init(settings)
function init(settings){
    setInterval(function(){
      if(settings.random){
        index=Math.floor(Math.random()*slaytCount)
      }else{
        index++;
      }
      showslide(index);
    },settings.duration)

}