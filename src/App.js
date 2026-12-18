
import './App.css';

import UsingVariable from './UsingVariable.jsx'
import Props from './Props.jsx'
import Seven from './Seven.jsx'
import Destructuring from './Destructuring.jsx'
import person1 from './object1.js'
import Hook1 from './Hook1.jsx'
import Hook2 from './Hook2.jsx'
import Counterapp from './Counterapp.jsx'
import Useform from './Useform.jsx'
import Array from './Array.jsx'
import ArrayObject from './ArrayObject.jsx'
import Arrayobject1 from './Arrayobject1.jsx'
import Connect from './Connect.jsx'
import ConnectInsert from './ConnectInsert.jsx'
import Delete from './Delete.jsx'
import Update from './Update.jsx'
import SpreadOperator from './SpreadOperator.jsx'
import TiltOperator from './TiltOperator.jsx'
import PromiseKey from './PromiseKey.jsx'
//let person1={
//name:"murali",
//age:28,
//branch:"cse",
//address:"Shimogga"
//}


let person={                 //declaring with object
name:"akshata"
}

function App() {
  return (
    <div className="App">
   {/*<Destructuring name1={person1}/>*/}
{/*<Props name1={person.name}/>
<Props name1="ajay"/>
<Seven name2="ravi"/>
<UsingVariable/>
<Hook1/>
  <Hook2/>
  <Counterapp/>
  <Useform/>
  <Array/>
  <ArrayObject/>
  <Arrayobject1/>
  <Connect/>
<ConnectInsert/>
  <Delete/>
  <Update/>
 <SpreadOperator/>
 <TiltOperator/>*/}
 <PromiseKey/>
    </div>
  )
}

export default App;
