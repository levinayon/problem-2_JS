//Problem 18:Assignment life

const createLifeCounter = ()=>{
    let lives = 3;
    return ()=> {
        if(lives>0){
            lives --;
        }
        console.log(lives);
    }
}

const nayonLifeUpdate = createLifeCounter()
console.log("nayon lifeUpdate ->", nayonLifeUpdate());