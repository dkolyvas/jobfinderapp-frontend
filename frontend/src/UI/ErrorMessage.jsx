export default function ErrorMessage({message, validationErrors}){
    let entries=[]
    if(validationErrors){
        entries = Object.entries(validationErrors)
    }
    return(
        (<div className="my-9 text-sm text-rose-900 text-center">
            {message && <p>{message}</p>}
            {validationErrors && entries.map((entry, index)=>(
                <p key={index}> <span>{entry[0]} :</span>{entry[1].map((item, j) =>(
                    <span key={j}>{item}, </span>
                ))
                }</p>
            ))}
        </div>)
    )
}