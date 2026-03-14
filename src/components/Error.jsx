function Error({err}) {
  return (
    <div className='min-h-screen min-w-screen flex justify-center items-center'>   
        <div className='p-2 border rounded-2xl w-100 h-80 text-red-600 text-xl text-wrap flex justify-center items-center'>
            <div className="text-center text-black">
                {err}
            </div>
        </div>
    </div>
  )
}

export default Error
