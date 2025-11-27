async function getResponce() {
    let responce = await fetch("./shop.json")
    let content = await responce.text()
    console.log(content)
    content = JSON.parse(content)
    content = content.slice(0, 6)
    console.log(content)

    let key
    for (key in content) {
        console.log(content[key].id, content[key].title)
        console.log(content[key])
    }

    let node_for_insert = document.getElementById("node_for_insert")
     for (let key in content) {
        node_for_insert.innerHTML += `
        <li class="col-md-4 col-sm-6 mb-4"> 
            <div class="card h-100 border-0 shadow-sm" style="background-color: #FDF4E3;"> 
                <div class="card-img-container text-center p-3"> <!-- Контейнер для изображения -->
                    <img class="card-img-top img-fluid" 
                         src="${content[key].img}" 
                         alt="${content[key].title}"
                         style="max-height: 200px; width: auto; object-fit:"> <!-- Фиксированная высота -->
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${content[key].title}</h5> <!-- Цвет текста -->
                    <p class="card-text " style="color: #755C48;">Цена: <strong>${content[key].price} р.</strong></p>
                    
                    <div class="mt-auto"> <!-- Прижимаем к низу -->
                            <input type="number" 
                                   class="form-control" 
                                   name="amount" 
                                   value="0" 
                                   min="0"
                                   style="border-color: #755C48;">
        <input type="hidden" name= "vendor_code" value=${content[key].vendor_code}>
        
                `
    }


}
getResponce()
