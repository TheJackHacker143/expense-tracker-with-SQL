const Expense= require("../models/expense") // Import Expense model

const addentries=async (req,res)=>{ // Function to add new expense
    try {
        const {expense,description,category}=req.body // Get data from request body
       const exp= await Expense.create({ // Create new expense in database
        expense:expense,
        description:description,
        category:category,
        userId: req.user.id // Attach logged-in user's id
        })
       return res.status(201).json(exp) // Send created expense as response
    } catch (error) {
        res.status(500).send("unable to add expense") // If error happens
    }
}

const deleteEntry=async (req,res)=>{ // Function to delete expense
        try {
       const id=req.params.id // Get expense id from URL
       const exp= await Expense.destroy({ // Delete expense from database
        where:{
            id:id,
            userId: req.user.id // Ensure expense belongs to logged-in user
        }
       })
       if(!exp) { // If nothing deleted
        return res.status(404).send("Expense not found")}
         return res.status(200).send("Delted Successfully") // If delete successful
    } catch (error) {
        res.status(500).send("unable to delete") // If error happens
    }
}

const reteriveEntry=async (req,res)=>{ // Function to fetch all user expenses
  try {
    const exp = await Expense.findAll({ // Get all expenses from database
        where:{ userId:req.user.id} // Only logged-in user's expenses
    });
console.log(exp) // Debug output
   return res.json(exp); // Send expenses to frontend
  } catch (err) {
    res.status(500).json({ error: err.message }); // If error happens
  }
}

const getExpensesWithPagination = async (req, res) => { // Pagination function
  try {
    const page = Number(req.query.page) || 1; // Get page number from query
    const limit = Math.min(Number(req.query.limit) || 5, 20); // Set max limit to 20

    const offset = (page - 1) * limit; // Calculate offset kitna recode skip karna hai

    const { count, rows } = await Expense.findAndCountAll({ // Get paginated data + total count
      where: { userId: req.user.id },   // Only logged-in user's data
      limit: limit,
      offset: offset,
      order: [["createdAt", "DESC"]], // Sort by latest first
    });

    res.status(200).json({ // Send pagination response
      expenses: rows,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      totalItems: count,
    });

  } catch (err) {
    console.log(" error is",err); // Debug error
    res.status(500).json({ error: err.message }); // Send error response
  }
};

const { S3Client, PutObjectCommand, GetObjectCommand } = require("@aws-sdk/client-s3"); // Import S3 modules
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner"); // Import signed URL generator

const s3 = new S3Client({ // Create S3 client
  region: process.env.AWS_REGION, // AWS region from env
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID, // AWS access key
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY, // AWS secret key
  },
});

const uploadToS3 = async (data, fileName) => { // Function to upload file to S3
  const command = new PutObjectCommand({
    Bucket: process.env.AWS_BUCKET_NAME, // S3 bucket name
    Key: fileName, // File name in bucket
    Body: data, // File data
    ContentType: "text/csv", // File type
  });

  await s3.send(command); // Upload file
};

const generateDownloadUrl = async (fileName) => { // Function to create temporary download link
  const command = new GetObjectCommand({
    Bucket: process.env.AWS_BUCKET_NAME, // S3 bucket
    Key: fileName, // File name
  });

  const signedUrl = await getSignedUrl(s3, command, {
    expiresIn: 60, // Link valid for 60 seconds
  });

  return signedUrl; // Return download link
};

const downloadExpenses = async (req, res) => { // Function to download expenses (premium only)
  try {
    const user = req.user

console.log("check user is", user.isPremiumUser) // Check premium status

    if (!user.isPremiumUser) { // If not premium
      return res.status(401).json({ message: "Not a premium user" });
    }

    const expenses = await user.getExpenses(); // Get user expenses

    const fileName = `expenses/${user.id}/${Date.now()}.txt`; // Create unique file name

    await uploadToS3(JSON.stringify(expenses), fileName); // Upload data to S3

    const downloadUrl = await generateDownloadUrl(fileName); // Generate download URL

    return res.status(200).json({
      success: true,
      downloadUrl,
    });

  } catch (err) {
    res.status(500).json({ error: err.message }); // If error happens
  }
};

module.exports={addentries,deleteEntry,reteriveEntry,getExpensesWithPagination,downloadExpenses} // Export all functions