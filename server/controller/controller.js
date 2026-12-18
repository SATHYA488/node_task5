

const arr =[]

export const stuapp =(req,res)=>{

    console.log(req.body);

    const {studname,studage} = req.body

    const obj = arr

    res.status(201).json(`${req.body}`)
    
}



export const createstud = (req,res)=>{

      const {studname,studage} = req.body 
      const obj = {studname,studage}
      if(!studname || !studage) {
        res.status(404).json({msg:"not added"})
        return
      }
      arr.push(obj)

      res.status(201).json({msg:"add created",arr})
}

export const putdata =(req,res)=>{

    console.log(req.params);

    res.json({msg:"upload file"})
    

}

export const patchdata = (req,res)=>{
    console.log(req.params,"patch");

    res.json({msg:"upload file"})
    
}

export const deletedata = (req,res)=>{
    console.log(req.headers,"delete");

    res.json({msg:"upload file"})
    
}