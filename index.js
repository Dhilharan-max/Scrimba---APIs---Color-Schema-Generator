// API call to get the list of schemes

const submitBtn = document.getElementById('submit-btn')
const colorsContainer = document.getElementById('colors-container')

function renderColors(colorArray){
    let htmlString = ""
    colorArray.forEach(color => {
        htmlString += `<div class="color-container">
            <div class="display-color" style="background-color:${color.hex.value}"></div>
            <p class="hex-value">${color.hex.value}</p>
        </div>`
    });
    colorsContainer.innerHTML = htmlString
}

colorsContainer.addEventListener('click', async function(e){
   const colorContainer = e.target.closest('.color-container')

   if(!colorContainer) return

   const hexValue = colorContainer.querySelector('.hex-value').textContent
   const hexElement = colorContainer.querySelector('.hex-value')

    try {
        await navigator.clipboard.writeText(hexValue)
        hexElement.textContent = 'Copied!'

        setTimeout(() => {
            hexElement.textContent = hexValue
        }, 1000)
    } catch (error) {
        console.error('Failed to copy:', error)
    }
})


submitBtn.addEventListener('click', function(){
    const hex = document.getElementById('color-selector').value
    const mode = document.getElementById('scheme-selector').value
    console.log(hex, mode)
    fetch(`https://www.thecolorapi.com/scheme?hex=${hex.slice(1)}&mode=${mode}&count=6`)
        .then(res => res.json())
        .then(data => renderColors(data.colors))
})