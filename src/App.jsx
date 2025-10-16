import { useState } from 'react'
import './App.css'
import Masodikdoboz from './doboz2'

function App() {
return (
<div className="border">
Dobozok - App
<Elsodoboz hatterSzin="blue" kiindulo={0} />
<Masodikdoboz hatterSzin="red" kiindulo={0} />
</div>
)
}

function Elsodoboz({ kiindulo, hatterSzin }) {
const [getSzamlalo, setSzamlalo] = useState(kiindulo)

return (
<div
style={{width:"200px" , height:"200px" , backgroundColor: hatterSzin}}
    className='p-2 m-5 rounded'
>
<h1>{getSzamlalo}</h1>
<div style={{ display: "flex", gap: "10px" }}>
<button onClick={() => setSzamlalo(getSzamlalo - 1)}>-</button>
<button onClick={() => setSzamlalo(getSzamlalo + 1)}>+</button>
</div>
</div>
)
}
export default App