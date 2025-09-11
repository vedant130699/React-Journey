
import componentsImg from "./assets/components.png"
import {CORE_CONCEPTS} from "./assets/data.js"
import Header from "./Components/Header.jsx"
import CoreConcept from "./Components/CoreConcept.jsx";
import TabButtons from "./Components/TabButtons.jsx";




function App() {
  function handleSelect(components){
    console.log(components + " was selected");
    
  }
  return (
    <div>
      <Header />
      <main>
        <h2>Core concepts</h2>
        <section id="core-concepts">
          <ul>
            <CoreConcept {...CORE_CONCEPTS[0]}/>
            <CoreConcept {...CORE_CONCEPTS[1]}/>
            <CoreConcept {...CORE_CONCEPTS[2]}/>
            <CoreConcept {...CORE_CONCEPTS[3]}/>
            
        {/* <CoreConcept title={CORE_CONCEPTS[0].title} description={CORE_CONCEPTS[0].description} img={CORE_CONCEPTS[0].image}/>
        <CoreConcept title={CORE_CONCEPTS[1].title} description={CORE_CONCEPTS[1].description} img={CORE_CONCEPTS[1].image}/>
        <CoreConcept title={CORE_CONCEPTS[2].title} description={CORE_CONCEPTS[2].description} img={CORE_CONCEPTS[2].image}/>
        <CoreConcept title={CORE_CONCEPTS[3].title} description={CORE_CONCEPTS[3].description} img={CORE_CONCEPTS[3].image}/> */}
          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButtons onSelect={()=>handleSelect('components')}>Components</TabButtons>
            <TabButtons onSelect={()=>handleSelect('jsx')}>JSX</TabButtons>
            <TabButtons onSelect={()=>handleSelect('props')}>Props</TabButtons>
            <TabButtons onSelect={()=>handleSelect('state')}>State</TabButtons>
          </menu>
          Dynamic content
        </section>
      </main>
    </div>
  );
}

export default App;