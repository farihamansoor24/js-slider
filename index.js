let imgarr=['p1.avif','p2.jpg','p3.avif','p4.webp','p5.jpg','p6.webp'];
let index=0;
function next(){
    if(index===imgarr.length-1)
    {
        index=0;
    }
    else{
        index++;
    }
 document.getElementById('image').src=imgarr[index];
}
function previous(){
if(index===0)
    {
        index=imgarr.length-1;
    }
    else{
        index--;
    }
 document.getElementById('image').src=imgarr[index];
}
function setImage(src){
    document.getElementById('image').src= src;
}