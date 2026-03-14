import { useFetchPhotos,reducer, getLocalData } from "../utils"
import Error from "./Error"
import Navbar from "./Navbar"
import Photo from "./Photo"
import Spinner from "./Spinner"
import { useReducer, useEffect, useState, useCallback, useMemo } from "react"

function PhotoGrid() {
    const [query, setQuery] = useState("")
    const [state, dispatch] = useReducer(reducer, { favs: [] }, getLocalData)
    const {photos, error, loading} = useFetchPhotos()

    const handleSearch = useCallback((e) => {
        setQuery(e.target.value)
    }, [])

    const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
        photo.author.toLowerCase().includes(query.toLowerCase())
    )
    }, [photos, query])

    useEffect(() => {
    localStorage.setItem("favs", JSON.stringify(state));
    }, [state])

    function toggleFav(id){
        dispatch({
            type: "toggleFav",
            id
        })
    }
    
    if(loading){
        return <Spinner/>
    }
    if(error){
        return <div><Error err={error}/></div>
    }

    

    return (<>
       <div className="">
            <Navbar favCount={(state.favs || []).length} query={query} handleSearch={handleSearch}/>            
            <div className="w-full mx-auto z-0 grid grid-cols-1 md:top-20 top-15 md:grid-cols-2 lg:grid-cols-4 absolute items-start">
                {filteredPhotos.map((photo) => (
                    <Photo key={Number(photo.id)} id={Number(photo.id)} author={photo.author} url={photo.download_url} fn={toggleFav} isFav={state.favs.includes(Number(photo.id))}/>
                ))}
            </div>            
       </div>
       
    </>  
  )
}

export default PhotoGrid
