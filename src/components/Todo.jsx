import Task from "./Task";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import AddBtnFMD from "./AddBtnFMD";
import { useState } from "react";
import Input from "./Input";


function Todo({ animatingTaskId, onValueChange, onSubmit, tasks, onCheck }) {
  const [add, setAdd] = useState();
 
  function handleInputContainer() {
    setAdd(true);
  }

  return (
    <div className="tasksInProgress p-5 w-full transition-all ease duration-200 ">
      <div className="tasksContainer rounded-2xl w-full max-lg:w-full p-5 max-md:p-3 bg-[var(--secondary--color)] h-auto min-h-[70vh] max-h-[75vh] flex flex-col">
        <h1 className="text-2xl mb-4 p-3">All tasks <span className="text-[1rem]">{tasks.length > 0 ? `(${tasks.length})` : ""}</span></h1>

        <div className="flex-1 overflow-y-auto overflow-x-hidden pr-2 custom-scrollbar space-y-4">
      <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
            {tasks.length === 0 ? (
              <p className="text-gray-400 mt-8 text-center">No Tasks</p>
            ) : (
              tasks.map((task,index) => (
                <Task
                  key={task.id}
                  id={task.id}
                  title={task.title}
                  desc={task.desc}
                  categorie={task.cat}
                  theme={task.theme}
                  onCheck={onCheck}
                  className={`task-item ${task.id === animatingTaskId ? "animatedDelete" : ""}`}
                />
              ))
            )}
          </SortableContext>
        </div>

        <AddBtnFMD onSelect={handleInputContainer} />

        {add && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <div className="w-[90%] max-w-md p-6 rounded-xl">
              <Input
                onValueChange={onValueChange}
                onSubmit={onSubmit}
                onClose={() => setAdd(false)}
                CloseButton={
                  <button
                    onClick={() => setAdd(false)}
                    className="cursor-pointer transition-all duration-200 ease hover:rotate-90"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18 18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                }
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Todo;
