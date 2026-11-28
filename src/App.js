
const currentTime = new Date().getHours();
console.log(currentTime);
let backgroundColor = 'black';

if (currentTime >= 7 && currentTime < 22) {
  backgroundColor = 'orange';
}

function App() {
  return (
    <div style={{ backgroundColor }}>
      <p style={{ color:"white" }}>Hello World!</p>
    </div>
  )
}

export default App;