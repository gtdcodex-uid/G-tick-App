let tasks= JSON.parse(localStorage.getItem("tasks")) || [{ id: 1, title: "code css", notes: "", done: false, list: "Inbox", dueDate: "2026-11-23" },
            { id: 2, title: "code git", notes: "", done: false, list: "Inbox", dueDate: "2026-11-23" },
            { id: 3, title: "code js", notes: "", done: true, list: "Inbox", dueDate: "2026-11-22" },
];
let selectedId = null;
let currentView= "today"
const darkModeBtn = document.querySelector('#darkmodeBtn');
const savedTheme = localStorage.getItem('theme');
if(savedTheme){
  document.documentElement.dataset.theme = savedTheme
}
const todoListToday = document.querySelector('.todo-list-today')
const todoInput = document.querySelector('.todo-input')
const sideBar = document.querySelector('.side-bar')
const todoListSection = document.querySelector('.todo-list-section')
const menu = document.querySelector('.menu')
const detailEmpty = document.querySelector('#detail-empty');
const detailContent = document.querySelector('#detail-content');
const detailTitle = document.querySelector('#detail-title');
const detailNotes = document.querySelector('#detail-notes');
const list = document.querySelector('.todo-list-items');
const input = document.querySelector('#task-input');
const todayTask = document.querySelector('.side-bar-today');
const  myInbox = document.querySelector('.side-bar-inbox');
const dateInput = document.querySelector('.task-date');
dateInput.value = getToday();
const avatar = document.querySelector('#avatar');
const user = JSON.parse(localStorage.getItem("user"));

if (user && user.name) {
  avatar.textContent = user.name.charAt(0).toUpperCase();
}



todayTask.addEventListener("click",(e)=>{
  currentView = e.currentTarget.dataset.view
   document.body.classList.remove('drawer-open')
  render()
})
myInbox.addEventListener("click",(e)=>{
    currentView = e.currentTarget.dataset.view;
     document.body.classList.remove('drawer-open')
    render(); 
})
 function save(){
   localStorage.setItem("tasks",JSON.stringify(tasks))
 }


 function createTaskRow(task) {
  const li = document.createElement("li");
  li.dataset.id = task.id;

  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  checkBox.checked = task.done;

  const title = document.createElement("span");
  title.textContent = task.title;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("delete");

  li.appendChild(checkBox);
  li.appendChild(title);
  li.appendChild(deleteBtn);
  li.classList.add('myList')

  if (task.done) li.classList.add("done");
  if (task.id === selectedId) li.classList.add("selected");

  return li;
}
function render(){
  list.innerHTML = '';
  document.querySelector("h1").textContent =
  currentView === "today" ? "Today" : "Inbox";
  todayTask.classList.toggle("active", currentView === "today");
myInbox.classList.toggle("active", currentView === "inbox");
const todayCount = tasks.filter((task) => task.dueDate === getToday() && !task.done).length;
const inboxCount = tasks.filter((task) => task.list === "Inbox" && !task.done).length;
     document.querySelector("#today-count").textContent = todayCount;
document.querySelector("#inbox-count").textContent = inboxCount;
  let visibleTasks = tasks
         if (currentView === "today") {
  visibleTasks = tasks.filter((task) => task.dueDate === getToday());
     } else if (currentView === "inbox") {
  visibleTasks = tasks.filter((task) => task.list === "Inbox");
     };
  const activeTasks = visibleTasks.filter((task) => !task.done);
const completedTasks = visibleTasks.filter((task) => task.done);

activeTasks.forEach((task) => {
  list.appendChild(createTaskRow(task));
});

if (completedTasks.length > 0) {
  const heading = document.createElement("li");
  heading.classList.add("completed-heading");
  heading.textContent = `Completed ${completedTasks.length}`     
  list.appendChild(heading);

  completedTasks.forEach((task) => {
    list.appendChild(createTaskRow(task));
  });
}
  const selectedTask = tasks.find((task)=> task.id === selectedId);
  document.body.classList.toggle('detail-open', Boolean(selectedTask));
  if(selectedTask){
    detailEmpty.style.display ="none";
    detailContent.style.display ="block";
    detailTitle.value = selectedTask.title;
    detailNotes.value = selectedTask.notes
  }else{
    detailEmpty.style.display = "block"
    detailContent.style.display = "none"
  }
}
detailTitle.addEventListener("input", () => {
  tasks = tasks.map((task) => {
    if (task.id === selectedId) {
      return { ...task, title:detailTitle.value}; 
    } else {
      return task;
    }
  });
  save();
  render()
  
});


list.addEventListener("click",(e)=>{

 const li = e.target.closest("li");
if (!li || !li.dataset.id) return;
   const id =Number(li.dataset.id)
        if(e.target.type === "checkbox"){
    tasks =  tasks.map((task)=>{
    if(task.id === id){
      return {...task, done:!task.done}
    }else{
      return task
    }
   })
   
  }


  if(e.target.classList.contains('delete')){
    tasks = tasks.filter((task)=>{
         if(task.id === id){
        return false
      }else{
        return true
       } 
    })
    if(selectedId === id){
       selectedId = null
      }
  
  }
  if(!e.target.classList.contains('delete') && e.target.type !== "checkbox"){
  selectedId = id
  } 
  
 save()
render()
})


function getToday(){
  return new Date().toLocaleDateString("en-CA")
 }

 detailNotes.addEventListener("input",(e)=>{
 
   tasks = tasks.map((task)=>{
      if(task.id === selectedId){
      return {...task, notes: detailNotes.value}
      }else{
        return task
      }
    })
  
  save();
 })
  input.addEventListener("keydown",(e)=>{
     if(e.key === 'Enter'){
      let text=input.value.trim()

       if(text === ""){
        return
       }
       const newTask={
        id:Date.now(),
        title: text,                     
        notes: "",
        done: false,
        list: "Inbox",
        dueDate: dateInput.value || getToday()
       }
       tasks.unshift(newTask);
       input.value=""
       dateInput.value = getToday();
       save()
       render()
     }
     
  })
const isMobile = () => window.matchMedia('(max-width: 1034px)').matches;

menu.addEventListener('click', () => {
  if (isMobile()) {
    document.body.classList.toggle('drawer-open');
    return;
  }
  todoListSection.classList.toggle('increase-width');
  todoListToday.classList.toggle('increase-width-2');
  sideBar.classList.toggle('disappear');
  todoInput.classList.toggle('increase-width-2');
  list.classList.toggle('increase-width-2');
});


document.body.addEventListener('click', (e) => {
  if (e.target === document.body) document.body.classList.remove('drawer-open');
});
     darkModeBtn.addEventListener('click',()=>{
       const next = document.documentElement.dataset.theme === 'dark'? 'light' : 'dark';
       document.documentElement.dataset.theme = next
       localStorage.setItem('theme', next)
     })
   document.querySelector('#detail-back').addEventListener('click', () => {
  selectedId = null;
  render();
});
     
render()


