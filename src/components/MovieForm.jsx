import { useState } from "react";
import SelectInput from "./SelectInput";
import TextInput from "./TextInput";

const CATEGORIES=["Action","Comedy","Drama"];

export default function MovieForm({onAddMovie}){
    const[title,setTitle]=useState("");
    const[category,setCategory]=useState("Action");
    const [error,setError] = useState("");

    function submit(){
        setError("");

        const cleanTitle=title.trim();
        
        

        if(!cleanTitle){
            return setError("Title is required");
        }
        
onAddMovie({title:cleanTitle,genre:category});
    

    setTitle("");
    
    setCategory("Action");
}
    return(
        <div>
        <div className="row">
            <TextInput
            label={"Title"}
            value={title}
            onChange={setTitle}
            placeholder={"e.g"}
            ></TextInput>
            <SelectInput
            label={"Category"}
            value={category}
            onChange={setCategory}
            options={CATEGORIES}
           
            ></SelectInput>

        </div>
        {error ? <p className="error">{error}</p> : null}
            <button className="btn primary" onClick={submit}>Add</button>
        </div>
    )

}