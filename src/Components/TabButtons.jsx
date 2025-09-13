export default function TabButton({children, onSelect, isSelected}){
    function handleClick(selectedButton){
        //selected button => 'components', 'hsx', 'props,'state'
        console.log("hellow world --- select");
        
        
    }
    return (<li><button className={isSelected? "active" : ''} onClick={onSelect}>{children}</button></li>);
}

