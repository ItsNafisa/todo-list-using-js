let addBtn=document.querySelector('.add-btn');
let input=document.querySelector('.inputField');
let dataArray=[];
let taskList=document.querySelector('.task-list');
 
//check if there tasks in localstorage
if(window.localStorage.getItem('tasks')){
    dataArray=JSON.parse(window.localStorage.getItem('tasks'));
    console.log('=============')
    console.log(dataArray)
}

//trigger get data from local stoage
getDataToLocalstorage();



addBtn.onclick=function(){
    if(input.value==""){
alert('no data');
    }else{
addData(input.value);
input.value="";
    }
}

//add
function addData(data){
let obj={
    id:Date.now(),
    data:data,
    done:false
}
dataArray.push(obj);
console.log(dataArray);
//build html
addTaskToPage(dataArray)
//add task to localstorage
addDataToLocalstorage(dataArray);
console.log('jjjjjjjjj');
}

//add task to page
function addTaskToPage(dataArray){
    //empty all task list
    taskList.innerHTML="";

    //start fetching data from array to the page
    for(let i=0;i<dataArray.length;i++){
let li=document.createElement('li');
//add id to each li
li.setAttribute('id',dataArray[i].id);
li.setAttribute('done',dataArray[i].done);
     let div=document.createElement('div');
      let divAction=document.createElement('div');
      let h3=document.createElement('h3');
let deleteIcon = document.createElement('i');
 deleteIcon.className = 'fa-solid fa-x';
deleteIcon.classList.add('deleteBtn');
deleteIcon.setAttribute('id',dataArray[i].id);
let editIcon = document.createElement('i');
 editIcon.className = 'fa-regular fa-pen-to-square';
editIcon.classList.add('editBtn');
editIcon.setAttribute('id',dataArray[i].id);
editIcon.setAttribute('val',dataArray[i].data);
div.classList.add('circle');
divAction.classList.add('action');
 let checkIcon = document.createElement('i');
 checkIcon.className = 'fa-solid fa-check';
checkIcon.classList.add('checkkk');

 if(dataArray[i].done== true){
checkIcon.style.display='block';
    div.append(checkIcon);
   
 }else{
checkIcon.style.display='none';
    div.append(checkIcon)
 }
li.append(div);
h3.append(dataArray[i].data);
li.append(h3);
divAction.append(editIcon)
divAction.append(deleteIcon)
li.append(divAction);
taskList.append(li)

    }
}

//add task to localstorage
function addDataToLocalstorage(dataArray){
window.localStorage.setItem('tasks',JSON.stringify(dataArray));
}

//get tasks from localstorage
function getDataToLocalstorage(){
let data=window.localStorage.getItem('tasks');
if(data){
    let tasks=JSON.parse(data);
    addTaskToPage(tasks)
}
}


taskList.addEventListener('click', (e) => {
    
    //delete
       if(e.target.classList.contains('deleteBtn')){
//delete task from array and rebuild the page
dataArray=dataArray.filter((task)=>task.id != e.target.id);
addTaskToPage(dataArray);
//refresh local storage
addDataToLocalstorage(dataArray);
       }

       //check and uncheck
       if(e.target.classList.contains('circle')){
        let t=e.target.parentElement;
        let done=t.getAttribute('done');
        let id=t.getAttribute('id');
        // change done value to true or false
        dataArray.forEach((task) => {
            if (task.id == id) {
                task.done = !task.done; 
            }
        });

        // build UI based on new changes
        addTaskToPage(dataArray);
        addDataToLocalstorage(dataArray);
       }



       //update
          if(e.target.classList.contains('editBtn')){
let ele=e.target;
let id=ele.id;
let data=ele.getAttribute('val');
buildEditForm(id,data);

          }
        });


function buildEditForm(id,oldValue){
    // console.log(oldValue)
  let container=document.querySelector('.container');
    let content=document.querySelector('.content');
         content.classList.add('active');
       let editCard=document.createElement('div');
       editCard.classList.add('editCard');
        let data=document.createElement('h3');
data.textContent='Edit Task';
       let input=document.createElement('input');
       input.value=oldValue;
         let br=document.createElement('br');
       let cancelBtn=document.createElement('button');
 let updateBtn=document.createElement('button');
 cancelBtn.classList.add('cancel');
 updateBtn.classList.add('update');
 cancelBtn.textContent='Cancel';
  updateBtn.textContent='Update';
       editCard.append(data);
       editCard.append(input);
         editCard.append(br);
        editCard.append(updateBtn);
         editCard.append(cancelBtn);
container.append(editCard);

// cancel editing
cancelBtn.addEventListener('click', () => {
            editCard.remove(); 
           // remove overlay
            content.classList.remove('active');
        });

        //update
         updateBtn.addEventListener('click', () => {
          let newvalue=input.value;
          if(newvalue==""){
 editCard.remove(); 
           // remove overlay
            content.classList.remove('active');
        
          }else{
   dataArray.forEach((task) => {
            if (task.id == id) {
                task.data =newvalue; 
            }
        });

         // build UI based on new changes
        addTaskToPage(dataArray);
        addDataToLocalstorage(dataArray);


            editCard.remove(); 
           // remove overlay
            content.classList.remove('active');
          }
        
        });
}
       
