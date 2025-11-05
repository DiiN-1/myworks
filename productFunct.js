
// Initialize Fabric.js Canvas
const canvas = new fabric.Canvas('designCanvas');

const uploadBtn = document.getElementById('uploadButton');
const uploadInput = document.getElementById('uploadImage');
const fileNameDisplay = document.getElementById('fileName');

// Begin
document.getElementById('addQrCode').addEventListener('click', () => {
  fabric.Image.fromURL('imgs/qr-code.png', (img) => {
    img.set({
      left: 100,
      top: 100,
      scaleX: 1,
      scaleY: 1,
      selectable: true,
    });

    canvas.add(img);
    canvas.setActiveObject(img);

  });
});

// End

// Function to add text to the canvas
document.getElementById('addText').addEventListener('click', () => {
  const text = new fabric.Textbox('Enter Your Text Here', {
    left: 50,
    top: 50,
    width: 200,
    fontSize: 20,
    fill: '#000',
  });
  canvas.add(text);
  canvas.setActiveObject(text);
});

// Function to add a front card template (rectangle)
document.getElementById('addFrontCard').addEventListener('click', () => {
  const frontCard = new fabric.Rect({
    left: 100,
    top: 50,
    fill: '#ffffff', //default color
    width: 300,
    height: 200,
    stroke: '#000000', //outline color
    strokeWidth: 1,
    selectable: true
  });
  canvas.add(frontCard)
});

// Function to add a back card template
document.getElementById('addBackCard').addEventListener('click', () => {
  const backCard = new fabric.Rect({
    left: 100,
    top: 200,
    fill: '#ffffff', //default color
    width: 300,
    height: 200,
    stroke: '#000000', //outline color
    strokeWidth: 1,
    selectable: true
  });
  canvas.add(backCard)
});


// Function to handle image uploads using input type file

uploadBtn.addEventListener('click', function() {
  uploadInput.click();
});

uploadInput.addEventListener('change', function(e) {
  const reader = new FileReader();
  reader.onload = function(event) {
    const imgObj = new Image();
    imgObj.src = event.target.result;
    imgObj.onload = function() {
      const img = new fabric.Image(imgObj);
      img.set({ left: 100, top: 100, scaleX: 0.5, scaleY: 0.5 });
      canvas.add(img);
    };
  };

  if (uploadInput.files.length > 0) {
    fileNameDisplay.textContent = `File Selected: ${uploadInput.files[0].name}`
    
  }

  reader.readAsDataURL(e.target.files[0]);
});


// Function to erase selected object
document.getElementById('eraser').addEventListener('click', () => {
  const activeObject = canvas.getActiveObject();
  if (activeObject) {
    canvas.remove(activeObject);
  }
});


// Enable dragging, resizing, and rotating objects on canvas
canvas.on('object:modified', function() {
const activeObject = canvas.getActiveObject();
if (activeObject) {
    console.log('Object modified:', activeObject);
}
});

// Optionally, customize control styles (resizing, rotating handles)
// canvas.on('object:selected', function(event) {

//   const activeObject = event.target;

//   activeObject.setControlsVisibility({
//     mt: false, // Hide middle top control
//     mb: false, // Hide middle bottom control
//     ml: false, // Hide middle left control
//     mr: false  // Hide middle right control
//   });

//   activeObject.set({
//     cornerStyle: 'circle',
//     cornerColor: 'red',
//     cornerSize: 10,
//     borderColor: 'blue',
//     borderDashArray: [5, 5]
//   });
//   canvas.renderAll();
// });

// Color palette function
document.querySelectorAll('.color-option').forEach(colorDiv => {
  colorDiv.addEventListener('click', ()=> {
    const color = colorDiv.getAttribute('data-order');
    const activeObject = canvas.getActiveObject();

    // Change text color
    if (activeObject && activeObject.type === 'textbox') {
      activeObject.set('fill', color);
    }

    // Change card template color
    else if (activeObject && activeObject.type == 'rect') {
      activeObject.set('fill', color);
    }
    canvas.renderAll();
  });
  
});

// Forward Custom Product to email address
// document.getElementById('sendEmail').addEventListener('click', () => {
//   const email = 'bashirhanan49@gmail.com'

//   // get convert canvas data to image
//   const imageData = canvas.toDataURL('image/png');

//   fetch('')


// })