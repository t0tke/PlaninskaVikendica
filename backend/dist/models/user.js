"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const userSchema = new mongoose_1.default.Schema({
    username: {
        type: String,
        unique: true,
        trim: true
    },
    password: {
        type: String,
    },
    firstname: {
        type: String
    },
    lastname: {
        type: String
    },
    gender: {
        type: String,
        enum: ['M', 'Z'],
    },
    address: {
        type: String
    },
    phone: {
        type: String
    },
    email: {
        type: String,
        unique: true
    },
    profileImage: {
        type: String,
        default: 'default.png'
    },
    creditCard: {
        type: String
    },
    type: {
        type: String,
        enum: ['turista', 'vlasnik', 'admin']
    },
    active: {
        type: Boolean,
        default: false
    },
    deactivated: {
        type: Boolean,
        default: false
    },
    pendingApproval: {
        type: Boolean,
        default: true
    }
}, { versionKey: false });
exports.default = mongoose_1.default.model('UserModel', userSchema, 'users');
