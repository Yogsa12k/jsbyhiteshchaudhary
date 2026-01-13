const bdy = document.querySelector('body');
const button = document.querySelectorAll('.button')


button.forEach( (val) => {
    // console.log(val);

    val.addEventListener('click' , (e) =>{
    // console.log(e.target.id)

    // if(e.target.id === 'grey')
    // {
    //     bdy.style.backgroundColor = "grey";
    // }
    // else if(e.target.id === "white"){
    //     bdy.style.backgroundColor = "white";
    // }
    // else if( e.target.id === 'blue'){
    //     bdy.style.backgroundColor = "blue";
    // }
    // else if(e.target.id === 'yellow'){
    //     bdy.style.backgroundColor = e.target.id;
    // }

    switch (e.target.id){
        case 'grey' : bdy.style.backgroundColor = e.target.id;
        break;
        case 'white': bdy.style.backgroundColor = e.target.id;
        break;
        case 'blue' : bdy.style.backgroundColor = e.target.id;
        break;
        case 'yellow' : bdy.style.backgroundColor = e.target.id;
    }
    })
})
