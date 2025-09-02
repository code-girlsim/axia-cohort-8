import Greeting from './components/Greeting'
import { DisplayName, DisplayEmail } from './components/DisplayName'
import Header from './components/Header'
import Counter from './components/Counter'
import FrontendClass from './components/Frontendclass'
import { useState } from 'react'
import Timer from './components/Timer';

const App = () => {
 

  // const [students, setStudents] = useState([
  //   'Ayo',
  //   'Ayo',
  //   'Ayo',
  //   'Ayo',
  //   'Ayo'
  // ]);

  // useeffect is side effect to see lifecycle - timer component 



  return (
    <div>
      <Timer />


      {/* <Header />
      <FrontendClass students={students} />
      <Counter />
       <h1>This is the App component</h1>
    <Greeting firstName="Chara" />
    <DisplayName name='Cole' age={20} /> 

    <DisplayEmail email='osuolaleayomiposi@gmail.com' />
    <DisplayEmail email='osuolale@gmail.com' />
    <DisplayEmail email='ayomiposi@gmail.com' /> */}

    </div>
  )
}
export default App;