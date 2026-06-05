const btns = document.querySelectorAll('button')

const menues =document.querySelectorAll('.food')



let search = document.getElementById('saerch')

btns.forEach(btn => {
    let category = btn.getAttribute('data-category')

    btn.addEventListener('click',() => {
        menues.forEach(menue => {
            let cat_food = menue.getAttribute('data-category')
            
            if( category === 'all' || category === cat_food){
                menue.style.display = 'block'
            }
            else{
                menue.style.display = 'none'
            }

        })

    })
})

search.addEventListener('keyup', () => {
    let val = search.value.toLowerCase();
    menues.forEach(men =>{
        let header2 = men.getElementsByTagName('h2')[0];
        if(header2.textContent.toLocaleLowerCase().includes(val)){
            men.style.display = 'block'
        }else{
            men.style.display = 'none'
        }
    })

})

