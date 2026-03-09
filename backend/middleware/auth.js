import mongoose from 'mongoose';

const quizSchema = new mongoose. Schema({
userId: {
type: mongoose.Schema.Types.ObjectId,
ref: 'User',
required: true
},
documentId: {
type: mongoose.Schema.Types.ObjectId,
ref: 'Document',
required: true
},
title: {
type: String,
required: true,
trim: true
},
});

