
      

function validation() {
  //get input values
           
      let x = document.forms["login"]["day"].value;
      let y = document.forms["login"]["month"].value;
      let z = document.forms["login"]["years"].value;

      let alt = document.getElementsByClassName("alt");
      let ab = document.getElementsByClassName("input");
      let errors = document.getElementsByClassName("error");
      
      // Reset all error messages
      
      for (let i = 0; i < errors.length; i++) {
        errors[i].innerHTML = "";
         alt[i].style.color = "";
          ab[i].style.borderColor ="";
      }


      //CHeck if all empty
       if (x === "" && y === "" && z ==="") {
        for (let i = 0; i < 3; i++) {
          const text = document.createTextNode("Please fill out this field");
          const title = document.createElement("h4");
          title.appendChild(text);
          title.style.color = "red";
          errors[i].appendChild(title);
          alt[i].style.color = "red";
          ab[i].style.borderColor = "red";

        }
        return false;
      }
        // individual empty checks
        if(x === ""){
           const text = document.createTextNode("Please fill out this field");
          const title = document.createElement("h4");
          title.appendChild(text);
          title.style.color = "red";
          errors[0].appendChild(title);
          alt[0].style.color = "red";
           ab[0].style.borderColor = "red";

          return false;

      }
      
      if(y === ""){
           const text = document.createTextNode("Please fill out this field");
          const title = document.createElement("h4");
          title.appendChild(text);
          title.style.color = "red";
          errors[1].appendChild(title);
          alt[1].style.color = "red";
           ab[1].style.borderColor = "red";
          return false;
      }
      
      if(z === ""){
           const text = document.createTextNode("Please fill out this field");
          const title = document.createElement("h4");
          title.appendChild(text);
          title.style.color = "red";
          errors[2].appendChild(title);
          alt[2].style.color = "red";
           ab[2].style.borderColor = "red";
          return false;
        }
        const today = new Date();
        if(y < 1 || y > 12 ){
          errors[1].innerHTML = "<h4 style ='color:red'>Invalid month</h4>";
           alt[1].style.color = "red";
           ab[1].style.borderColor = "red";
          
          return false;
        }
    if(x < 1 || x > 31 ){
          errors[0].innerHTML = "<h4 style ='color:red'>Invalid day</h4>";
           alt[0].style.color = "red";
           ab[0].style.borderColor = "red";
           return false;
           
        }
        if(z > today.getFullYear()){
          errors[2].innerHTML = "<h4 style ='color:red'>Invalid year</h4>";
           alt[2].style.color = "red";
           ab[2].style.borderColor = "red";
           return false;


        }
    
// if all good
  
  return true;


}

function date(){
 let x = document.getElementsByClassName('input');
 
 
  
      let d = new Date();

     let year =  d.getFullYear() - x[2].value;
     let month = d.getMonth()+1 - x[1].value;
     let Day =  d.getDay() - x[0].value;

     // Adjust for negative months/days
  if (Day < 0) {
    month--;
    Day += 30; // approximate
  }
  if (month < 0) {
    year--;
    month += 12;
  }



         document.getElementById('years1').innerHTML = year;
         document.getElementById('month1').innerHTML = month;
      document.getElementById('day1').innerHTML = Day; 
    
}


