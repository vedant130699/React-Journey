export default function TabButton({children, onSelect}){
    function handleClick(){
        console.log("hellow world --- select");
        
        
    }
    return (<li><button onClick={onSelect}>{children}</button></li>);
}

