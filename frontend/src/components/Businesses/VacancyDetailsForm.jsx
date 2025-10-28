import { useForm, FormProvider, useFieldArray } from "react-hook-form"
import FormInput from "../../UI/FormInput"
import Button from "../../UI/Button"
import SkillSubform from "../Common/SkillSubform"
import { useLoaderData, useSubmit } from "react-router"
import CategorySelect from "../Common/CategorySelect"
import { useState } from "react"
import SubcategorySelect from "../Common/SubcategorySelect"
import RegionSelect from "../Common/RegionSelect"
import FormTextarea from "../../UI/FormTextArea"

export default function VacancyDetailsForm({method}){
    const loaderData = useLoaderData()
    let currentVacancy = undefined
    if(loaderData && loaderData.vacancy) currentVacancy = loaderData.vacancy
    const methods = useForm({values: currentVacancy})
    const {handleSubmit, register, control, errors, watch} = methods
    const {fields: fieldsSk, append: appendSk, remove: removeSk} = useFieldArray({control, name: "skills"})
    const {fields: fieldsM, append: appendM, remove: removeM} = useFieldArray({control, name: "merits"})
    const [error, setError] = useState()
    const submit = useSubmit()
    const selectedCategory = watch(`skillCategoryId`)

    const skillTemplate = {
        skillSort: "-1",
        skillCategoryId: "-1",
        skillSubcategoryId: "-1",
        skillLevelId: "-1",
        description: undefined,
        duration: undefined,
        required: false

       } 

        function onsubmit(data){
            for(let skill of data.skills){
                if(skill.skillCategoryId == -1) delete skill.skillCategoryId
                if(skill.skillSubcategoryId == -1) delete skill.skillSubcategoryId
                if(skill.skillLevelId == -1) delete skill.skillLevelId
                if(!skill.duration) delete skill.duration
            }
            if(currentVacancy) data.id = currentVacancy.id
            if(data.skills.length === 0) delete data.skills
            if(data.merits.length === 0 ) delete <data value="" className="merits"></data>
            submit(data, {method, encType:"application/json"})
        }

        return (
            <FormProvider {...methods}>
                <form onSubmit = {handleSubmit(onsubmit)}>
                    <h2>Vacancy details</h2>
                    <div>
                        <FormInput  inline={true} 
                        name="title" withUseForm={true} label= "Title"/>
                    </div>
                    <div>
                        <CategorySelect label="Job category" name="skillCategoryId" sort="1"  setError={setError} />
                        <SubcategorySelect label = "Job specification" name="skillSubcategoryId" 
                        selectedCategory={selectedCategory} setError={setError}/>
                    </div>
                    <div>
                        <RegionSelect label="Region" name="regionId"/>
                        <FormInput inline={true} name="address" withUseForm={true}
                        expanded={true} label="Address"/>
                    </div>
                    <div>
                        <FormTextarea name="description" label="Description" inline={true}
                        expanded={true} withUseForm={true}/>
                    </div>
                    <div>
                        <h3>Desired skills</h3>
                        <Button buttonType = "standard" type="button" onClick={()=>{appendSk(skillTemplate)}}>
                            Add Skill
                        </Button>
                        {fieldsSk.map((item, index)=>(
                            <SkillSubform key={`sk${item.id}`} index={index}
                            remove={removeSk} mode="vacancy-edit"/> 
                        ))}
                    </div>
                    <div>
                        <h3>Desired soft skills</h3>
                        <Button buttonType="standard" type="button" onClick={()=>{appendM({name: ""})}}>
                            Add soft skill
                        </Button>
                        {fieldsM.map((item, index)=>(
                            <div key={`m${item.id}`}>
                                <FormInput inline={true} expanded={true} withUseForm={true}
                                name={`merits.${index}.name`}/>
                                <Button buttonType="min" onClick={()=>{removeM(index)}} type="button">Delete</Button>
                            </div>
                        ))}
                    </div>
                    <Button buttonType="submit">Submit</Button>
                </form>
            </FormProvider>
        )
}
