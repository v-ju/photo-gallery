import { Heart } from "lucide-react"

function Photo({ id, author, url, fn, isFav}) {
  return (
    <div className="bg-white/20 relative m-5 border-none rounded-2xl ">
       <div className="p-2 ">
            <img src={url} className="block h-full border-none rounded-xl "/>
            <div className="flex">
                <div className="text-black-200 m-2 flex-1">
                    {author} 
                </div>
                <button className="cursor-pointer" >
                    <Heart className={`m-2 ${isFav ? "text-red-700": "text-red-50"}`} onClick={() => {fn(id)}}/>
                </button>
            </div>  
        </div>                         
    </div>
  )
}

export default Photo
