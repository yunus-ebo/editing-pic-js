let saturation = document.getElementById('saturation');
let contrast = document.getElementById('contrast');
let brightness = document.getElementById('brightness');
let sepia = document.getElementById('sepia');
let grayscale = document.getElementById('grayscale');
let blur = document.getElementById('blur');
let hueRotate = document.getElementById('hue-rotate');

let download = document.getElementById('download');
let reset = document.querySelector('span');

let upload = document.getElementById('upload');
let imgBox = document.querySelector('.img-box');
let image = document.querySelector('img');

let canvas = document.getElementById('canvas-item');
let ctx = canvas.getContext('2d');

function resetImgFilter(){
    image.style.filter = 'none';
        saturation.value = '100';
        contrast.value = '100';
        brightness.value = '100';
        sepia.value = '0';
        grayscale.value = '0';
        blur.value = '0';
        hueRotate.value = '0';
}


window.onload = function(){
    download.style.display = 'none';
    reset.style.display = 'none';
    imgBox.style.display = 'none';
};

upload.onchange = function(){
    resetImgFilter();
    download.style.display = 'block';
    reset.style.display = 'block';
    imgBox.style.display = 'block';
    
    let file = new FileReader();
    file.readAsDataURL(upload.files[0]);
    file.onload = function(){
        image.src = file.result;
    };
    // image.onload = to be sure that image is onloaded for avoiding problems
    image.onload = function(){
        canvas.width = image.width;
        canvas.height = image.height;
        ctx.drawImage(image,0,0,canvas.width,canvas.height);
        image.style.display = 'none';
    };
};

let filters = document.querySelectorAll('ul li input');
filters.forEach(filter => {
    filter.addEventListener('input',function(){
        /*
        -- image.style.filter => before drawing image with canvas
        -- ctx.filte r => afterdrawing image with canvas
        */ 
        ctx.filter = `
        saturate(${saturation.value}%)
        contrast(${contrast.value}%)
        brightness(${brightness.value}%)
        sepia(${sepia.value}%)
        grayscale(${grayscale.value})
        blur(${blur.value}px)
        hue-rotate(${hueRotate.value}deg)
        `;
        ctx.drawImage(image,0,0,canvas.width,canvas.height);
        // to draw image again after doing filter
    });
});

download.onclick = function(){
    download.href = canvas.toDataURL();
    // toDataURL('jpeg') => if we want pic in (jpeg)
}