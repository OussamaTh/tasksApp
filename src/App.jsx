import { useState,useRef } from "react";
import SideBar from "./components/SideBar";
import Todo from "./components/Todo";
import NavButton from "./components/NavButton";
import CompletedTasks from "./components/CompletedTasks";
import PopUp from "./components/PopUp";
import { closestCorners, DndContext } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import {
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { motion,useScroll,useTransform } from "framer-motion";

function App() {

  const {scrollYProgress} = useScroll()
  let radius = useTransform(scrollYProgress,[0,1],["0px","20px"])
  let scale = useTransform(scrollYProgress,[0,1],[1,0.8])


  const [tasks, setTasks] = useState([
   {id:1,title: "Default Task" ,desc: "I'm just a default task, u can delete me", cat: "Devlopment", theme: handleRandomTheme()} 
  ]);
  
  const [newTask, setNewTask] = useState({
    title: "",
    desc: "",
    cat: "Work",
    theme: "",
  });
  
  const [selectedTab, setSelectTab] = useState("allTasks");
  const [delPopUp, setDelPopUp] = useState(false);
  const [popUp, setPopUp] = useState(false);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [animatingTaskId, setAnimatingTaskId] = useState(null);
  



  function handleTabClick(tabId) {
    setSelectTab(tabId);
  }

  function getTaskPos(id) {
    return tasks.findIndex((task) => task.id === id);
  }

  function getTaskPosComp(id) {
    return completedTasks.findIndex((task) => task.id === id);
  }

  function handleDragEndTodo(event) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setTasks((tasks) => {
      const originalPos = getTaskPos(active.id);
      const newPos = getTaskPos(over.id);
      return arrayMove(tasks, originalPos, newPos);
    });
  }

  function handleDragEndComp(event) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setCompletedTasks((tasks) => {
      const originalPos = getTaskPosComp(active.id);
      const newPos = getTaskPosComp(over.id);
      return arrayMove(tasks, originalPos, newPos);
    });
  }

  function handleInputValue(identifier, value) {
    setNewTask((prev) => ({
      ...prev,
      [identifier]: value,
    }));
  }

  function handleRandomTheme() {
    let catThemes = [
      { color: "#bfb368", bg: "#392f2a" },
      { color: "#b9f0fb", bg: "#1f384f" },
      { color: "#f4f2f0", bg: "#3b1c21" },
      { color: "#8eddc2", bg: "#123d2f" },
      { color: "#fcf7fd", bg: "#311e4d" },
    ];
    let randomIndex = Math.floor(Math.random() * catThemes.length);
    return catThemes[randomIndex];
  }



const prevId = useRef(1);

function handleAddTask() {
  prevId.current++; 

  setTasks((prevTasks) => [
    ...prevTasks,
    {
      id: prevId.current,
      title: newTask.title,
      desc: newTask.desc,
      cat: newTask.cat,
      theme: handleRandomTheme(),
    },
  ]);

  setNewTask({ title: "", desc: "", cat: "Work", theme: "" });
  setPopUp(true);

  setTimeout(() => {
    setPopUp(false);
  }, 3000);
}


  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleCompletedTasks(taskId) {
    setAnimatingTaskId(Number(taskId));

    setTimeout(() => {
      const task = tasks.find((t) => t.id === Number(taskId));
      setCompletedTasks((prev) => [...prev, task]);
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
      setAnimatingTaskId(null); 
    }, 600);
  }

  function handleDeleteTask(id) {
    const task = completedTasks.find((t) => t.id === Number(id));
    setCompletedTasks((prev) => prev.filter((t) => t.id !== task.id));

    setDelPopUp(true)
    setTimeout(() => {
      setDelPopUp(false);
    }, 3000);
  }

  

  return (
    <>
      <section className="h-screen relative bg-[var(--primary--color)] text-white">
        <div className="flex h-screen">
          <SideBar onValueChange={handleInputValue} onSubmit={handleAddTask} />

          <div className="h-full w-full py-2">
            <div className="h-auto min-h-[80vh] p-1 py-3 w-full min-w-[50%]">
              <div className="navBtns mb-4">
                <menu>
                  <NavButton
                    onClick={() => handleTabClick("allTasks")}
                    isSelected={selectedTab === "allTasks"}
                  >
                    All Tasks
                  </NavButton>
                  <NavButton
                    onClick={() => handleTabClick("completedTaskss")}
                    isSelected={selectedTab === "completedTaskss"}
                  >
                    Completed Tasks
                  </NavButton>
                </menu>
              </div>

              {selectedTab === "allTasks" ? (
                <DndContext
                  onDragEnd={handleDragEndTodo}
                  sensors={sensors}
                  collisionDetection={closestCorners}
                >
                  <Todo
                    animatingTaskId={animatingTaskId}
                    onCheck={(e) => handleCompletedTasks(e.target.value)}
                    onValueChange={handleInputValue}
                    onSubmit={handleAddTask}
                    tasks={tasks}
                  />
                </DndContext>
              ) : (
                <DndContext
                  onDragEnd={handleDragEndComp}
                  sensors={sensors}
                  collisionDetection={closestCorners}
                >
                  <CompletedTasks
                    onDelete={handleDeleteTask}
                    completedTasks={completedTasks}
                  />
                </DndContext>
              )}
            </div>
          </div>
        </div>

        {popUp && (
      
            <PopUp additionalStyling="animatedPopUp z-50">
              Task Was Added <br />
              Successfully
            </PopUp>
          
        )}
        {delPopUp && (
         
            <PopUp additionalStyling="animatedPopUp z-50">
              Task Was Deleted <br />
              Successfully
            </PopUp>

        )}
      </section>
      <footer className="bg-[var(--primary--color)] text-center  h-auto text-white">
          <motion.div style={{borderRadius: radius,scale}} className="creator p-10 bg-[var(--secondary--color)]">
             <h1 className="font-[600] text-[2rem]">Tasks App</h1>
            <p>Created In 2025 By Oussama Touhami</p>
          </motion.div>
      </footer>
    </>
  );
}

export default App;
