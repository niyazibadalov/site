    let cartlist = document.getElementById('cartlist')
    let listcontainer = document.getElementById('listcontainer')
    let srchinput = document.getElementById('srchinput')
    let srccardlist = document.getElementById('srccardlist')
    let data = []
    fetch('https://69ca2491ba5984c44bf2a637.mockapi.io/produc')
    .then(res => res.json())
    .then(cart =>{
        cart.map( c => {
            cartlist.innerHTML += `<li onclick="filtrProduct('${c.category}')" class="bg-gray-700 px-4 py-1 rounded text-white"  >${c.name}</li>`
            })
        })

    fetch('https://69ca2491ba5984c44bf2a637.mockapi.io/produc')
    .then(res => res.json())
    .then(resData => {
        data = resData


        renderProduct(data)

    })
    function renderProduct(data) {
    listcontainer.innerHTML = data.map(item =>
        `<div onclick="deletmehsul('${item.id}')" class="border border-gray-700 p-3 rounded-lg">
                 <img src="${item.image}" class="w-full h-32 object-cover rounded">
                   <h4 class="mt-2 font-bold">${item.name}</h4>
                    <p class="text-green-400">${item.price} AZN</p>
               </div>`
    ).join('')
}
function filtrProduct(name) {
    const filterdata = (name === 'all') ? data : data.filter(f => f.category === name)
    renderProduct(filterdata)


}
srchinput.addEventListener('input', (e) => {
    axtarmehsul(e.target.value)
    e.target.value == '' ? srccardlist.style.display = 'none' : srccardlist.style.display = 'block'

})

function axtarmehsul(srchinput) {

    const keyword = srchinput.toLowerCase();
    const axtarilmismehsul = data.filter(item => item.name.toLowerCase().includes(keyword))

    renderProduct(axtarilmismehsul)
    SrcCardData(axtarilmismehsul)

}

function SrcCardData(data) {
    srccardlist.innerHTML = data.map(item =>

        `  <div onclick="srcGetDeatil(${item.id})" class="srchcards p-3 flex items-center justify-center gap-4 border m-2 rounded-xl">
                        <img src="${item.image}" class="w-[130px] object-cover"
                            alt="">
                        <div class="text">
                            <h5>${item.name}</h5>
                            <p>100$</p>
                        </div>
                    </div>`
    ).join('')

}
function srcGetDeatil(id) {
    window.location.href = `deatil.htm?id=${id}`

}