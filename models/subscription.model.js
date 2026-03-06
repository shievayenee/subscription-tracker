import mongoose from "mongoose";
import User from "./user.model.js";
const subscriptionScheme=new mongoose.Schema({
    name:{
        type:String,
        required:[true, 'sub name is required'],
        trim:true,
        minLength:2,
        maxLength:100,
    },
    price:{
        type:Number,
        requried:[true,'sub price is required'],
        min:[0,'price must be greater than 0']

    },
    currency: {
        type: String,
        enum:['USD','EUR','GBP'],
        default:'USD'
    },
    frequency: {
        type: String,
        enum: ['daily','weekly','monthly','yearly'],

    },
    category:{
        type:String,
        enum:['sports','news','entertainment'],
        required: true,
    },
    paymentMethod:{
        type:String,
        required:true,
        trim: true,

    },
    status:{
        type: String,
        enum:['active','cancelled','expired'],
        default:'active'
    },
    startDate:{
        type:Date,
        required:true,
        validate:{
            validator:(value)=>value <= new Date(),
            message:'stat date must be in past',
        }
    },
    renewalDate: {
        type: Date,
        required: true,
        validate:{
            validator:function(value){
                return value> this.startDate;
            },
            message:'rene datw must be after start date',
        }
    }
    user: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
        index: true,

    }

    

    },{timestamps: true});

subscriptionScheme.pre('save',function(){
    if(!this.renewalDate){
        const renewalPeriods={
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly:365,
        };
        this.renewalDate=new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate()+renewalPeriods[this.frequency]);

    }
    if(this.renewalDate< new Date()){
        this.status='expired',
    }
    next();



});
const Subscription = mongoose.model('Subscription',subscriptionschema);
export default Subscription;