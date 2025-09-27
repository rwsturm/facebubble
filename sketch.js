// Face Mesh with Particle Emitter  
// https://thecodingtrain.com/tracks/ml5js-beginners-guide/ml5/facemesh  
// https://youtu.be/R5UZsIwPbJA  

let video;
let faceMesh;
let faces = [];
let emitter;

function preload() {
  // Load FaceMesh model
  faceMesh = ml5.faceMesh({ maxFaces: 1, flipped: true });
}

function mousePressed() {
  console.log(faces);
}

function gotFaces(results) {
  faces = results;
}

function setup() {
  createCanvas(640, 480);
  video = createCapture(VIDEO, { flipped: true });
  video.hide();

  // Start detecting faces
  faceMesh.detectStart(video, gotFaces);

  // Initialize particle emitter at a fixed position
  emitter = new Emitter(300, 300);
}

function draw() {
  background(0);
  image(video, 0, 0);

  if (faces.length > 0) {
    let face = faces[0];

    // Draw face keypoints
    for (let i = 0; i < face.keypoints.length; i++) {
      let keypoint = face.keypoints[i];
      stroke(255, 255, 0);
      strokeWeight(1);
      point(keypoint.x, keypoint.y);
    }

    // Draw exterior lip contour
    stroke(255, 255, 0);
    strokeWeight(2);
    noFill();
    beginShape();
    for (let i = 0; i < lipsExterior.length; i++) {
      let index = lipsExterior[i];
      let keypoint = face.keypoints[index];
      vertex(keypoint.x, keypoint.y);
    }
    endShape(CLOSE);

    // Draw interior lip contour
    beginShape();
    for (let i = 0; i < lipsInterior.length; i++) {
      let index = lipsInterior[i];
      let keypoint = face.keypoints[index];
      vertex(keypoint.x, keypoint.y);
    }
    endShape(CLOSE);

    // Get mouth opening distance
    let a = face.keypoints[13];
    let b = face.keypoints[14];
    let d = dist(a.x, a.y, b.x, b.y);
    let x = (a.x + b.x) * 0.5;
    let y = (a.y + b.y) * 0.5;

    // Emit particles when mouth is open
    if (d > 20 && random(1) < 0.25) {
      emitter.addParticle(x, y, d);
    }
  }

  // Update and display the particle emitter
  emitter.run();
}

// Thank you Jack B. Du for these lists!

// Define the exterior lip landmark indices for drawing the outer lip contour
let lipsExterior = [
  267, 269, 270, 409, 291, 375, 321, 405, 314, 17,  
  84, 181, 91, 146, 61, 185, 40, 39, 37, 0,
];

// Define the interior lip landmark indices for drawing the inner lip contour
let lipsInterior = [
  13, 312, 311, 310, 415, 308, 324, 318, 402, 317,  
  14, 87, 178, 88, 95, 78, 191, 80, 81, 82,
];
