export default function Button({buttonType, children, ...props}){
    let classStyle;
    let cssStyle = {backgroundColor: "rgb(76, 29, 149)"}

    if(buttonType==="min" ||buttonType==="min-cancel") classStyle = "inline-block justify-center px-2text-xs m-3 text-stone-200 h-7 outline-none"
   // if(buttonType==="min-cancel") cssStyle = {backgroundColor: "rgb(136, 19, 55)"}
    if(buttonType ==="standard" || buttonType === "cancel" || buttonType === "standard-grey") classStyle = "px-2 text-stone-200 h-8 m-2 justify-center rounded-md border-stone-200"
    if(buttonType === "cancel" || buttonType === "min-cancel") {
        cssStyle = {backgroundColor: "rgb(136, 19, 55)"}
    }
    if(buttonType === 'submit' || buttonType === "standard-grey"){
        cssStyle = {backgroundColor: "rgb(28, 25, 23)"}
    }
    if(buttonType === "submit"){
        classStyle = "px-2 align-middle text-stone-200 h-16 text-lg rounded-md border-stone-200";
    }
    return (<button style={cssStyle} className={classStyle} {...props}><span>{children}</span></button>)
}