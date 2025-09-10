import React, {Component} from 'react' 
import './App.css'

class App extends React.Component {
  //const [count, setCount] = useState(0)
  constructor(){
    super();
    this.state = {count: 0};
  }

  increment = ()=>{
    this.setState((prevState)=>({
      count: prevState.count+1
    }));
  }

  decrement = ()=>{
    this.setState((prevState)=>({
      count: prevState.count-1
    }));
  };

  render() {
    return (
      <>
      <h1>Counter App</h1>
      <h3>Count: {this.state.count}</h3>
      <button className='button' name='Increment' onClick={this.increment}>Increment</button>
      <button className='button' name='Decrement' onClick={this.decrement}>Decrement</button>
     </>
    )
   
  }
} 


export default App