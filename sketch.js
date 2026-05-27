
function setup() { //used to establish the size of the canvas
  createCanvas(800,800);
}

function draw() { //where things are drawn
  background(0,0,0); //rgb colorcode
  

  
  //BLACK HOLE
  
  
   fill('orange')
  ellipse(343,348,350,20)
  
  
  noStroke()
  fill(255,255,255)
  circle(345,350,70)
  
  stroke('black')
  fill(0,0,0)
  circle(345,350,50)
  
  noStroke()
  fill(255,255,255)
    triangle(344, 320,  316, 202,  356, 201);
  
  noStroke()
  fill(255,255,255)
    triangle(343, 378,333, 480,  365, 478);
   
  
 
  //STARS 
  
  
  
  console.log(mouseX,mouseY)
   
  
     
          


}