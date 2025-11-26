import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function Task({ id, title, desc, categorie, theme, onCheck, ...props }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };


  return (
    <>
      <div
            {...props}
            style={style}
            ref={setNodeRef}
            key={id}
            className={`task-transition bg-[var(--secondary--color-2)] text-gray-300 my-4 p-4 rounded-[1rem] flex items-center gap-4 max-md:p-3 ${props.className || ""}`}
            >
        <label className="custom-checkbox">
          <input type="checkbox" value={id} onChange={onCheck} />
        </label>
        <div className="taskContent w-full">
          <div className="flex justify-between items-center">
            <h1 className="font-extrabold">{title}</h1>
            <div
              className="cursor-grab"
              style={{ touchAction: "none" }}
              {...attributes}
              {...listeners}
            >
              <div className="grabIcon flex flex-col-reverse gap-0.5">
                <div className="row flex gap-[2px]">
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                </div>
                <div className="row flex gap-[2px]">
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                </div>
                <div className="row flex gap-[2px]">
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                </div>
                <div className="row flex gap-[2px]">
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                  <div className="circle bg-[var(--grib--dots-color)] w-[4px] h-[4px] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-wrap max-sm:text-[0.9rem]">{desc}</p>
          <div
            className="w-[auto] capitalize font-[600] text-[0.8rem] text-center p-1 px-3 rounded-2xl float-end my-2"
            style={{ backgroundColor: theme.bg, color: theme.color }}
          >
            <p>{categorie}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Task;
