let div1=document.createElement("div");
div1.style.backgroundColor="yellow";
div1.style.height="200px";

let h1=document.createElement("h1");
h1.innerText="Form";

let nameLabel=document.createElement("label");
nameLabel.innerText="Name ";
let inputName=document.createElement("input");

let ageLabel=document.createElement("label");
ageLabel.innerText="Age ";
let inputAge=document.createElement("input");

let br=document.createElement("br");

let btn=document.createElement("button");
btn.innerText="ADD";
btn.addEventListener("click" , handleClick);

let table=document.createElement("table");
table.innerHTML="<th>Name</th> <th>Age</th> <th>Gender</th> <th>Subjects</th> <th>Class</th> "; 
table.border="1px";

div1.append(h1);
div1.append(nameLabel,inputName);
div1.append(ageLabel,inputAge);

div1.append(btn,br);
document.body.append(div1);
document.body.append(table);

let rdbLabel1=document.createElement("label");
rdbLabel1.innerText="Male";
let rdb1=document.createElement("input");
rdb1.type="radio";
rdb1.name="gender";
rdb1.value="male";

let rdbLabel2=document.createElement("label");
rdbLabel2.innerText="Female";
let rdb2=document.createElement("input");
rdb2.type="radio";
rdb2.name="gender";
rdb2.value="female";

div1.append(rdb1,rdbLabel1);
div1.append(rdb2,rdbLabel2,br);


let cbox1=document.createElement("input");
cbox1.type="checkbox";
cbox1.value="Js"
cbox1.name="cbox";
let cbox1Label=document.createElement("label");
cbox1Label.innerText="JavaScript"

let cbox2=document.createElement("input");
cbox2.type="checkbox";
cbox2.value="css"
cbox2.name="cbox";
let cbox2Label=document.createElement("label");
cbox2Label.innerText="CSS"

div1.append(cbox2,cbox2Label);
div1.append(cbox1,cbox1Label);


// let selectElement=document.createElement("select");
// // Create and append options
// const option1 = document.createElement('option');
// option1.value = 'value1';
// option1.textContent = 'Option 1';
// selectElement.appendChild(option1);

// const option2 = document.createElement('option');
// option2.value = 'value2';
// option2.textContent = 'Option 2';
// selectElement.appendChild(option2);

// const option3 = document.createElement('option');
// option3.value = 'value3';
// option3.textContent = 'Option 3';
// selectElement.appendChild(option3);

// div1.append(selectElement);



let select=document.createElement("select");
select.name="class";
//let option=document.createElement("option");
let option1=document.createElement("option");
option1.value="10";
//option1.name="class";
option1.innerText="10th class";

let option2=document.createElement("option");
option2.value="11";
//option2.name="class";
option2.innerText="11th class";

let option3=document.createElement("option");
option3.value="12";
//option3.name="class";
option3.innerText="12th class";

select.appendChild(option1);
select.appendChild(option2);
select.appendChild(option3);
div1.append(select);


function handleClick(){
   // event.preventDefault();
    let checkedItems=[];
    let selectedOption="";
    let studGender="";

    let radio=document.getElementsByName("gender");
    for(let i=0;i<radio.length;i++){
        if(radio[i].checked===true){
            studGender=radio[i].value;
        }
    }
   
    //let options=document.getElementsByName("class");
    selectedOption=select.value;
   // console.log(selectedOption);
    
    let checkbox=document.getElementsByName("cbox");
    for(let item of checkbox){
        if(item.checked===true){
            checkedItems.push(item.value);
        }
        
    }

    let studName=inputName.value;
    let studAge=inputAge.value;
    
    let newRow=table.insertRow();

    let cell1=newRow.insertCell();
    let cell2=newRow.insertCell();
    let cell3=newRow.insertCell();
    let cell4=newRow.insertCell();
    let cell5=newRow.insertCell();

    cell1.innerText=studName;
    cell2.innerText=studAge;
    cell3.innerText=studGender;
    cell4.innerText=checkedItems;
    cell5.innerText=selectedOption;
}