import axios from "axios"
import { useEffect, useState } from "react";

export function useFetchPhotos() {
    const [photos, setPhotos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchPhotos = async() => {
            try {
                const response = await axios.get("https://picsum.photos/v2/list?limit=30")
                // throw new Error("This is a custom error message for testing");
                setPhotos(response.data)
            } catch (error) {
                setError(error.message)         
            } finally {
                setLoading(false)
            }
        }
        fetchPhotos()
    },[])

    return {photos, loading, error}

}

export function reducer(state, action) {
  switch (action.type) {
    case "toggleFav": {
      const id = action.id;

      if (state.favs.includes(id)) {
        return {
          ...state,
          favs: state.favs.filter((f) => f !== id)
        };
      }

      return {
        ...state,
        favs: [...state.favs, id]
      };
    }

    default:
      return state;
  }
}

export function getLocalData(initialState){
    const stored = localStorage.getItem('favs')
    if (stored) {
    const parsed = JSON.parse(stored)

    return {
      favs: parsed.favs ?? []
    }
  }
    
  return initialState
    
}