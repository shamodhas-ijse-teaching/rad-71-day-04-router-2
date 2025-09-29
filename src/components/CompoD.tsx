import { useContext } from "react"
import { DataContext } from "./../App"

export default function CompoD({ dataProp }: any) {
  const { data, setData } = useContext(DataContext)
  //   const hello = useContext(DataContext)

  return (
    <div>
      <h1>Component D</h1>
      <h2>Props : {dataProp}</h2>
      <h2>Context data : {data}</h2>
      <button
        onClick={() => {
          setData("Hello")
        }}
      >
        Change
      </button>
    </div>
  )
}
