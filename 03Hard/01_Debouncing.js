
let counter = 0;
const getData = () => {
    // calls an API and get Data

    console.log("Fetching Data....", counter++);
}

const doSomeMagic = function (fn, d) {
    let timer;
    return function (){

        let context = this,
        args = arguments;

        clearInterval(timer);

      timer =   setTimeout (() =>{
            getData.apply(context, arguments);
        }, d);
    }
}
const betterFunction = doSomeMagic(getData, 300);