import { Button } from './components/ui/button'

function App(): React.JSX.Element {
  return (
    <div className="bg-black h-screen w-screen flex items-center justify-center">
      <Button className="hover:cursor-pointer bg-amber-500">Click me</Button>
    </div>
  )
}

export default App
