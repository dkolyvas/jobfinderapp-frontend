import { useForm, FormProvider, useFieldArray } from "react-hook-form"
import FormInput from "../../UI/FormInput"
import Button from "../../UI/Button"
import SkillSubform from "../Common/SkillSubform"
import { useLoaderData, useSubmit } from "react-router"
export default function ApplicantDetailsForm({method}){
    const loaderData = useLoaderData()
    let currentApplicant = undefined
    if(loaderData && loaderData.applicant) currentApplicant=loaderData.applicant
    const methods = useForm({values: currentApplicant})
    const {handleSubmit, register,control, errors} = methods
    const {fields: fieldsEd, append: appendEd, remove: removeEd}= useFieldArray({control, name: "education"})
    const {fields: fieldsEx, append: appendEx, remove: removeEx}= useFieldArray({control, name: "experience"})
    const {fields: fieldsOth, append: appendOth, remove: removeOth}= useFieldArray({control, name: "otherSkills"})
    const {fields : fieldsM, append: appendM, remove: removeM}= useFieldArray({control, name: "merits"})

    const submit = useSubmit()
    

    const skillTemplate ={
        skillCategoryId: "-1",
        skillSubcategoryId: "-1",
        skillLevelId: "-1",
        description: undefined,
    }
    const extendedSkillTemplate = {...skillTemplate,
         institution: undefined,
        dateFrom: undefined,
        dateTo: undefined}
    
    function onsubmit(data){
        
        
        let skills = [...data.education, ...data.experience, ...data.otherSkills]
        
        for(let skill of skills){
            delete skill.skillCategoryId
            if(skill.skillSubCategoryId == -1) delete skill.skillSubCategoryId
            if(skill.skillLevelId ==-1) delete skill.skillLevelId
            if(!skill.dateFrom) delete skill.dateFrom
            if(!skill.dateTo) delete skill.dateTo            
        }
        if(data.merits.length ===0) delete data.merits
        if(skills.length >0) data.skills = skills
        delete data.education
        delete data.experience
        delete data.otherSkills
        submit(data, { method, encType: "application/json" })
    }

    

    return (
        <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onsubmit)}>
                <h2>Your profile</h2>
                <div>
                    <FormInput {...register('firstname')} inline={true} small={true}
                    name="firstname" withUseForm={true} label="Given Name"/> 
                    
                    <FormInput {...register("lastname")} inline={true} small={true}
                    name="lastname" withUseForm={true} label="Surname"/>
                </div>
                <div>
                    <FormInput {...register('email')} inline={true} small={true} type='email'
                    name="email" withUseForm={true} label="Email"/>
                    <FormInput {...register("phone")} inline={true} small={true}
                    name="phone" withUseForm={true} label="Phone Number"/>
                </div>
                <div>
                    <FormInput {...register('address')} inline={true} small={true}
                    name="address" withUseForm={true} label="Address"/>
                </div>
                <div>
                    <h3>Your Education</h3>
                    <Button buttonType="standard" type="button"
                    onClick={()=>{appendEd(extendedSkillTemplate)}}>
                       Add Education Details </Button>
                    {fieldsEd.map((field, index)=>(
                        <SkillSubform key={field.id} index={index}
                        remove={removeEd} sort={0} mode="applicant-edit"/>
                    ))}
                </div>
                <div>
                    <h3>Your Professional Experience</h3>
                    <Button buttonType="standard" type="button"
                    onClick={()=>{appendEx(extendedSkillTemplate)}}>
                       Add Professional Experience Details </Button>
                    {fieldsEx.map((field, index)=>(
                        <SkillSubform key={field.id} index={index}
                        remove={removeEx} sort={1} mode="applicant-edit"/>
                    ))}
                </div>
                <div>
                    <h3>Your Other Qualifications</h3>
                    <Button buttonType="standard" type="button"
                    onClick={()=>{appendOth(skillTemplate)}}>
                       Add Other Qualifications </Button>
                    {fieldsOth.map((field, index)=>(
                        <SkillSubform key={field.id} index={index}
                        remove={removeOth} sort={2} mode="applicant-edit"/>
                    ))}
                </div>
                <div>
                    <h3>Your soft skills</h3>
                    <p>Tell us which traits of your personality would
                        be of advantage in your future job
                    </p>
                    <Button buttonType="standard" onClick={()=>{appendM({Name: undefined})}}
                        type="button">
                        Add Soft Skills
                    </Button>
                    {fieldsM.map((field, index)=>(
                        <div key={field.id}>
                             <FormInput inline={true} small={true} name={`merits.${index}.name`} label='Description'
                            {...register(`merits.${index}.name`)} withUseForm={true} />
                            <Button buttonType="min" type="button" onClick={()=>{removeM(index)}}>Delete</Button>
                        </div>
                    ))}
                </div>
                <Button buttonType="submit">Submit</Button>
            </form>
        </FormProvider>
    )
}