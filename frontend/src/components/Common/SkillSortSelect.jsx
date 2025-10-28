import { useFormContext } from "react-hook-form";

export default function SkillSortSelect({name,label,small, withUseForm, ...props}){
    const divFormat = "mb-3 inline-block";
    const inputFormat = `bg-stone-200 ${small?'w-36 text-xs h-7':'w-48'} px-2 rounded-md border border-stone-900 focus:outline-violet-900`;
    let register
    const methods= useFormContext()
    if(methods &&  methods.register) register= methods.register
    
    const sortOptions = (
        <>
                <option value="-1">No selection</option>
                <option value="0">Education</option>
                <option value="1">Professional Experience</option>
                <option value= "2">Other skills</option>
        </>
    )
    const selectControl = register ?
    (
        <select id={name} {...register(name)} {...props} className={inputFormat}>
            {sortOptions}
        </select>
    ) :
    (
        <select id={name} name={name} {...props} className={inputFormat}>
              {sortOptions}
        </select>
    )

    return (
        <div className={divFormat}>
            <label htmlFor={name} className={`mx-1 w-12 text-sm`}>{label}</label>
            {selectControl}
        </div>
    )
}