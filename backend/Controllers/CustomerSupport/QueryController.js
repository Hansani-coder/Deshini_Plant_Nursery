const mongoose = require("mongoose");
const Query = require("../../Models/CustomerSupport/QueryModel");

//Read all Queries
const getQueriesAdmin= async (req, res, next) => {
    let Queries;

    try{
        Queries = await Query.find();
    }catch(err){
        console.log(err);
    }

    //not found
    if(!Queries){
        return res.status(404).json({message:"Queries not found"})
    }

    //display all queries
    return res.status(200).json({Queries});
};

//get user queries
const getAllQueries = async (req, res) => {
    try {
        console.log("Fetching Queries for User:", req.user.id);
        const { userId } = req.params;
        const queries = await Query.find({ userId  });
        
        if (!queries.length) {
            return res.status(404).json({ message: "No queries found" });
        }

        return res.status(200).json({ queries });
    } catch (err) {
        console.error("Error fetching queries:", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};


//Insert Queries
const addQuery = async(req,res, next)=>{

    const {name,Category,Contact,Description,Status,attachments,Reply}=req.body;

    let Queries;

    try{
        const userId = req.user.id;

        Queries= new Query({name,Category,Contact,Description,Status,attachments,Reply,userId});
        await Queries.save();
    }catch(err){
        console.log(err);
    }

    
    if(!Queries){
        return res.status(404).json({message:"Queries not found"})
    }
    
    return res.status(200).json({Queries});
};

//get Query by id
const getById =async(req, res, next)=>{
    // const id = req.params.id;

    let query;

    try{
        query=await Query.findOne({ _id: mongoose.Types.ObjectId(req.params.id) });
    }catch(err){
        console.log(err);
    }
    
     if(!query){
        return res.status(404).json({message:"Queries not found"})
    }
    
    return res.status(200).json({query});
};
// Get Query by ID (for Admin)
const getByIdAdmin = async (req, res, next) => {
    let query;
    try {
        query = await Query.findById(req.params.id);
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
    
    if (!query) {
        return res.status(404).json({ message: "Query not found" });
    }

    return res.status(200).json({ query });
};


//Update Query
const updateQuery = async(req,res,next)=>{
    const id = req.params.id;

    const {name,Category,Contact,Description,Status,attachments,Reply} = req.body;

    let Queries;

    try{
        Queries = await Query.findByIdAndUpdate(id, { name, Category,Contact, Description, Status, attachments, Reply }, { new: true });
    }catch(err){
        console.log(err);
    }
    
     if(!Queries){
        return res.status(404).json({message:"Queries not found"})
    }
    
    return res.status(200).json({Queries});
};

// Admin Update Query (Reply and Status only)
const updateQueryAdmin = async (req, res, next) => {
    const id = req.params.id;
    const { Reply, Status } = req.body;
    let query;
    try {
        query = await Query.findByIdAndUpdate(
            id,
            { Reply, Status },
            { new: true }
        );
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
    if (!query) {
        return res.status(404).json({ message: "Query not found" });
    }
    return res.status(200).json({ query });
};

//Delete Query
const deleteQuery = async(req, res, next)=>{
    const id = req.params.id;

    let query;

    try{
        query = await Query.findByIdAndDelete(id);
    }catch(err){
        console.log(err);
    }
    if(!query){
        return res.status(404).json({message:"Unable to delete"});
    }
    return res.status(200).json({query});
};

const getCategoryAnalytics = async (req, res) => {
    try {
      console.log('Fetching queries...');
      const queries = await Query.find();
      console.log('Queries fetched:', queries);
  
      const categories = ['Product Issues', 'Delivery Issues', 'Billing and Payment', 'General Inquiries'];
      console.log('Categories:', categories);
  
      const analytics = categories.map((category) => {
        console.log(`Processing category: ${category}`);
        const categoryQueries = queries.filter((q) => q.Category === category);
        console.log(`Category queries for ${category}:`, categoryQueries);
  
        const total = categoryQueries.length;
        const pending = categoryQueries.filter((q) => q.Status === 'Pending').length;
        const completed = categoryQueries.filter((q) => q.Status === 'Completed').length;
  
        const pendingPercentage = total > 0 ? (pending / total) * 100 : 0;
        const completedPercentage = total > 0 ? (completed / total) * 100 : 0;
  
        return {
          category,
          pending,
          completed,
          total,
          pendingPercentage,
          completedPercentage,
        };
      });
  
      console.log('Analytics calculated:', analytics);
      res.status(200).json({ analytics });
    } catch (err) {
      console.error('Error fetching analytics:', err);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  };

  
exports.getAllQueries=getAllQueries;
exports.addQuery=addQuery;
exports.getById=getById;
exports.getByIdAdmin = getByIdAdmin;
exports.updateQuery=updateQuery;
exports.updateQueryAdmin = updateQueryAdmin;
exports.deleteQuery=deleteQuery;
exports.getQueriesAdmin=getQueriesAdmin;
exports.getCategoryAnalytics=getCategoryAnalytics;
