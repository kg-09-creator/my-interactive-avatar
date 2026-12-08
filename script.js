/* VARIABLES */
let eyeWidth = 50;
let eyeHeight = 40;
let pupilWidth = 22;
let pupilHeight = 25;

/* SETUP RUNS ONCE */
function setup() {
  //sets the screen size
  createCanvas(400,400); 

  //sets the background color
  background("#A2EAF5");

}


/* DRAW LOOP REPEATS */
function draw() {
  angleMode(DEGREES);
  rectMode(CENTER);

  //Face
  fill("#FAC18E");
  ellipse(width/2,height/2,175,200);

  //Eyes
  if (mouseIsPressed) {
    //Eyes closed
    fill(0);
    ellipse(170,170,eyeWidth,eyeHeight/8);
    ellipse(230,170,eyeWidth, eyeHeight/8);
  } else {
    //Eyes open
  fill("#fffff");
  ellipse(170,170,eyeWidth,eyeHeight);
  ellipse(230,170,eyeWidth, eyeHeight);
  fill("#2B241E");
  ellipse(170,170,pupilWidth,pupilHeight);
  ellipse(230,170,pupilWidth,pupilHeight);
  }

  //Mouth
  fill("#E37063");
  arc(200,230,50,50,0,180);

  //Nose
  triangle(190,220,200,200,210,220);

  //Hair
  push();
  rotate(-25);
  fill("#2B241E");
  arc(90,165,100,80,0,180);
  pop();

  push();
  rotate(25);
  fill("#2B241E");
  arc(272,0,100,80,0,180);
  pop();

  push();
  fill("#2B241E");
  translate(300,218);
  rotate(75);
  rect(0,0,150,25);
  pop();

  push();
  fill("#2B241E");
  translate(100,218);
  rotate(-75);
  rect(0,0,150,25);
  pop();

  push();
  fill("#E37063");
  translate(140,218);
  rotate(90);
  ellipse(0,0,25,45);
  pop();

  push();
  fill("#E37063");
  translate(260,218);
  rotate(90);
  ellipse(0,0,25,45);
  pop();

  //Text
  fill("#2B241E");
  textSize(15);
  text("Hi, this is my avatar!",20,40);

  //Directions 
  fill(0);
  textSize(15);
  text("Click to see me\nblink.",280,350);
  
}
