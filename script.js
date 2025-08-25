const Datacal=()=>{
    let wgt=document.getElementById('weight').value
    let hgt=document.getElementById('height').value
     let result=document.getElementById('result')
    
    //hight  cm to meter
    
    // let val=result.innerHTML=wgt/(hgt**2)
    if (wgt && hgt) {
        let heightincm=hgt/100
        var val=result.innerHTML=wgt/(heightincm**2)

     }
     else{
        alert("YOU HAVE TO COMPLETE THE FORM")
    }
        if (result.innerHTML<18.5) {
            

            result.style.backgroundColor="yellow"
            result.innerHTML=`BMI:${val}  CATEGORY: UNDER WEIGHT` 
            
        }
        else if (result.innerHTML>=18.5 && result.innerHTML< 25) {
            result.style.backgroundColor="green"
            
            result.innerHTML=`BMI:${val}  CATEGORY: NORMAL` 
        }
        else if (result.innerHTML >= 25 && result.innerHTML < 30) {
            result.style.backgroundColor="orange"
           
             result.innerHTML=`BMI:${val}  CATEGORY: OVER WEIGHT` 
        }
        else if(result.innerHTML>30){
            result.style.backgroundColor="red"
            
             result.innerHTML=`BMI:${val}  CATEGORY: OBESE` 
        }
        
    }
    
    
