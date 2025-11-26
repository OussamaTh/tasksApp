import { useState } from "react";
import CustomInput from "./CustomInput";

function Input({ onValueChange, CloseButton, onSubmit, onClose, visibility, ...props }) {
  const taskCategories = [
  { name: "Work", emoji: "📄" },
  { name: "Personal", emoji: "🧍🏻" },
  { name: "Study", emoji: "📘" },
  { name: "Fitness", emoji: "🏋🏻‍♂️" },
  { name: "Health", emoji: "🩺" },
  { name: "Finance", emoji: "💰" },
  { name: "Shopping", emoji: "🛍️" },
  { name: "Travel", emoji: "✈️" },
  { name: "Design", emoji: "🎨" },
  { name: "Development", emoji: "💻" },
  { name: "Writing", emoji: "🖋️" },
  { name: "Marketing", emoji: "📢" },
  { name: "Household", emoji: "🏠" },
  { name: "Social", emoji: "🤝🏻" },
  { name: "Entertainment", emoji: "🎬" },
  { name: "Chores", emoji: "🧹" },
  { name: "Errands", emoji: "📦" },
  { name: "Meetings", emoji: "📅" },
  { name: "Learning", emoji: "📖" },
  { name: "Sports", emoji: "⚽️" },
  {name: "Other"}
];

  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    cat: "Work",
  });

  function handleChange(field, value) {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    onValueChange(field, value); 
  }

  function handleSubmit() {
    onSubmit();    
    if (onClose) {
      onClose();    
    }
    setFormData({
      title: "",
      desc: "",
      cat: "Work",
    });
  }

  return (
    <div {...props} className={`taskInput p-5 bg-[var(--secondary--color-2)] rounded-2xl ${visibility}`}>
      <div className="text-end">{CloseButton}</div>
      <h1 className="text-center text-2xl">Add Task</h1>

      <CustomInput
        value={formData.title}
        onChange={(e) => handleChange("title", e.target.value)}
        type="text"
        label={"Title"}
      />

      <CustomInput
        WrapperName="textarea"
        value={formData.desc}
        rows="3"
        style={{ resize: "none" }}
        onChange={(e) => handleChange("desc", e.target.value)}
        type="text"
        label={"Description"}
      />

      <CustomInput
        value={formData.cat}
        onChange={(e) => handleChange("cat", e.target.value)}
        WrapperName="select"
        additionalStyling={"custom-scrollbar p-5"}
        children={
          <>
           <option value="" disabled>
            -- Select Category --
          </option>
            {taskCategories.map((taskCategorie,index) =>(
              <option key={index} value={taskCategorie.name}>{taskCategorie.name} {taskCategorie.emoji}</option>
            ))}
          </>
        }
        label={"Categorie"}
      />

      <button onClick={handleSubmit} className="addBtn my-3">
        Add
      </button>
    </div>
  );
}

export default Input;
