const imageList =
[
    "sesame1.jpg",
    "sesame2.jpg",
    "sesame3.jpg",
    "sesame4.jpg"
];

let currentImage = 0;
let showNo = true;

function changeCarousel()
{
    const img = document.getElementById("carouselImage");

    if(img)
    {
        currentImage++;

        if(currentImage >= imageList.length)
        {
            currentImage = 0;
        }

        img.src = imageList[currentImage];
    }
}

setInterval(changeCarousel, 3000);

document.getElementById("submitBtn").onclick = function()
{
    let message;

    if(showNo)
    {
        message = "NO";
        showNo = false;
    }
    else
    {
        message = "YES";
        showNo = true;
    }

    document.getElementById("displayArea").innerHTML =
        "<h1>" + message + "</h1>";

    setTimeout(function()
    {
        document.getElementById("displayArea").innerHTML =
        '<img id="carouselImage" class="carousel" src="' +
        imageList[currentImage] +
        '" alt="Sesame Street">';
    }, 1000);
};