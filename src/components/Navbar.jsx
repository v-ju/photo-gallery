 import { Heart } from "lucide-react"

function Navbar({favCount, query, handleSearch}) {
  return (
    <div className='bg-[#8dd4f3] z-10 backdrop-blur-3xl fixed w-full top-0 h-15  border-b-blue-100'>
      <div className="flex">
        <div className="flex-1 m-2 font-extrabold text-2xl">Photo Gallery</div>

        <div className="flex m-3">
            <Heart className=" text-transparent" fill="red" />
            {favCount > 0 ? <div>{favCount}</div> : null}
        </div>

        <input type="text" value={query} onChange={handleSearch} placeholder="Search" className="border rounded-2xl outline-none m-2 p-1"/>
      </div>
    </div>
  )
}

export default Navbar
