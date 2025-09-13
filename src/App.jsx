
import componentsImg from "./assets/components.png"
import {CORE_CONCEPTS} from "./assets/data.js"
import Header from "./Components/Header.jsx"
import CoreConcept from "./Components/CoreConcept.jsx";
import TabButtons from "./Components/TabButtons.jsx";
import { useState} from 'react';
import { EXAMPLES } from "./assets/data.js"




function App() {
  const [selectedTopic, setSelectedTopic] = useState('');

  function handleSelect(components){
    console.log(components + " was selected");
    const tabContent = setSelectedTopic(components);
    console.log(tabContent);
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
            <TabButtons isSelected={selectedTopic === 'components'} onSelect={()=>handleSelect('components')}>Components</TabButtons>
            <TabButtons isSelected={selectedTopic === "jsx"} onSelect={()=>handleSelect('jsx')}>JSX</TabButtons>
            <TabButtons isSelected={selectedTopic === "props"} onSelect={()=>handleSelect('props')}>Props</TabButtons>
            <TabButtons  isSelected={selectedTopic === "state"} onSelect={()=>handleSelect('state')}>State</TabButtons>
          </menu>
          {!selectedTopic ? <p>Please select a topic</p> : (
<div id="tab-content">
            <h3>{EXAMPLES[selectedTopic].title}</h3>
            <p>{EXAMPLES[selectedTopic].description}</p>
            <pre>
              <code>{EXAMPLES[selectedTopic].code}</code>
            </pre>

          </div>
          )}
          
        </section>
      </main>
    </div>
  );
}

export default App;