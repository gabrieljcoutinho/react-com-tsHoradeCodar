import './App.css';


// 4 - impotação de components
import FirstComponent from './components/FirtsComponent';

function App() {

  // 1- variaveis
  const name: String = 'Gabriel';
  const age: number = 22;
  const isWorking: boolean = true;

  // 2 - funções
  const userGreeting = (name: String): string => {
    return `Olá ${name}`;
  }

  return (
    <div className="App">
      <h1>TypeScipt com React</h1>
      <h2>Nome: {name}</h2>
      <p>Idade: {age}</p>
      {isWorking && (
        <p>Está trabalhando</p>
      )}
      <h3>{userGreeting(name)}</h3>
      <FirstComponent />
    </div>
  );
}

export default App;
