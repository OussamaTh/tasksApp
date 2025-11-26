import CompTask from "./CompTask";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";


function CompletedTasks({lastLength,completedTasks,onDelete}){

    return(
        <>
        <div className="tasksInProgress p-5 w-full ">
            <div className="tasksContainer rounded-2xl w-full max-lg:w-full p-5 max-md:p-3 bg-[var(--secondary--color)] h-auto min-h-[70vh] max-h-[80vh] flex flex-col">
                        <h1 className="text-2xl mb-4 p-3">Completed tasks <span className="text-[1rem]">{completedTasks.length > 0 ? `(${completedTasks.length})` : ""}</span></h1>


                        <div className="flex-1 overflow-y-auto overflow-x-hidden pr-2 custom-scrollbar space-y-4">
                <SortableContext items={completedTasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
                    {completedTasks.length === 0 ? (
                    <p className="text-gray-400 mt-8 text-center ">No Tasks</p>
                    ) : (
                    completedTasks.map((task,index) => (
                        <CompTask
                        key={`${task.id}-${index}`}
                        id={task.id}
                        title={task.title}
                        desc={task.desc}
                        categorie={task.cat}
                        theme={task.theme}
                        onDelete={onDelete}
                        />
                    ))
                    )}
                </SortableContext>
                </div>

            </div>
        </div>
        </>
    )
}
export default CompletedTasks;