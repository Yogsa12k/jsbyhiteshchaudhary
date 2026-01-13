const formm = document.querySelector('form');
let bmi;

formm.addEventListener('submit' , function (e){    
    e.preventDefault();

    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const res = document.querySelector('#result');
 
    if(height === "" || height < 0 || isNaN(height)){
        res.innerHTML ='enter a valid height';
    }
    else if(weight == "" || weight < 0 || isNaN(weight)){
        res.innerHTML = "enter a valid weight";
    }
    else {
        bmi = (weight / ((height*height) / 10000)).toFixed(2)
        res.innerHTML = `${bmi}`
    }


    if(bmi < 18.6 && bmi > 0){
        const first = document.createTextNode(" Oops You are under weight")
        res.append(first);
    }
    else if(bmi >18.6 && bmi <=24.9){
        const second = document.createTextNode(" Chill You are at healthy weight")
        res.append(second);
    }
    else{
        const third = document.createTextNode(" Oops You are over weight");
        res.append(third);
    }

        

});

