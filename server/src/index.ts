import express, {Request, Response, Application } from 'express';

const app : Application = express();
const PORT = 8001;

//Get all the Routes
app.get('/', (req: Request, res: Response) => {
    res.send("Welcome to Course Store API");
});


interface PurchaseBody {
    courseId : string,
    price: number;
}


app.post('/buy', (req:Request<{}, {}, PurchaseBody>, res:Response)=> {
    const { courseId, price } = req.body;

    res.status(200).json({message: `Purchased course ${courseId}`});
});

app.listen(PORT, ()=> 
    console.log(`Server is running on Port ${PORT}!...`)
);